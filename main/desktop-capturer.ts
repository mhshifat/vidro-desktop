import { ipcMain, type BrowserWindow } from 'electron';
import type { DesktopCapturerSource } from 'electron';

type PendingPick = {
  finish: (selected: DesktopCapturerSource | null) => void;
  sources: DesktopCapturerSource[];
};

const pendingByRequestId = new Map<string, PendingPick>();

type DisplayMediaRequest = Electron.DisplayMediaRequestHandlerHandlerRequest;
type StreamsCallback = (streams: Electron.Streams) => void;

/**
 * Electron ≥33 throws in the main process if `callback({})` is used when video was requested
 * (e.g. user cancels custom picker). That error bubbled to `desktop-capture-submit` and broke IPC.
 * The renderer's getDisplayMedia still rejects; we only prevent an unhandled main-process throw.
 */
function safeDisplayMediaCallback(cb: StreamsCallback, streams: Electron.Streams): void {
  try {
    cb(streams);
  } catch (err) {
    console.warn(
      '[vidro desktop-capturer] display media callback failed (often user cancel):',
      err instanceof Error ? err.message : err
    );
  }
}

function streamsForSelection(request: DisplayMediaRequest, video: DesktopCapturerSource): Electron.Streams {
  const streams: Electron.Streams = { video };
  if (request.audioRequested && process.platform === 'win32') {
    streams.audio = 'loopback';
  }
  return streams;
}

/**
 * When the renderer calls getDisplayMedia, Electron requires a handler.
 * We list screens + windows and let the user pick in the app (instead of always using sources[0]).
 */
export function setupDesktopCapturer(
  sess: Electron.Session,
  getMainWindow: () => BrowserWindow | null
): void {
  ipcMain.handle('desktop-capture-submit', (_event, requestId: unknown, sourceId: unknown) => {
    if (typeof requestId !== 'string') return false;
    const p = pendingByRequestId.get(requestId);
    if (!p) return false;

    const id = typeof sourceId === 'string' && sourceId.length > 0 ? sourceId : null;
    if (!id) {
      p.finish(null);
      return true;
    }
    const src = p.sources.find((s) => s.id === id) ?? p.sources[0] ?? null;
    p.finish(src);
    return true;
  });

  sess.setDisplayMediaRequestHandler((request, callback) => {
    void (async () => {
      const { desktopCapturer } = await import('electron');
      let sources: DesktopCapturerSource[];
      try {
        sources = await desktopCapturer.getSources({
          types: ['screen', 'window'],
          thumbnailSize: { width: 320, height: 180 },
        });
      } catch {
        safeDisplayMediaCallback(callback, {});
        return;
      }
      if (!sources.length) {
        safeDisplayMediaCallback(callback, {});
        return;
      }

      const win = getMainWindow();
      if (!win || win.isDestroyed()) {
        safeDisplayMediaCallback(callback, streamsForSelection(request, sources[0]));
        return;
      }

      const requestId = crypto.randomUUID();
      let settled = false;
      const settle = (selected: DesktopCapturerSource | null) => {
        if (settled) return;
        settled = true;
        pendingByRequestId.delete(requestId);
        if (selected) {
          safeDisplayMediaCallback(callback, streamsForSelection(request, selected));
        } else {
          safeDisplayMediaCallback(callback, {});
        }
      };

      const timeout = setTimeout(() => {
        settle(sources[0] ?? null);
      }, 120_000);

      const finish = (selected: DesktopCapturerSource | null) => {
        clearTimeout(timeout);
        settle(selected);
      };

      pendingByRequestId.set(requestId, { finish, sources });

      const payload = {
        requestId,
        sources: sources.map((s) => ({
          id: s.id,
          name: s.name,
          thumbnailDataUrl: s.thumbnail.toDataURL(),
        })),
      };

      win.webContents.send('desktop-capture-pick', payload);
    })();
  });
}
