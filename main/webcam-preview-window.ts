import { app, BrowserWindow, ipcMain, screen, type IpcMainEvent } from 'electron';
import path from 'node:path';
import { getAppIconPath, APP_NAME } from './app-icon';
import { vidroError, vidroLog, vidroWarn } from './vidro-debug';

let webcamPreviewWindow: BrowserWindow | null = null;

const WINDOW_SIZE = 172;

export type WebcamPreviewWindowOptions = {
  preloadPath: string;
  rendererDist: string;
  devServerUrl: string | undefined;
  /** Used in dev when `devServerUrl` env is missing — infer `http://localhost:port` from the main window URL */
  getMainWindow?: () => BrowserWindow | null;
};

function isFromMainWindow(event: IpcMainEvent, getMainWindow: () => BrowserWindow | null) {
  const sender = BrowserWindow.fromWebContents(event.sender);
  const main = getMainWindow();
  return Boolean(sender && main && sender.id === main.id);
}

function closeWebcamPreviewInternal(reason: string) {
  vidroLog('webcam-preview', 'close', reason);
  if (webcamPreviewWindow && !webcamPreviewWindow.isDestroyed()) {
    webcamPreviewWindow.close();
  }
  webcamPreviewWindow = null;
}

/**
 * Prefer explicit env; in unpackaged builds fall back to the main window’s origin (Vite dev server)
 * so `webcam-preview.html` loads even when `VITE_DEV_SERVER_URL` was not passed to the Electron process.
 */
function resolveWebcamPageUrl(opts: WebcamPreviewWindowOptions): string {
  let origin = opts.devServerUrl?.replace(/\/$/, '') ?? '';

  if (!origin && !app.isPackaged && opts.getMainWindow) {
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
    const url = `${origin}/webcam-preview.html`;
    vidroLog('webcam-preview', 'resolveWebcamPageUrl → HTTP', url, {
      devServerEnv: opts.devServerUrl ?? '(none)',
      inferredFromMain: !opts.devServerUrl,
    });
    return url;
  }

  const file = path.join(opts.rendererDist, 'webcam-preview.html');
  vidroLog('webcam-preview', 'resolveWebcamPageUrl → FILE', file);
  return file;
}

function loadWebcamPage(win: BrowserWindow, opts: WebcamPreviewWindowOptions): void {
  const target = resolveWebcamPageUrl(opts);
  if (target.startsWith('http://') || target.startsWith('https://')) {
    void win.loadURL(target);
  } else {
    void win.loadFile(target);
  }
}

/**
 * Ensure the preview exists (e.g. live-stats ticks). Does not call `showInactive` if already open
 * so we don’t fight the window manager every 250ms.
 */
export function ensureWebcamPreviewWindowOpen(options: WebcamPreviewWindowOptions): void {
  if (webcamPreviewWindow && !webcamPreviewWindow.isDestroyed()) {
    vidroLog('webcam-preview', 'ensure: window already exists, skip create');
    return;
  }
  vidroLog('webcam-preview', 'ensure: creating window');
  openOrFocusWebcamPreviewWindow(options);
}

/**
 * Create or focus the circular webcam preview (user-facing / IPC open).
 */
export function openOrFocusWebcamPreviewWindow(options: WebcamPreviewWindowOptions): void {
  if (webcamPreviewWindow && !webcamPreviewWindow.isDestroyed()) {
    vidroLog('webcam-preview', 'openOrFocus: existing window → showInactive');
    webcamPreviewWindow.showInactive();
    return;
  }

  vidroLog('webcam-preview', 'openOrFocus: new BrowserWindow', {
    packaged: app.isPackaged,
    preload: options.preloadPath,
  });

  webcamPreviewWindow = new BrowserWindow({
    title: `${APP_NAME} — Camera preview`,
    icon: getAppIconPath(),
    width: WINDOW_SIZE,
    height: WINDOW_SIZE,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: false,
    resizable: false,
    movable: true,
    focusable: true,
    hasShadow: false,
    backgroundColor: '#00000000',
    show: false,
    webPreferences: {
      preload: options.preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      backgroundThrottling: false,
    },
  });

  const { workArea } = screen.getPrimaryDisplay();
  const marginX = 20;
  const marginBottom = 28;

  let revealed = false;
  const reveal = (source: string) => {
    const win = webcamPreviewWindow;
    if (!win || win.isDestroyed() || revealed) return;
    revealed = true;
    const x = Math.round(workArea.x + marginX);
    const y = Math.round(workArea.y + workArea.height - WINDOW_SIZE - marginBottom);
    win.setPosition(x, y);
    vidroLog('webcam-preview', `reveal (${source})`, { x, y, workArea });
    /** `showInactive` sometimes fails to paint tiny transparent windows on Windows; `show` is more reliable */
    win.show();
  };

  webcamPreviewWindow.webContents.once('did-fail-load', (_event, errorCode, errorDescription, validatedURL) => {
    vidroError(
      'webcam-preview',
      'did-fail-load',
      { errorCode, errorDescription, validatedURL },
      'Fix: run from Vite dev (`npm run dev`) or `vite build` so webcam-preview.html exists; check URL above.'
    );
    const w = webcamPreviewWindow;
    if (w && !w.isDestroyed()) {
      w.close();
    }
    webcamPreviewWindow = null;
  });

  webcamPreviewWindow.webContents.once('did-finish-load', () => {
    vidroLog('webcam-preview', 'did-finish-load OK');
    if (process.env.VIDRO_DEBUG_WEBCAM === '1') {
      webcamPreviewWindow?.webContents.openDevTools({ mode: 'detach' });
    }
    /** ready-to-show is unreliable for some transparent/frameless pages */
    setTimeout(() => {
      const win = webcamPreviewWindow;
      if (win && !win.isDestroyed() && !revealed) {
        vidroWarn('webcam-preview', 'ready-to-show did not reveal yet; forcing reveal from did-finish-load');
        reveal('did-finish-load-fallback');
      }
    }, 400);
  });

  webcamPreviewWindow.once('ready-to-show', () => {
    vidroLog('webcam-preview', 'ready-to-show');
    reveal('ready-to-show');
  });

  webcamPreviewWindow.on('closed', () => {
    vidroLog('webcam-preview', 'window closed');
    webcamPreviewWindow = null;
  });

  loadWebcamPage(webcamPreviewWindow, options);
}

export function registerWebcamPreviewIpc(
  ipc: typeof ipcMain,
  options: {
    getMainWindow: () => BrowserWindow | null;
    preloadPath: string;
    rendererDist: string;
    devServerUrl: string | undefined;
  }
) {
  const { getMainWindow, preloadPath, rendererDist, devServerUrl } = options;
  const winOpts: WebcamPreviewWindowOptions = { preloadPath, rendererDist, devServerUrl, getMainWindow };

  ipc.on('webcam-preview:open', (event) => {
    if (!isFromMainWindow(event, getMainWindow)) return;
    openOrFocusWebcamPreviewWindow(winOpts);
  });

  ipc.on('webcam-preview:close', (event) => {
    if (!isFromMainWindow(event, getMainWindow)) return;
    closeWebcamPreviewInternal('ipc webcam-preview:close');
  });
}

export function closeWebcamPreviewWindow() {
  closeWebcamPreviewInternal('closeWebcamPreviewWindow()');
}
