/**
 * Grab one frame from an Electron desktop capturer source and crop to a global-DIP rectangle.
 */
import { waitForCapturedVideoFrames } from '@/lib/wait-captured-video-frames';

export type DesktopSourceMeta = {
  sourceId: string;
  bounds: { x: number; y: number; width: number; height: number };
  scaleFactor: number;
};

export type GlobalRect = { x: number; y: number; width: number; height: number };

export async function captureDesktopRegionToPngBlob(
  meta: DesktopSourceMeta,
  globalRect: GlobalRect
): Promise<Blob> {
  const constraints = {
    audio: false,
    video: {
      // Electron / Chromium desktop capture (not in standard TS types)
      mandatory: {
        chromeMediaSource: 'desktop',
        chromeMediaSourceId: meta.sourceId,
        maxWidth: 10000,
        maxHeight: 10000,
      },
    },
  } as MediaStreamConstraints;

  const stream = await navigator.mediaDevices.getUserMedia(constraints);
  try {
    const video = document.createElement('video');
    video.srcObject = stream;
    video.muted = true;
    await video.play();
    await new Promise<void>((resolve) => {
      if (video.videoWidth > 0 && video.videoHeight > 0) resolve();
      else video.onloadedmetadata = () => resolve();
    });

    /** Same as full-surface: first decoded frames can predate overlay close / window hide. */
    await waitForCapturedVideoFrames(video, 10);

    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const db = meta.bounds;
    const scaleX = vw / db.width;
    const scaleY = vh / db.height;

    const x1 = Math.max(globalRect.x, db.x);
    const y1 = Math.max(globalRect.y, db.y);
    const x2 = Math.min(globalRect.x + globalRect.width, db.x + db.width);
    const y2 = Math.min(globalRect.y + globalRect.height, db.y + db.height);
    const cw = Math.max(1, Math.round(x2 - x1));
    const ch = Math.max(1, Math.round(y2 - y1));
    const sx = Math.round((x1 - db.x) * scaleX);
    const sy = Math.round((y1 - db.y) * scaleY);
    const sw = Math.max(1, Math.round(cw * scaleX));
    const sh = Math.max(1, Math.round(ch * scaleY));

    const canvas = document.createElement('canvas');
    canvas.width = sw;
    canvas.height = sh;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not create canvas context');
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, sw, sh);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png');
    });
  } finally {
    stream.getTracks().forEach((t) => t.stop());
  }
}
