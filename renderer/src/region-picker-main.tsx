import { useCallback, useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './region-picker-base.css';
import './region-picker.css';

/**
 * Do not use setPointerCapture on the fullscreen root: while capture is active, pointer events
 * are delivered to the root instead of the toolbar, so "Capture region" / Cancel never receive clicks.
 * Track drag with window-level listeners instead.
 */

const MIN_SIZE = 8;

/** Dim strips around selection — real hit targets so clicks are not lost through transparent areas (macOS Electron). */
function DimStrips({ box }: { box: { x: number; y: number; width: number; height: number } }) {
  const { x, y, width, height } = box;
  return (
    <>
      <div className="region-picker-strip" style={{ left: 0, top: 0, right: 0, height: y }} aria-hidden />
      <div
        className="region-picker-strip"
        style={{ left: 0, top: y + height, right: 0, bottom: 0 }}
        aria-hidden
      />
      <div className="region-picker-strip" style={{ left: 0, top: y, width: x, height }} aria-hidden />
      <div
        className="region-picker-strip"
        style={{ left: x + width, top: y, right: 0, height }}
        aria-hidden
      />
    </>
  );
}

function RegionPickerApp() {
  const [dragging, setDragging] = useState(false);
  const [a, setA] = useState<{ x: number; y: number } | null>(null);
  const [b, setB] = useState<{ x: number; y: number } | null>(null);

  const box = useMemo(() => {
    if (!a || !b) return null;
    const x1 = Math.min(a.x, b.x);
    const y1 = Math.min(a.y, b.y);
    const x2 = Math.max(a.x, b.x);
    const y2 = Math.max(a.y, b.y);
    const width = x2 - x1;
    const height = y2 - y1;
    if (width < MIN_SIZE || height < MIN_SIZE) return null;
    return { x: x1, y: y1, width, height };
  }, [a, b]);

  const cancel = useCallback(() => {
    void window.electronAPI?.regionPickerSubmit?.(null);
  }, []);

  const submit = useCallback(() => {
    if (!box) return;
    void window.electronAPI
      ?.regionPickerSubmit?.({
        x: Math.round(box.x),
        y: Math.round(box.y),
        width: Math.round(box.width),
        height: Math.round(box.height),
      })
      ?.then((r) => {
        if (r && typeof r === 'object' && (r as { ok?: boolean }).ok === false) {
          console.error('[region-picker] Capture failed — main rejected submit', r);
        }
      })
      .catch((err) => console.error('[region-picker] Capture IPC error', err));
  }, [box]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cancel();
      if (e.key === 'Enter' && box) submit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cancel, box, submit]);

  const onRootPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.region-picker-toolbar')) return;
    setDragging(true);
    setA({ x: e.clientX, y: e.clientY });
    setB({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (ev: PointerEvent) => {
      setB({ x: ev.clientX, y: ev.clientY });
    };
    const endDrag = () => {
      setDragging(false);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, [dragging]);

  return (
    <div
      className={`region-picker-root ${!box ? 'region-picker-root--fulldim' : ''}`}
      role="application"
      aria-label="Screen region screenshot"
      onPointerDown={onRootPointerDown}
    >
      {box && (
        <>
          <DimStrips box={box} />
          <div
            className="region-picker-hole-hit"
            style={{
              left: box.x,
              top: box.y,
              width: box.width,
              height: box.height,
            }}
            aria-hidden
          />
          <div
            className="region-picker-hole-border"
            style={{
              left: box.x,
              top: box.y,
              width: box.width,
              height: box.height,
            }}
            aria-hidden
          />
        </>
      )}

      <div className="region-picker-hint">
        {box ? (
          <>
            <strong>
              {Math.round(box.width)} × {Math.round(box.height)}
            </strong>
            <span className="region-picker-hint-sub">
              {' '}
              — Enter or Capture · Esc cancels · drag again to redraw
            </span>
          </>
        ) : (
          <>
            <strong>Click and drag</strong>
            <span className="region-picker-hint-sub">
              {' '}
              on the dimmed screen to draw a rectangle, then tap Capture region.
            </span>
          </>
        )}
      </div>

      <div
        className="region-picker-toolbar"
        onPointerDown={(e) => e.stopPropagation()}
        onPointerMove={(e) => e.stopPropagation()}
      >
        <button type="button" className="region-picker-btn-secondary" onClick={cancel}>
          Cancel
        </button>
        <button
          type="button"
          className="region-picker-btn-primary"
          onClick={submit}
          disabled={!box}
          title={!box ? 'Drag a rectangle on the screen first' : undefined}
        >
          Capture region
        </button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<RegionPickerApp />);
