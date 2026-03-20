import { BrowserWindow, ipcMain, screen, shell } from 'electron';
import { store } from './store';

export function setupIpcHandlers(ipc: typeof ipcMain, getMainWindow: () => BrowserWindow | null) {
  ipc.handle('auth:get-token', () => {
    const token = store.get('authToken', null);
    console.log(
      '[ipc] auth:get-token ->',
      typeof token === 'string' ? `token length ${token.length}` : 'null'
    );
    return token;
  });
  ipc.handle('auth:set-token', (_e, token: string | null) => {
    store.set('authToken', token);
    return true;
  });
  ipc.handle('auth:sign-out', () => {
    store.set('authToken', null);
    return true;
  });

  ipc.handle('storage:get', (_e, key: string) => store.get(key));
  ipc.handle('storage:set', (_e, key: string, value: unknown) => {
    store.set(key, value);
    return true;
  });
  ipc.handle('storage:remove', (_e, key: string) => {
    store.delete(key);
    return true;
  });

  ipc.handle('open-external', (_e, url: string) => {
    if (typeof url === 'string' && (url.startsWith('https:') || url.startsWith('http:'))) {
      shell.openExternal(url);
      return true;
    }
    return false;
  });

  ipc.handle('navigate', async (_e, url: string) => {
    console.log('[ipc] navigate called, url:', url?.slice(0, 80) + '...');
    const win = getMainWindow();
    console.log('[ipc] navigate win:', !!win, 'destroyed:', win?.isDestroyed?.());
    if (!win || win.isDestroyed() || typeof url !== 'string' || (!url.startsWith('https:') && !url.startsWith('http:'))) {
      console.log('[ipc] navigate returning false');
      return false;
    }
    const token = store.get('authToken', null) as string | null;
    if (token) {
      try {
        const parsed = new URL(url);
        const cookieUrl = `${parsed.protocol}//${parsed.host}`;
        const isLocalhost = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
        await win.webContents.session.cookies.set({
          url: cookieUrl,
          name: 'token',
          value: token,
          path: '/',
          secure: parsed.protocol === 'https:',
          httpOnly: true,
          sameSite: 'lax',
          ...(isLocalhost ? {} : { domain: `.${parsed.hostname}` }),
        });
      } catch {
        // ignore cookie errors
      }
    }
    console.log('[ipc] navigate loading URL, setting size');
    win.loadURL(url);
    win.setSize(900, 700);
    win.setMinimumSize(600, 500);
    console.log('[ipc] navigate done');
    return true;
  });

  ipc.handle('desktop:get-sources', async () => {
    const { desktopCapturer } = await import('electron');
    return desktopCapturer.getSources({
      types: ['screen', 'window'],
      thumbnailSize: { width: 150, height: 150 },
    });
  });

  /**
   * Pick a screen desktopCapturer source for the display that contains the center of `rect` (DIP).
   * Used after native region picker to capture one frame without showing the source picker again.
   */
  ipc.handle(
    'desktop:get-source-for-rect',
    async (
      event,
      rect: { x: number; y: number; width: number; height: number }
    ): Promise<{
      sourceId: string;
      bounds: { x: number; y: number; width: number; height: number };
      scaleFactor: number;
    } | null> => {
      const senderWin = BrowserWindow.fromWebContents(event.sender);
      const main = getMainWindow();
      if (!senderWin || !main || senderWin.id !== main.id) return null;
      if (
        !rect ||
        typeof rect.x !== 'number' ||
        typeof rect.y !== 'number' ||
        typeof rect.width !== 'number' ||
        typeof rect.height !== 'number' ||
        rect.width < 1 ||
        rect.height < 1
      ) {
        return null;
      }
      const cx = rect.x + rect.width / 2;
      const cy = rect.y + rect.height / 2;
      const display = screen.getDisplayNearestPoint({ x: Math.round(cx), y: Math.round(cy) });
      const { desktopCapturer } = await import('electron');
      const sources = await desktopCapturer.getSources({
        types: ['screen'],
        thumbnailSize: { width: 1, height: 1 },
      });
      const idStr = String(display.id);
      let source = sources.find((s) => s.display_id === idStr);
      if (!source) {
        const screenOnly = sources.filter((s) => s.id.startsWith('screen:'));
        if (screenOnly.length === 1) source = screenOnly[0];
      }
      if (!source) return null;
      return {
        sourceId: source.id,
        bounds: {
          x: display.bounds.x,
          y: display.bounds.y,
          width: display.bounds.width,
          height: display.bounds.height,
        },
        scaleFactor: display.scaleFactor,
      };
    }
  );
}
