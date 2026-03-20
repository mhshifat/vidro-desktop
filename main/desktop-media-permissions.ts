import type { Session } from 'electron';

/**
 * Desktop region screenshots use `getUserMedia({ chromeMediaSource: 'desktop', ... })` in the
 * renderer after `await region-picker-open`. That breaks Chromium’s transient user-activation
 * chain, so permission checks/requests must be allowed explicitly.
 */
export function setupDesktopMediaPermissions(sess: Session): void {
  /**
   * `false` = deny check. Only force-allow what we need for desktop `getUserMedia`;
   * other permissions keep Chromium defaults where possible (see Electron session docs).
   */
  sess.setPermissionCheckHandler((_webContents, permission) => {
    if (permission === 'media') return true;
    return false;
  });

  sess.setPermissionRequestHandler((_webContents, permission, callback) => {
    if (permission === 'display-capture' || permission === 'media') {
      callback(true);
      return;
    }
    callback(false);
  });
}
