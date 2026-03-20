import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

type Props = {
  stream: MediaStream;
  onDone: (blob: Blob) => void;
  onCancel: () => void;
};

/**
 * Fullscreen overlay: drag on the video preview to select a region, then crop to PNG.
 */
export function ScreenshotRegionOverlay({ stream, onDone, onCancel }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [dragging, setDragging] = useState(false);
  /** Selection in display pixels relative to video element top-left */
  const [a, setA] = useState<{ x: number; y: number } | null>(null);
  const [b, setB] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.srcObject = stream;
    void v.play().catch(() => {});
    return () => {
      v.srcObject = null;
    };
  }, [stream]);

  const displayBox = useCallback(() => {
    if (!a || !b) return null;
    const x1 = Math.min(a.x, b.x);
    const y1 = Math.min(a.y, b.y);
    const x2 = Math.max(a.x, b.x);
    const y2 = Math.max(a.y, b.y);
    const w = x2 - x1;
    const h = y2 - y1;
    if (w < 4 || h < 4) return null;
    return { x1, y1, w, h };
  }, [a, b]);

  const relPoint = (e: React.PointerEvent) => {
    const v = videoRef.current;
    if (!v) return null;
    const vr = v.getBoundingClientRect();
    const x = e.clientX - vr.left;
    const y = e.clientY - vr.top;
    if (x < 0 || y < 0 || x > vr.width || y > vr.height) return null;
    return { x, y };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const p = relPoint(e);
    if (!p) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
    setA(p);
    setB(p);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const p = relPoint(e);
    if (p) setB(p);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging) return;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    setDragging(false);
  };

  const cropAndFinish = () => {
    const v = videoRef.current;
    const box = displayBox();
    if (!v || !box || !v.videoWidth) return;
    const vr = v.getBoundingClientRect();
    const scaleX = v.videoWidth / vr.width;
    const scaleY = v.videoHeight / vr.height;
    const sx = box.x1 * scaleX;
    const sy = box.y1 * scaleY;
    const sw = box.w * scaleX;
    const sh = box.h * scaleY;

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(sw);
    canvas.height = Math.floor(sh);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(v, sx, sy, sw, sh, 0, 0, sw, sh);
    canvas.toBlob(
      (blob) => {
        if (blob) onDone(blob);
        else onCancel();
      },
      'image/png',
      1
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  const box = displayBox();

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-black/90">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2 text-white">
        <p className="text-xs sm:text-sm">
          Drag on the preview to select a region. <kbd className="rounded bg-white/10 px-1">Esc</kbd> to cancel.
        </p>
        <div className="flex shrink-0 gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" size="sm" disabled={!box} onClick={cropAndFinish}>
            Use region
          </Button>
        </div>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto p-2">
        <div className="relative inline-block max-h-full max-w-full">
          <video
            ref={videoRef}
            className="max-h-[calc(100vh-120px)] max-w-full select-none touch-none"
            muted
            playsInline
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          />
          {box && (
            <div
              className="pointer-events-none absolute border-2 border-primary bg-primary/25"
              style={{
                left: box.x1,
                top: box.y1,
                width: box.w,
                height: box.h,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
