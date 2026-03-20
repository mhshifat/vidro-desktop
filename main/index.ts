import { app, BrowserWindow, shell, ipcMain, session, protocol } from 'electron';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { setupIpcHandlers } from './ipc-handlers';
import { setupDesktopCapturer } from './desktop-capturer';
import { setupDesktopMediaPermissions } from './desktop-media-permissions';
import { store } from './store';
import { registerRecordingOverlayIpc, closeRecordingOverlayWindow } from './recording-overlay-window';
import { registerWebcamPreviewIpc } from './webcam-preview-window';
import { registerFloatingWindowMinimizeIpc } from './floating-window-ipc';
import { registerRegionPickerIpc } from './region-picker-window';
import { registerMainWindowScreenshotTuckIpc } from './main-window-capture-tuck';
import { getAppIconPath, APP_NAME } from './app-icon';
import { setupAutoUpdater } from './auto-updater';

/** Port for local auth callback - keep in sync with VITE_AUTH_CALLBACK_PORT / AUTH_CALLBACK_ORIGIN in renderer `app-config.ts` */
const AUTH_CALLBACK_PORT = Number(process.env.AUTH_CALLBACK_PORT) || 38473;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

process.env.APP_ROOT = path.join(__dirname, '../..');
const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron/main');
const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist');
const VITE_DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL;
const preloadPath = path.join(MAIN_DIST, 'preload.cjs');
const indexHtml = path.join(RENDERER_DIST, 'index.html');

if (os.release().startsWith('6.1')) app.disableHardwareAcceleration();
if (process.platform === 'win32') app.setAppUserModelId(app.getName());

app.setAsDefaultProtocolClient('vidro');

if (!app.requestSingleInstanceLock()) {
  app.quit();
  process.exit(0);
}

let mainWindow: BrowserWindow | null = null;

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 380,
    height: 520,
    minWidth: 340,
    minHeight: 520,
    title: APP_NAME,
    icon: getAppIconPath(),
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      /** While recording, the window is often in the background; throttled RAF freezes canvas + webcam PiP. */
      backgroundThrottling: false,
    },
  });

  if (VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(VITE_DEV_SERVER_URL);
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(indexHtml);
  }

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https:') || url.startsWith('http:')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    closeRecordingOverlayWindow();
    mainWindow = null;
  });
}

function setupAuthProtocol() {
  protocol.handle('vidro', (request) => {
    handleAuthUrl(request.url);
    return new Response('');
  });
}

function handleAuthUrl(url: string) {
  if (url.startsWith('vidro://auth')) {
    try {
      const parsed = new URL(url);
      const token = parsed.searchParams.get('token');
      if (token) {
        applyTokenToApp(token);
      }
    } catch {
      // ignore
    }
  }
}

function applyTokenToApp(token: string) {
  console.log('[auth] applyTokenToApp called, token length:', token?.length);
  store.set('authToken', token);
  const hasWindow = mainWindow && !mainWindow.isDestroyed();
  console.log('[auth] mainWindow exists:', !!mainWindow, 'will notify renderer:', hasWindow);
  if (hasWindow && mainWindow) {
    const mw = mainWindow;
    mw.webContents.send('auth:token-received', token);
    // Fallback: execute JS directly in case IPC doesn't reach renderer (e.g. remote URL loading)
    const escaped = JSON.stringify(token);
    mw.webContents
      .executeJavaScript(
        `(function(){var t=${escaped};if(window.__vidroSetToken)window.__vidroSetToken(t);})();`
      )
      .catch(() => {});
    mw.focus();
    console.log('[auth] Sent IPC + executeJavaScript to renderer');
  }
}

/** JSON body for `GET /vidro-desktop-ping` — must match web `use-desktop-install-promo` validation. */
const VIDRO_DESKTOP_PING_BODY = JSON.stringify({ ok: true, app: 'vidro' });

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  } as const;
}

