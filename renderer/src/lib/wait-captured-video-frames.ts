/**
 * After the desktop changes (e.g. our window hides), the screen-capture video track can still
 * decode a few buffered frames that include the old pixels. Skip ahead by waiting for new
 * presentation callbacks before drawImage().
 */
export async function waitForCapturedVideoFrames(video: HTMLVideoElement, frameCount: number): Promise<void> {
  const v = video as HTMLVideoElement & {
    requestVideoFrameCallback?: (cb: () => void) => number;
  };
  for (let i = 0; i < frameCount; i++) {
    await new Promise<void>((resolve) => {
      if (typeof v.requestVideoFrameCallback === 'function') {
        v.requestVideoFrameCallback(() => resolve());
      } else {
        requestAnimationFrame(() => resolve());
      }
    });
  }
}
