import { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { Minus } from 'lucide-react';
import './index.css';
import './webcam-preview.css';

function WebcamPreviewApp() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('[vidro:webcam-preview-ui] mount, requesting getUserMedia');
    let s: MediaStream | null = null;
    let cancelled = false;

    (async () => {
      try {
        s = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: 'user',
            width: { ideal: 640 },
            height: { ideal: 480 },
          },
        });
        if (cancelled) {
          s.getTracks().forEach((t) => t.stop());
          return;
        }
        console.log('[vidro:webcam-preview-ui] getUserMedia OK', s.getVideoTracks().map((t) => t.label));
        setStream(s);
      } catch (e) {
        if (cancelled) return;
        const msg = e instanceof Error ? e.message : 'Camera unavailable';
        console.error('[vidro:webcam-preview-ui] getUserMedia failed', msg, e);
        setError(msg);
      }
    })();

    return () => {
      cancelled = true;
      if (s) {
        s.getTracks().forEach((t) => t.stop());
      }
      const v = videoRef.current;
      if (v) v.srcObject = null;
    };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !stream) return;
    v.srcObject = stream;
    void v.play().catch(() => undefined);
  }, [stream]);

  const live = Boolean(stream);

  return (
    <div className="webcam-preview-root" aria-label="Webcam preview — drag to move">
      <button
        type="button"
        className="webcam-preview-minimize"
        title="Minimize to taskbar"
        aria-label="Minimize camera preview"
        onClick={() => window.electronAPI?.minimizeFloatingWindow?.()}
      >
        <Minus className="webcam-preview-minimize-icon" strokeWidth={2.5} />
      </button>
      <div className="webcam-preview-ring">
        {live && <span className="webcam-preview-live-dot" aria-hidden title="Live" />}
        <div className="webcam-preview-inner">
          {live ? (
            <video ref={videoRef} className="webcam-preview-video" autoPlay playsInline muted />
          ) : (
            <div className="webcam-preview-fallback">{error ?? 'Starting camera…'}</div>
          )}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<WebcamPreviewApp />);
