import { ipcMain, type BrowserWindow as BrowserWindowType } from 'electron';

/**
 * Refcounted hide of the main window so "Full surface" and "Crop region" can both tuck Vidro
 * out of the way without double-show/double-hide races.
 */
let mainHideDepthForScreenshot = 0;

/** Hide main if it is currently visible; increments depth only when we actually hid. */
export function requestHideMainForScreenshotCapture(getMain: () => BrowserWindowType | null): void {
  const main = getMain();
  if (!main || main.isDestroyed()) return;
  if (!main.isVisible()) return;
  main.hide();
  mainHideDepthForScreenshot++;
}

/** One matching release per successful hide; shows main when depth returns to 0. */
export function releaseHideMainForScreenshotCapture(getMain: () => BrowserWindowType | null): void {
  if (mainHideDepthForScreenshot <= 0) return;
  mainHideDepthForScreenshot -= 1;
  if (mainHideDepthForScreenshot > 0) return;
  const main = getMain();
  if (!main || main.isDestroyed()) return;
  if (main.isMinimized()) main.restore();
  main.show();
  /** No `focus()` — browser report tab should stay on top after `openExternal`. */
}

export function registerMainWindowScreenshotTuckIpc(
  ipc: typeof ipcMain,
  getMainWindow: () => BrowserWindowType | null
): void {
  ipc.handle('vidro:request-hide-main-for-screenshot', () => {
    requestHideMainForScreenshotCapture(getMainWindow);
    return true;
  });
  /** Kept name for existing renderer calls; releases one tuck level. */
  ipc.handle('vidro:restore-main-after-region-picker', () => {
    releaseHideMainForScreenshotCapture(getMainWindow);
    return true;
  });
}