function startAuthCallbackServer() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url ?? '/', `http://localhost`);
    if (url.pathname !== '/token' && url.pathname !== '/vidro-desktop-ping') {
      console.log('[auth-server] Request:', req.method, url.pathname, 'hasToken:', url.searchParams.has('token'), 'pid:', process.pid);
    }

    /** Lets the web app (browser) detect the desktop app is running via localhost (no secrets). */
    if (url.pathname === '/vidro-desktop-ping') {
      if (req.method === 'OPTIONS') {
        res.writeHead(204, corsHeaders());
        res.end();
        return;
      }
      if (req.method === 'GET' || req.method === 'HEAD') {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          ...corsHeaders(),
        });
        if (req.method === 'GET') {
          res.end(VIDRO_DESKTOP_PING_BODY);
        } else {
          res.end();
        }
        return;
      }
      res.writeHead(405, corsHeaders());
      res.end();
      return;
    }

    if (url.pathname === '/auth' && url.searchParams.has('token')) {
      const token = url.searchParams.get('token') ?? '';
      console.log('[auth-server] Received token, length:', token.length);
      if (token) {
        applyTokenToApp(token);
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(
        `<!DOCTYPE html><html><head><title>Signed in</title></head><body style="font-family:system-ui;padding:2rem;text-align:center"><h1>Signed in successfully</h1><p>You can close this window and return to the ${APP_NAME} app.</p></body></html>`
      );
    } else if (url.pathname === '/token' && req.method === 'GET') {
      const token = store.get('authToken', null);
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(JSON.stringify({ token }));
    } else if (url.pathname === '/sign-out' && req.method === 'POST') {
      store.set('authToken', null);
      res.writeHead(200, {
        'Access-Control-Allow-Origin': '*',
      });
      res.end();
    } else {
      res.writeHead(404);
      res.end();
    }
  });

  server.listen(AUTH_CALLBACK_PORT, '127.0.0.1', () => {
    console.log('[auth-server] Listening on port', AUTH_CALLBACK_PORT, 'pid:', process.pid);
  });
  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[auth-server] Port ${AUTH_CALLBACK_PORT} in use - close other ${APP_NAME} instances and restart`);
    } else {
      console.error('[auth-server]', err);
    }
  });
}

app.whenReady().then(async () => {
  setupAuthProtocol();
  startAuthCallbackServer();
  setupDesktopMediaPermissions(session.defaultSession);
  setupDesktopCapturer(session.defaultSession, () => mainWindow);
  setupIpcHandlers(ipcMain, () => mainWindow);
  registerRecordingOverlayIpc(ipcMain, {
    getMainWindow: () => mainWindow,
    preloadPath,
    rendererDist: RENDERER_DIST,
    devServerUrl: VITE_DEV_SERVER_URL,
  });
  registerWebcamPreviewIpc(ipcMain, {
    getMainWindow: () => mainWindow,
    preloadPath,
    rendererDist: RENDERER_DIST,
    devServerUrl: VITE_DEV_SERVER_URL,
  });
  registerFloatingWindowMinimizeIpc(ipcMain);
  registerMainWindowScreenshotTuckIpc(ipcMain, () => mainWindow);
  registerRegionPickerIpc(ipcMain, {
    getMainWindow: () => mainWindow,
    preloadPath,
    rendererDist: RENDERER_DIST,
    devServerUrl: VITE_DEV_SERVER_URL,
  });
  await createWindow();
  if (!VITE_DEV_SERVER_URL) {
    setupAutoUpdater(() => mainWindow);
  }
  const argv = process.argv;
  const urlArg = argv.find((a) => a.startsWith('vidro://'));
  if (urlArg) handleAuthUrl(urlArg);
});

app.on('open-url', (event, url) => {
  event.preventDefault();
  handleAuthUrl(url);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('second-instance', (_event, commandLine) => {
  // On Windows, when user opens vidro://auth?token=... while app is running,
  // a second instance is launched with the URL in commandLine
  const url = commandLine.find((arg) => arg.startsWith('vidro://'));
  if (url) handleAuthUrl(url);

  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  }
});

app.on('activate', () => {
  const allWindows = BrowserWindow.getAllWindows();
  if (allWindows.length) {
    allWindows[0].focus();
  } else {
    createWindow();
  }
});

export function getMainWindow() {
  return mainWindow;
}
