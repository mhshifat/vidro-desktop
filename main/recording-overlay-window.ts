import { BrowserWindow, ipcMain, screen, type IpcMainEvent } from 'electron';
import path from 'node:path';
import { getAppIconPath, APP_NAME } from './app-icon';
import {
  closeWebcamPreviewWindow,
  ensureWebcamPreviewWindowOpen,
  openOrFocusWebcamPreviewWindow,
} from './webcam-preview-window';
import { vidroLog } from './vidro-debug';

export type RecordingOverlayStatePayload = {
  recordingState: 'recording' | 'paused';
  liveStats: { elapsedMs: number; bytes: number };
  webcamEnabled: boolean;
};

let overlayWindow: BrowserWindow | null = null;
let lastOverlayState: RecordingOverlayStatePayload | null = null;
let lastVidroUpdateLogMs = 0;

function isFromMainWindow(event: IpcMainEvent, getMainWindow: () => BrowserWindow | null) {
  const sender = BrowserWindow.fromWebContents(event.sender);
  const main = getMainWindow();
  return sender && main && sender.id === main.id;
}

function closeOverlayInternal() {
  if (overlayWindow && !overlayWindow.isDestroyed()) {
    overlayWindow.close();
  }
  overlayWindow = null;
}

export function registerRecordingOverlayIpc(
  ipc: typeof ipcMain,
  options: {
    getMainWindow: () => BrowserWindow | null;
    preloadPath: string;
    rendererDist: string;
    devServerUrl: string | undefined;
  }
) {
  const { getMainWindow, preloadPath, rendererDist, devServerUrl } = options;
  const webcamOpts = { preloadPath, rendererDist, devServerUrl, getMainWindow };

  ipc.on('recording-overlay:open', (event, opts?: { webcamEnabled?: boolean }) => {
    if (!isFromMainWindow(event, getMainWindow)) return;

    if (overlayWindow && !overlayWindow.isDestroyed()) {
      overlayWindow.focus();
      if (lastOverlayState) {
        overlayWindow.webContents.send('recording-overlay:state', lastOverlayState);
      }
      /** Webcam must open here too: React Strict Mode / duplicate open skips creating a new overlay, so the renderer-only webcam IPC ordering can miss opening the preview. */
      if (opts?.webcamEnabled) {
        openOrFocusWebcamPreviewWindow(webcamOpts);
      } else {
        closeWebcamPreviewWindow();
      }
      return;
    }

    overlayWindow = new BrowserWindow({
      title: `${APP_NAME} — Recording`,
      icon: getAppIconPath(),
      /** Extra width for minimize control */
      width: 472,
      /** Tall enough for two text rows (timer + file size) + padding; was 72 and clipped when “Paused” wrapped. */
      height: 92,
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      /** Allow restoring from taskbar after minimize */
      skipTaskbar: false,
      resizable: false,
      movable: true,
      hasShadow: false,
      backgroundColor: '#00000000',
      show: false,
      webPreferences: {
        preload: preloadPath,
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: false,
      },
    });

    const { workArea } = screen.getPrimaryDisplay();
    const marginX = 20;
    const marginBottom = 28;
    overlayWindow.once('ready-to-show', () => {
      if (overlayWindow && !overlayWindow.isDestroyed()) {
        const [w, h] = overlayWindow.getSize();
        /** Bottom-right so it pairs with the circular webcam preview on the left */
        overlayWindow.setPosition(
          Math.round(workArea.x + workArea.width - w - marginX),
          Math.round(workArea.y + workArea.height - h - marginBottom)
        );
        overlayWindow.showInactive();
      }
    });

    overlayWindow.webContents.once('did-finish-load', () => {
      if (lastOverlayState && overlayWindow && !overlayWindow.isDestroyed()) {
        overlayWindow.webContents.send('recording-overlay:state', lastOverlayState);
      }
    });

    overlayWindow.on('closed', () => {
      overlayWindow = null;
    });

    if (devServerUrl) {
      const u = devServerUrl.replace(/\/$/, '');
      void overlayWindow.loadURL(`${u}/recording-overlay.html`);
    } else {
      void overlayWindow.loadFile(path.join(rendererDist, 'recording-overlay.html'));
    }

    if (opts?.webcamEnabled) {
      openOrFocusWebcamPreviewWindow(webcamOpts);
    } else {
      closeWebcamPreviewWindow();
    }
  });

  ipc.on('recording-overlay:close', (event) => {
    if (!isFromMainWindow(event, getMainWindow)) return;
    closeRecordingOverlayWindow();
  });

  ipc.on('recording-overlay:update', (event, payload: RecordingOverlayStatePayload) => {
    if (!isFromMainWindow(event, getMainWindow)) return;
    const now = Date.now();
    if (now - lastVidroUpdateLogMs > 2000) {
      lastVidroUpdateLogMs = now;
      vidroLog('recording-overlay', 'recording-overlay:update', {
        webcamEnabled: payload.webcamEnabled,
        recordingState: payload.recordingState,
        elapsedMs: payload.liveStats?.elapsedMs,
      });
    }
    lastOverlayState = payload;
    if (overlayWindow && !overlayWindow.isDestroyed()) {
      overlayWindow.webContents.send('recording-overlay:state', payload);
    }
    /** Re-sync on live-stats ticks: create if missing (first open race) without showInactive spam. */
    if (payload.webcamEnabled) {
      ensureWebcamPreviewWindowOpen(webcamOpts);
    } else {
      closeWebcamPreviewWindow();
    }
  });

  ipc.on('recording-overlay:user-action', (event, action: unknown) => {
    if (!overlayWindow || overlayWindow.isDestroyed()) return;
    if (event.sender.id !== overlayWindow.webContents.id) return;
    const main = getMainWindow();
    if (!main || main.isDestroyed()) return;
    if (action === 'pause' || action === 'resume' || action === 'stop') {
      main.webContents.send('recording-control', action);
    }
  });
}

export function closeRecordingOverlayWindow() {
  closeOverlayInternal();
  lastOverlayState = null;
  closeWebcamPreviewWindow();
}
