import { app, BrowserWindow, ipcMain, screen, type BrowserWindow as BrowserWindowType } from 'electron';
import path from 'node:path';
import { getAppIconPath } from './app-icon';
import { requestHideMainForScreenshotCapture } from './main-window-capture-tuck';

let regionPickerWindow: BrowserWindow | null = null;

/** Match webcam overlay: compare BrowserWindow ids (fromWebContents), not mixed id spaces. */
function isFromMainWindow(eventSender: Electron.WebContents, getMainWindow: () => BrowserWindowType | null) {
  const senderWin = BrowserWindow.fromWebContents(eventSender);
  const main = getMainWindow();
  return Boolean(senderWin && main && !main.isDestroyed() && senderWin.id === main.id);
}

/**
 * Prefer explicit VITE_DEV_SERVER_URL; when missing in unpackaged dev, infer origin from the main
 * window URL so we load HTTP (Vite) instead of dist/region-picker.html (often absent before build).
 */
function resolveRegionPickerLoadTarget(opts: {
  devServerUrl: string | undefined;
  rendererDist: string;
  getMainWindow: () => BrowserWindowType | null;
}): { httpUrl: string } | { filePath: string } {
  let origin = opts.devServerUrl?.replace(/\/$/, '') ?? '';
  if (!origin && !app.isPackaged) {
    const main = opts.getMainWindow();
    if (main && !main.isDestroyed()) {
      try {
        const current = main.webContents.getURL();
        if (current.startsWith('http://') || current.startsWith('https://')) {
          origin = new URL(current).origin;
        }
      } catch {
        /* ignore */
      }
    }
  }
  if (origin) {
    return { httpUrl: `${origin}/region-picker.html` };
  }
  return { filePath: path.join(opts.rendererDist, 'region-picker.html') };
}

function getVirtualScreenBounds() {
  const displays = screen.getAllDisplays();
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const d of displays) {
    const { x, y, width, height } = d.bounds;
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x + width);
    maxY = Math.max(maxY, y + height);
  }
  if (!Number.isFinite(minX)) {
    const p = screen.getPrimaryDisplay().bounds;
    return { x: p.x, y: p.y, width: p.width, height: p.height };
  }
  const w = Math.max(1, Math.floor(maxX - minX));
  const h = Math.max(1, Math.floor(maxY - minY));
  return { x: Math.floor(minX), y: Math.floor(minY), width: w, height: h };
}

export type RegionPickerResult =
  | { cancelled: true }
  | { cancelled: false; x: number; y: number; width: number; height: number };

let pendingFinish: ((r: RegionPickerResult) => void) | null = null;
let regionPickerSettled = false;
/** When a pick is in progress, reuse the same promise (avoid a 2nd invoke returning cancelled: true). */
let regionPickerOpenPromise: Promise<RegionPickerResult> | null = null;

function closeRegionPickerWindow() {
  if (regionPickerWindow && !regionPickerWindow.isDestroyed()) {
    regionPickerWindow.removeAllListeners('closed');
    regionPickerWindow.close();
  }
  regionPickerWindow = null;
}

