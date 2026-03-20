import { useState, useEffect, useRef } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { APP_NAME, API_URL, AUTH_TOKEN_URL, AUTH_SIGN_OUT_URL } from '@/lib/app-config';
import { useRecording } from '@/hooks/useRecording';
import { useScreenshot, type ScreenshotCaptureMode } from '@/hooks/useScreenshot';
import { CaptureSourcePicker, type CaptureSourceItem } from '@/components/CaptureSourcePicker';
import { ScreenshotRegionOverlay } from '@/components/ScreenshotRegionOverlay';
import {
  Circle,
  Square,
  Camera,
  LogIn,
  LogOut,
  Mic,
  Volume2,
  Video,
  Monitor,
  Check,
  LayoutGrid,
  AppWindow,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

type CaptureKind = 'screen' | 'camera';
type CaptureScopeHint = 'display' | 'window';

/** Same mark as web `app-sidebar` / `public/icon.svg` — record “target” on red squircle */
const LogoIcon = () => (
  <div
    className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-red-500 shadow-lg shadow-red-500/25"
    aria-hidden
  >
    <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5">
      <circle cx="16" cy="16" r="7" fill="white" opacity="0.9" />
      <circle cx="16" cy="16" r="3.5" fill="#ef4444" />
    </svg>
  </div>
);

function SelectRow({
  icon: Icon,
  label,
  value,
  onChange,
  options,
  disabled,
}: {
  icon: typeof Mic;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="sr-only">{label}</span>
      <div className="flex min-h-[44px] items-center gap-2 rounded-2xl border border-border bg-background px-3 py-2 shadow-xs">
        <Icon className="size-5 shrink-0 text-primary" aria-hidden />
        <select
          aria-label={label}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm font-medium text-foreground outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    </label>
  );
}

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const tokenRef = useRef<string | null>(null);
  tokenRef.current = token;
  const [loading, setLoading] = useState(true);
  const [includeMic, setIncludeMic] = useState(false);
  const [includeSystemAudio, setIncludeSystemAudio] = useState(true);
  const [includeCamera, setIncludeCamera] = useState(false);
  const [captureKind, setCaptureKind] = useState<CaptureKind>('screen');
  const [captureScopeHint, setCaptureScopeHint] = useState<CaptureScopeHint>('display');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [screenshotMode, setScreenshotMode] = useState<ScreenshotCaptureMode>('full');
  const [capturePick, setCapturePick] = useState<{ requestId: string; sources: CaptureSourceItem[] } | null>(
    null
  );
  const [recordingWebcamOn, setRecordingWebcamOn] = useState(false);

  const {
    state: recordingState,
    error: recordingError,
    uploadProgress,
    liveStats,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
  } = useRecording();
  const {
    capturing: screenshotCapturing,
    error: screenshotError,
    captureScreenshot,
    regionPickStream,
    completeRegionScreenshot,
    cancelRegionScreenshot,
  } = useScreenshot();

  const loadToken = async () => {
    if (window.electronAPI) {
      try {
        const t = await window.electronAPI.invoke('auth:get-token');
        const hasToken = typeof t === 'string' && t.length > 0;
        if (hasToken) {
          setToken(t as string);
          setLoading(false);
          return;
        }
      } catch {
        /* fall through */
      }
    }
    try {
      const res = await fetch(AUTH_TOKEN_URL);
      if (res.ok) {
        const data = (await res.json()) as { token?: string };
        const t = data?.token;
        if (typeof t === 'string' && t.length > 0) {
          setToken(t);
        } else {
          setToken(null);
        }
      } else {
        setToken(null);
      }
    } catch {
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadToken();
    (window as unknown as { __vidroSetToken?: (t: string) => void }).__vidroSetToken = (t: string) => {
      if (typeof t === 'string' && t.length > 0) setToken(t);
    };
    const unsub = window.electronAPI?.on('auth:token-received', (tokenFromEvent?: unknown) => {
      if (typeof tokenFromEvent === 'string' && tokenFromEvent.length > 0) {
        setToken(tokenFromEvent);
      } else {
        loadToken();
      }
    });
    const unsubPick = window.electronAPI?.on(
      'desktop-capture-pick',
      (payload?: unknown) => {
        const p = payload as { requestId?: string; sources?: CaptureSourceItem[] } | undefined;
        if (p?.requestId && Array.isArray(p.sources)) {
          setCapturePick({ requestId: p.requestId, sources: p.sources });
        }
      }
    );
    const refresh = () => loadToken();
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', onVisibilityChange);
    const poll = setInterval(() => {
      if (!tokenRef.current) refresh();
    }, 3000);
    return () => {
      delete (window as unknown as { __vidroSetToken?: (t: string) => void }).__vidroSetToken;
      unsub?.();
      unsubPick?.();
      clearInterval(poll);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  /** Separate always-on-top window for recording controls (Electron only). */
  const overlayActive = recordingState === 'recording' || recordingState === 'paused';

  /** Must match actual capture intent so main process opens the webcam circle (PiP / Camera tile). */
  const webcamEnabledForOverlay =
    recordingWebcamOn || captureKind === 'camera' || includeCamera;

  useEffect(() => {
    const api = window.electronAPI;
    if (!api?.recordingOverlayOpen || !api.recordingOverlayClose) {
      if (import.meta.env.DEV) {
        console.warn('[vidro:app] recording overlay IPC missing (not Electron?)');
      }
      return;
    }
    if (import.meta.env.DEV) {
      console.log('[vidro:app] overlay effect', {
        overlayActive,
        webcamEnabledForOverlay,
        recordingWebcamOn,
        captureKind,
        includeCamera,
        recordingState,
      });
    }
    if (overlayActive) {
      api.recordingOverlayOpen({ webcamEnabled: webcamEnabledForOverlay });
    } else {
      api.recordingOverlayClose();
    }
  }, [overlayActive, webcamEnabledForOverlay]);

  /** Webcam preview window is opened/closed from the main process when the recording overlay opens/updates/closes (avoids Strict Mode / duplicate-overlay races). */

  useEffect(() => {
    const api = window.electronAPI;
    if (!api?.recordingOverlayUpdate || !overlayActive) return;
    api.recordingOverlayUpdate({
      recordingState: recordingState === 'paused' ? 'paused' : 'recording',
      liveStats,
      webcamEnabled: webcamEnabledForOverlay,
    });
  }, [overlayActive, recordingState, liveStats, webcamEnabledForOverlay]);

  useEffect(() => {
    const unsub = window.electronAPI?.on('recording-control', (action?: unknown) => {
      if (action === 'pause') pauseRecording();
      else if (action === 'resume') resumeRecording();
      else if (action === 'stop') stopRecording();
    });
    return () => unsub?.();
  }, [pauseRecording, resumeRecording, stopRecording]);

  const handleSignOut = async () => {
    await window.electronAPI?.invoke('auth:sign-out');
    try {
      await fetch(AUTH_SIGN_OUT_URL, { method: 'POST' });
    } catch {
      /* ignore */
    }
    setToken(null);
  };

  const handleStartOrStopRecording = () => {
    if (recordingState === 'recording' || recordingState === 'paused' || recordingState === 'stopping') {
      stopRecording();
    } else {
      setRecordingWebcamOn(captureKind === 'camera' ? true : includeCamera);
      startRecording({
        includeMic,
        includeSystemAudio,
        includeCamera: captureKind === 'camera' ? true : includeCamera,
      });
    }
  };

  const handleScreenshot = () => {
    void captureScreenshot(screenshotMode);
  };

  const setKindScreen = () => {
    setCaptureKind('screen');
  };

  const setKindCamera = () => {
    setCaptureKind('camera');
    setIncludeCamera(true);
  };

  const busy = !!capturePick || !!regionPickStream;
  const recordDisabled =
    recordingState === 'selecting' || recordingState === 'stopping' || busy;

  /** Keep all hooks above; never early-return before hooks (Rules of Hooks). */
  if (loading) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center bg-muted/30">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[480px] flex-col bg-muted/40">
      {capturePick && (
        <CaptureSourcePicker
          requestId={capturePick.requestId}
          sources={capturePick.sources}
          onClose={() => setCapturePick(null)}
        />
      )}
      {regionPickStream && (
        <ScreenshotRegionOverlay
          stream={regionPickStream}
          onDone={(blob) => void completeRegionScreenshot(blob)}
          onCancel={cancelRegionScreenshot}
        />
      )}

      <div className="flex flex-1 items-start justify-center overflow-y-auto p-4 sm:p-6">
        <div className="w-full max-w-[400px] rounded-3xl border border-border bg-card p-6 shadow-sm">
          {/* Header */}
          <div className="mb-6 flex flex-col items-center gap-2">
            <LogoIcon />
            <h1 className="text-xl font-bold tracking-tight text-foreground">{APP_NAME}</h1>
          </div>

          {!token ? (
            <div className="flex flex-col items-center gap-4 py-2">
              <p className="text-center text-sm text-muted-foreground">
                Sign in to record your screen and capture screenshots
              </p>
              <a
                href={`${API_URL}/api/auth/desktop-callback`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants(), 'h-11 w-full max-w-xs gap-2 rounded-2xl text-base')}
              >
                <LogIn className="size-4" />
                Sign in
              </a>
              <button
                type="button"
                onClick={() => loadToken()}
                className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
              >
                Already signed in? Refresh
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {(recordingError || screenshotError) && (
                <p className="rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                  {recordingError || screenshotError}
                </p>
              )}
              {uploadProgress && (
                <p className="text-center text-xs text-muted-foreground">
                  Uploading… {Math.round((uploadProgress.loaded / uploadProgress.total) * 100)}%
                </p>
              )}

              {/* Screen vs Camera */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={setKindScreen}
                  className={cn(
                    'relative flex flex-col gap-3 rounded-2xl border p-4 text-left transition-colors',
                    captureKind === 'screen'
                      ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                      : 'border-border bg-background hover:bg-muted/40'
                  )}
                >
                  <span className="absolute right-3 top-3 flex size-5 items-center justify-center rounded border border-border bg-background">
                    {captureKind === 'screen' ? (
                      <Check className="size-3.5 text-primary" strokeWidth={3} />
                    ) : null}
                  </span>
                  <Monitor
                    className={cn('size-8', captureKind === 'screen' ? 'text-primary' : 'text-muted-foreground')}
                  />
                  <span className="font-semibold text-foreground">Screen</span>
                  <span className="text-[11px] leading-snug text-muted-foreground">
                    Record a display or window
                  </span>
                </button>
                <button
                  type="button"
                  onClick={setKindCamera}
                  className={cn(
                    'relative flex flex-col gap-3 rounded-2xl border p-4 text-left transition-colors',
                    captureKind === 'camera'
                      ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                      : 'border-border bg-background hover:bg-muted/40'
                  )}
                >
                  <span className="absolute right-3 top-3 flex size-5 items-center justify-center rounded border border-border bg-background">
                    {captureKind === 'camera' ? (
                      <Check className="size-3.5 text-primary" strokeWidth={3} />
                    ) : null}
                  </span>
                  <Video
                    className={cn('size-8', captureKind === 'camera' ? 'text-primary' : 'text-muted-foreground')}
                  />
                  <span className="font-semibold text-foreground">Camera</span>
                  <span className="text-[11px] leading-snug text-muted-foreground">
                    Screen + webcam overlay (PiP)
                  </span>
                </button>
              </div>

              {/* Recording settings */}
              <section className="space-y-3">
                <h2 className="text-sm font-bold text-foreground">Recording settings</h2>
                <p className="text-[11px] text-muted-foreground">
                  When you start, pick a source in the system dialog — match your intent below.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCaptureScopeHint('display')}
                    className={cn(
                      'flex items-center justify-between gap-2 rounded-full border px-3 py-2.5 text-left text-sm font-medium transition-colors',
                      captureScopeHint === 'display'
                        ? 'border-primary bg-primary/10 text-foreground'
                        : 'border-border bg-muted/30 text-muted-foreground hover:bg-muted/50'
                    )}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <LayoutGrid className="size-4 shrink-0 text-primary" />
                      <span className="truncate">Full display</span>
                    </span>
                    {captureScopeHint === 'display' ? (
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="size-5 shrink-0 rounded-full border-2 border-muted-foreground/30" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCaptureScopeHint('window')}
                    className={cn(
                      'flex items-center justify-between gap-2 rounded-full border px-3 py-2.5 text-left text-sm font-medium transition-colors',
                      captureScopeHint === 'window'
                        ? 'border-primary bg-primary/10 text-foreground'
                        : 'border-border bg-muted/30 text-muted-foreground hover:bg-muted/50'
                    )}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <AppWindow className="size-4 shrink-0 text-primary" />
                      <span className="truncate">Single window</span>
                    </span>
                    {captureScopeHint === 'window' ? (
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="size-5 shrink-0 rounded-full border-2 border-muted-foreground/30" />
                    )}
                  </button>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <SelectRow
                    icon={Mic}
                    label="Microphone"
                    value={includeMic ? 'on' : 'off'}
                    onChange={(v) => setIncludeMic(v === 'on')}
                    options={[
                      { value: 'off', label: 'Microphone off' },
                      { value: 'on', label: 'Microphone on' },
                    ]}
                  />
                  <SelectRow
                    icon={Video}
                    label="Webcam overlay"
                    value={includeCamera ? 'on' : 'off'}
                    onChange={(v) => setIncludeCamera(v === 'on')}
                    disabled={captureKind === 'camera'}
                    options={[
                      { value: 'off', label: 'Webcam off' },
                      { value: 'on', label: 'Picture-in-picture' },
                    ]}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setIncludeSystemAudio(!includeSystemAudio)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors',
                    includeSystemAudio
                      ? 'border-primary/40 bg-primary/5'
                      : 'border-border bg-muted/20 hover:bg-muted/40'
                  )}
                >
                  <span className="flex items-center gap-2 text-foreground">
                    <Volume2 className="size-5 text-primary" />
                    System / app audio
                  </span>
                  <span
                    className={cn(
                      'text-xs font-semibold',
                      includeSystemAudio ? 'text-primary' : 'text-muted-foreground'
                    )}
                  >
                    {includeSystemAudio ? 'On' : 'Off'}
                  </span>
                </button>
              </section>

              {/* Advanced */}
              <div>
                <button
                  type="button"
                  onClick={() => setAdvancedOpen(!advancedOpen)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-muted/30 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
                >
                  {advancedOpen ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                  {advancedOpen ? 'Hide advanced options' : 'Show advanced options'}
                </button>
                {advancedOpen && (
                  <div className="mt-4 space-y-4 rounded-2xl border border-dashed border-border bg-muted/20 p-4">
                    <div>
                      <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                        Screenshot
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setScreenshotMode('full')}
                          className={cn(
                            'rounded-xl border px-3 py-2 text-xs font-medium',
                            screenshotMode === 'full' ? 'border-primary bg-primary/10' : 'border-border bg-background'
                          )}
                        >
                          Full surface
                        </button>
                        <button
                          type="button"
                          onClick={() => setScreenshotMode('region')}
                          className={cn(
                            'rounded-xl border px-3 py-2 text-xs font-medium',
                            screenshotMode === 'region' ? 'border-primary bg-primary/10' : 'border-border bg-background'
                          )}
                        >
                          Crop region
                        </button>
                      </div>
                      <p className="mt-2 text-[11px] text-muted-foreground">
                        {screenshotMode === 'full'
                          ? window.electronAPI
                            ? `Pick a display or window in the dialog, then ${APP_NAME} hides briefly so it’s not in the screenshot.`
                            : 'Captures the whole area you pick.'
                          : window.electronAPI
                            ? `The app hides while you pick a region, then captures the desktop (so ${APP_NAME} is not in the shot).`
                            : 'Pick a source, then drag a rectangle on the preview.'}
                      </p>
                    </div>
                    <Button
                      type="button"
                      onClick={handleScreenshot}
                      variant="outline"
                      className="w-full gap-2 rounded-2xl"
                      disabled={screenshotCapturing || busy}
                    >
                      <Camera className="size-4" />
                      {screenshotCapturing ? 'Working…' : 'Take screenshot'}
                    </Button>
                    <Button
                      type="button"
                      onClick={handleSignOut}
                      variant="ghost"
                      className="w-full gap-2 text-muted-foreground"
                      size="sm"
                    >
                      <LogOut className="size-4" />
                      Sign out
                    </Button>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <Button
                  onClick={handleStartOrStopRecording}
                  disabled={recordDisabled}
                  className="h-12 gap-2 rounded-2xl text-base font-semibold shadow-md shadow-primary/15"
                  size="lg"
                >
                  {recordingState === 'recording' || recordingState === 'paused' || recordingState === 'stopping' ? (
                    <>
                      <Square className="size-5" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Circle className="size-5 fill-current" />
                      Record now
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 rounded-2xl text-base font-semibold border-border text-muted-foreground hover:text-foreground"
                  size="lg"
                  disabled={
                    recordingState === 'recording' ||
                    recordingState === 'paused' ||
                    recordingState === 'stopping' ||
                    busy
                  }
                  onClick={handleScreenshot}
                >
                  Screenshot
                </Button>
              </div>
              <p className="text-center text-[10px] leading-relaxed text-muted-foreground">
                Your face appears from the circular preview window in the recording (full display). Keep it visible;
                minimize only if you don’t want it in the video.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
