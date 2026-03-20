import { BrowserWindow, ipcMain } from 'electron';
import { APP_NAME } from './app-icon';

const MINIMIZABLE_TITLES = new Set([`${APP_NAME} — Recording`, `${APP_NAME} — Camera preview`]);

export function registerFloatingWindowMinimizeIpc(ipc: typeof ipcMain) {
  ipc.on('floating-window:minimize', (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win || win.isDestroyed()) return;
    if (!MINIMIZABLE_TITLES.has(win.getTitle())) return;
    win.minimize();
  });
}