export function registerRegionPickerIpc(
  ipc: typeof ipcMain,
  options: {
    getMainWindow: () => BrowserWindowType | null;
    preloadPath: string;
    rendererDist: string;
    devServerUrl: string | undefined;
  }
) {
  const { getMainWindow, preloadPath, rendererDist, devServerUrl } = options;

  ipc.handle('region-picker-submit', (event, payload: unknown) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win || !regionPickerWindow || win.id !== regionPickerWindow.id) {
      console.warn('[region-picker-submit] ignored', {
        hasWin: !!win,
        hasPickerWin: !!regionPickerWindow,
        senderWinId: win?.id,
        pickerWinId: regionPickerWindow?.id,
      });
      return { ok: false as const, reason: 'not-region-picker-window' };
    }

    const bounds = regionPickerWindow.getBounds();
    regionPickerSettled = true;
    const finish = pendingFinish;
    pendingFinish = null;
    closeRegionPickerWindow();

    if (typeof finish !== 'function') {
      console.warn('[region-picker-submit] no pending finish (already settled?)');
      return { ok: false as const, reason: 'no-pending-session' };
    }

    if (
      payload &&
      typeof payload === 'object' &&
      typeof (payload as { x?: unknown }).x === 'number' &&
      typeof (payload as { y?: unknown }).y === 'number' &&
      typeof (payload as { width?: unknown }).width === 'number' &&
      typeof (payload as { height?: unknown }).height === 'number'
    ) {
      const p = payload as { x: number; y: number; width: number; height: number };
      finish({
        cancelled: false,
        x: bounds.x + p.x,
        y: bounds.y + p.y,
        width: p.width,
        height: p.height,
      });
      return { ok: true as const };
    }

    finish({ cancelled: true });
    return { ok: true as const, cancelled: true as const };
  });

  ipc.handle('region-picker-open', (event) => {
    if (!isFromMainWindow(event.sender, getMainWindow)) {
      console.warn('[region-picker] region-picker-open ignored: not from main window');
      return Promise.resolve({ cancelled: true as const });
    }
    if (regionPickerOpenPromise) {
      if (regionPickerWindow && !regionPickerWindow.isDestroyed()) {
        regionPickerWindow.focus();
      }
      return regionPickerOpenPromise;
    }

    regionPickerOpenPromise = new Promise<RegionPickerResult>((resolve) => {
      const finishOpen = (r: RegionPickerResult) => {
        regionPickerOpenPromise = null;
        pendingFinish = null;
        resolve(r);
      };
      pendingFinish = finishOpen;
      regionPickerSettled = false;

      const vb = getVirtualScreenBounds();
      const win32 = process.platform === 'win32';
      regionPickerWindow = new BrowserWindow({
        title: 'Select region',
        icon: getAppIconPath(),
        x: vb.x,
        y: vb.y,
        width: vb.width,
        height: vb.height,
        frame: false,
        transparent: true,
        /** Win: layered transparent frameless windows often need thickFrame: false */
        ...(win32 ? { thickFrame: false } : {}),
        resizable: false,
        movable: false,
        minimizable: false,
        maximizable: false,
        fullscreen: false,
        skipTaskbar: true,
        alwaysOnTop: true,
        focusable: true,
        /** macOS: first click registers without requiring the window to be focused first */
        acceptFirstMouse: true,
        show: false,
        backgroundColor: '#00000000',
        hasShadow: false,
        webPreferences: {
          preload: preloadPath,
          contextIsolation: true,
          nodeIntegration: false,
          sandbox: false,
        },
      });

      /** Hide Vidro immediately so it is not in the desktop frame after the overlay closes. */
      requestHideMainForScreenshotCapture(getMainWindow);

      regionPickerWindow.once('closed', () => {
        regionPickerWindow = null;
        if (!regionPickerSettled && pendingFinish) {
          regionPickerSettled = true;
          const f = pendingFinish;
          pendingFinish = null;
          f({ cancelled: true });
        }
      });

      regionPickerWindow.webContents.once('did-fail-load', (_e, code, desc, failedUrl) => {
        console.error('[region-picker] did-fail-load', { code, desc, failedUrl });
        if (!regionPickerSettled && pendingFinish) {
          regionPickerSettled = true;
          const f = pendingFinish;
          pendingFinish = null;
          closeRegionPickerWindow();
          f({ cancelled: true });
        }
      });

      const syncTransparencyAndVirtualBounds = () => {
        if (!regionPickerWindow || regionPickerWindow.isDestroyed()) return;
        /** Required on some platforms for true transparency behind the page */
        regionPickerWindow.setBackgroundColor('#00000000');
        const b = getVirtualScreenBounds();
        regionPickerWindow.setBounds({ x: b.x, y: b.y, width: b.width, height: b.height });
      };

      regionPickerWindow.webContents.once('did-finish-load', syncTransparencyAndVirtualBounds);

      regionPickerWindow.once('ready-to-show', () => {
        if (!regionPickerWindow || regionPickerWindow.isDestroyed()) return;
        syncTransparencyAndVirtualBounds();
        if (process.platform === 'darwin') {
          regionPickerWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
        }
        regionPickerWindow.show();
        regionPickerWindow.focus();
        /** Win DPI / first-paint sometimes resizes the window; re-sync shortly after show */
        if (win32) {
          setTimeout(syncTransparencyAndVirtualBounds, 50);
          setTimeout(syncTransparencyAndVirtualBounds, 200);
        }
      });

      const loadTarget = resolveRegionPickerLoadTarget({
        devServerUrl,
        rendererDist,
        getMainWindow,
      });
      if ('httpUrl' in loadTarget) {
        console.log('[region-picker] loadURL', loadTarget.httpUrl);
        void regionPickerWindow.loadURL(loadTarget.httpUrl);
      } else {
        console.log('[region-picker] loadFile', loadTarget.filePath);
        void regionPickerWindow.loadFile(loadTarget.filePath);
      }
    });

    return regionPickerOpenPromise;
  });
}
