import { useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Pause, Play, Square, X, Video, VideoOff, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RecordingLiveStats, RecordingState } from '@/hooks/useRecording';

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function formatElapsed(ms: number) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

type Props = {
  /** When true, rendered in a separate frameless BrowserWindow; use native window drag (Electron). */
  detached?: boolean;
  recordingState: RecordingState;
  liveStats: RecordingLiveStats;
  webcamEnabled: boolean;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
};

export function FloatingRecordingWidget({
  detached = false,
  recordingState,
  liveStats,
  webcamEnabled,
  onPause,
  onResume,
  onStop,
}: Props) {
  const visible = recordingState === 'recording' || recordingState === 'paused';
  const widgetRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origLeft: number;
    origTop: number;
  } | null>(null);

  useEffect(() => {
    if (detached) return;
    if (!visible) {
      setPosition(null);
      return;
    }
    if (position !== null) return;
    const w = 380;
    setPosition({
      left: clamp(Math.round((window.innerWidth - w) / 2), 12, window.innerWidth - w - 12),
      top: clamp(window.innerHeight - 88, 12, window.innerHeight - 56),
    });
  }, [detached, visible, position]);

  const onPointerDownDrag = useCallback(
    (e: React.PointerEvent) => {
      if (detached) return;
      if (!position) return;
      const target = e.target as HTMLElement;
      if (!target.closest('[data-widget-drag]')) return;
      if (target.closest('button')) return;
      e.preventDefault();
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origLeft: position.left,
        origTop: position.top,
      };
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    [detached, position]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (detached) return;
      if (!dragRef.current || !widgetRef.current) return;
      const rect = widgetRef.current.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      setPosition({
        left: clamp(dragRef.current.origLeft + dx, 8, window.innerWidth - w - 8),
        top: clamp(dragRef.current.origTop + dy, 8, window.innerHeight - h - 8),
      });
    },
    [detached]
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (detached) return;
      dragRef.current = null;
      setDragging(false);
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    },
    [detached]
  );

  if (!visible) return null;
  if (!detached && position === null) return null;

  const paused = recordingState === 'paused';
  const canPauseResume =
    typeof MediaRecorder !== 'undefined' &&
    typeof MediaRecorder.prototype.pause === 'function';

  const dragStyle = { WebkitAppRegion: 'drag' } as React.CSSProperties;
  const noDragStyle = { WebkitAppRegion: 'no-drag' } as React.CSSProperties;

  return (
    <div
      ref={widgetRef}
      role="toolbar"
      aria-label="Recording controls"
      className={cn(
        'z-[250] flex select-none items-center gap-2 rounded-full border border-white/10 bg-zinc-950/95 px-3 py-2 pr-2 shadow-2xl shadow-black/40 ring-1 ring-white/5 backdrop-blur-md',
        detached ? 'relative w-full max-w-[480px]' : 'fixed',
        !detached && dragging && 'cursor-grabbing',
        !detached && !dragging && 'cursor-default'
      )}
      style={
        detached
          ? undefined
          : position
            ? { left: position.left, top: position.top }
            : undefined
      }
      onPointerDown={detached ? undefined : onPointerDownDrag}
      onPointerMove={detached ? undefined : onPointerMove}
      onPointerUp={detached ? undefined : onPointerUp}
      onPointerCancel={detached ? undefined : onPointerUp}
    >
      <div
        data-widget-drag
        className={cn(
          'flex min-w-0 flex-1 items-center gap-3 py-0.5',
          detached ? 'cursor-default' : 'cursor-grab active:cursor-grabbing',
          !detached && dragging && 'cursor-grabbing'
        )}
        style={detached ? dragStyle : undefined}
      >
        <div className="relative flex size-9 shrink-0 items-center justify-center" aria-hidden>
          <span className="absolute size-8 rounded-full border-2 border-zinc-600 bg-zinc-800/80" />
          <span className="absolute top-1.5 size-1 rounded-full bg-blue-400/90" />
          <span className="relative size-2.5 rounded-full bg-primary shadow-[0_0_12px] shadow-primary/50" />
        </div>

        <div className="min-w-0">
          {/* nowrap: extra “Paused” line used to wrap and clip the file-size row in the fixed-height overlay window */}
          <div className="flex min-w-0 flex-nowrap items-center gap-2">
            <span className="shrink-0 rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-primary-foreground">
              REC
            </span>
            <span className="shrink-0 font-mono text-base font-semibold tabular-nums text-white">
              {formatElapsed(liveStats.elapsedMs)}
            </span>
            {paused && (
              <span className="truncate text-[10px] font-semibold uppercase tracking-wide text-amber-400/95">
                · Paused
              </span>
            )}
          </div>
          <p className="leading-tight font-mono text-[11px] tabular-nums text-zinc-500">
            {formatBytes(liveStats.bytes)}
          </p>
        </div>

        <div className="h-8 w-px shrink-0 bg-white/10" aria-hidden />

        <div className="flex shrink-0 items-center gap-0.5 text-zinc-400">
          <span
            className="flex size-9 items-center justify-center rounded-full"
            title={webcamEnabled ? 'Webcam overlay on' : 'Webcam overlay off'}
          >
            {webcamEnabled ? (
              <Video className="size-[18px] text-primary" />
            ) : (
              <VideoOff className="size-[18px]" />
            )}
          </span>
          <span
            className="flex size-9 items-center justify-center rounded-full"
            title="Stays on this device until you stop — then uploads if you’re signed in"
          >
            <ShieldCheck className="size-[18px] text-emerald-500/90" />
          </span>
        </div>
      </div>

      <div className="h-8 w-px shrink-0 bg-white/10" aria-hidden />

      <div className="flex shrink-0 items-center gap-1" style={detached ? noDragStyle : undefined}>
        {canPauseResume && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              paused ? onResume() : onPause();
            }}
            className="flex size-9 items-center justify-center rounded-full text-white transition hover:bg-white/10"
            title={paused ? 'Resume' : 'Pause'}
            aria-label={paused ? 'Resume recording' : 'Pause recording'}
            style={detached ? noDragStyle : undefined}
          >
            {paused ? <Play className="size-5 fill-white" /> : <Pause className="size-5" />}
          </button>
        )}
        {detached && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              window.electronAPI?.minimizeFloatingWindow?.();
            }}
            className="flex size-9 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
            title="Minimize to taskbar"
            aria-label="Minimize recording bar"
            style={noDragStyle}
          >
            <Minus className="size-5" strokeWidth={2.5} />
          </button>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStop();
          }}
          className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition hover:bg-primary/90"
          title="Stop recording"
          aria-label="Stop recording"
          style={detached ? noDragStyle : undefined}
        >
          <Square className="size-5 fill-current" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onStop();
          }}
          className="flex size-9 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
          title="Stop recording"
          aria-label="Stop and close"
          style={detached ? noDragStyle : undefined}
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  );
}
