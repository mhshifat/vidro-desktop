import { useState, useCallback, useRef, useEffect } from 'react';
import { API_URL } from '@/lib/app-config';
import { getAuthToken } from '@/lib/auth-token';

const MAX_RESOLUTION_HEIGHT = 1080;
const MAX_FPS = 30;
const MAX_FILE_SIZE = 2 * 1024 * 1024 * 1024; // 2 GB

export type RecordingState = 'idle' | 'selecting' | 'recording' | 'paused' | 'stopping';

type CompositeHandle = {
  stop: () => void;
};

/**
 * Draw display + webcam PiP onto a canvas and expose as a MediaStreamTrack.
 * Caller must stop `displayStream` and `cameraStream` tracks when done (in addition to canvas track).
 */
async function startScreenWithWebcamPiP(
  displayStream: MediaStream,
  cameraStream: MediaStream
): Promise<{ videoTrack: MediaStreamTrack; stopCompositor: () => void }> {
  const displayVideo = document.createElement('video');
  const cameraVideo = document.createElement('video');
  displayVideo.muted = true;
  cameraVideo.muted = true;
  displayVideo.playsInline = true;
  cameraVideo.playsInline = true;
  displayVideo.srcObject = displayStream;
  cameraVideo.srcObject = cameraStream;
  await displayVideo.play();
  await cameraVideo.play();

  await new Promise<void>((resolve) => {
    if (displayVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) resolve();
    else displayVideo.onloadeddata = () => resolve();
  });

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create canvas context');

  let rafId: number | null = null;
  let intervalId: number | null = null;
  let rvfcHandle: number | null = null;
  /** Element that owns `rvfcHandle` (must cancel on the same element). */
  let rvfcOwner: HTMLVideoElement | null = null;
  let stopped = false;

  const drawOneFrame = () => {
    if (stopped) return;
    const dw = displayVideo.videoWidth;
    const dh = displayVideo.videoHeight;
    if (!dw || !dh) return;

    const cw = Math.min(dw, 1920);
    const ch = Math.min(dh, MAX_RESOLUTION_HEIGHT);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    ctx.drawImage(displayVideo, 0, 0, cw, ch);

    if (cameraVideo.videoWidth && cameraVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      const margin = Math.max(8, Math.round(Math.min(cw, ch) * 0.02));
      const pipW = Math.round(Math.min(cw, ch) * 0.2);
      const ar = cameraVideo.videoHeight / cameraVideo.videoWidth;
      const pipH = Math.round(pipW * ar);
      const px = cw - pipW - margin;
      const py = ch - pipH - margin;

      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(px - 2, py - 2, pipW + 4, pipH + 4, 10);
      } else {
        ctx.rect(px - 2, py - 2, pipW + 4, pipH + 4);
      }
      ctx.fill();
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(px, py, pipW, pipH, 8);
        ctx.clip();
      }
      ctx.drawImage(cameraVideo, px, py, pipW, pipH);
      ctx.restore();

      ctx.strokeStyle = 'rgba(255,255,255,0.95)';
      ctx.lineWidth = 2;
      if (typeof ctx.roundRect === 'function') {
        ctx.beginPath();
        ctx.roundRect(px + 1, py + 1, pipW - 2, pipH - 2, 6);
        ctx.stroke();
      } else {
        ctx.strokeRect(px + 1, py + 1, pipW - 2, pipH - 2);
      }
    }
  };

  /**
   * RAF is heavily throttled when the app window is in the background, which freezes PiP to one frame.
   * Prefer requestVideoFrameCallback on the webcam (fires when new camera frames arrive), then display RVFC,
   * then a fixed interval fallback.
   */
  const startCompositorLoop = () => {
    const cam = cameraVideo as HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: VideoFrameRequestCallback) => number;
      cancelVideoFrameCallback?: (id: number) => void;
    };
    const disp = displayVideo as HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: VideoFrameRequestCallback) => number;
      cancelVideoFrameCallback?: (id: number) => void;
    };

    const loopCamera = () => {
      if (stopped) return;
      drawOneFrame();
      if (typeof cam.requestVideoFrameCallback === 'function') {
        rvfcOwner = cam;
        rvfcHandle = cam.requestVideoFrameCallback(() => {
          rvfcHandle = null;
          loopCamera();
        });
      }
    };

    if (typeof cam.requestVideoFrameCallback === 'function') {
      rvfcOwner = cam;
      rvfcHandle = cam.requestVideoFrameCallback(() => {
        rvfcHandle = null;
        loopCamera();
      });
      return;
    }

    const loopDisplay = () => {
      if (stopped) return;
      drawOneFrame();
      if (typeof disp.requestVideoFrameCallback === 'function') {
        rvfcOwner = disp;
        rvfcHandle = disp.requestVideoFrameCallback(() => {
          rvfcHandle = null;
          loopDisplay();
        });
      }
    };

    if (typeof disp.requestVideoFrameCallback === 'function') {
      rvfcOwner = disp;
      rvfcHandle = disp.requestVideoFrameCallback(() => {
        rvfcHandle = null;
        loopDisplay();
      });
      return;
    }

    const tick = () => {
      if (stopped) return;
      drawOneFrame();
    };
    intervalId = window.setInterval(tick, Math.round(1000 / MAX_FPS));
  };

  startCompositorLoop();

  // Let one frame paint before captureStream (Chromium)
  await new Promise<void>((r) => requestAnimationFrame(() => r()));

  const canvasStream = canvas.captureStream(MAX_FPS);
  const videoTrack = canvasStream.getVideoTracks()[0];
  if (!videoTrack) throw new Error('Canvas capture produced no video track');

  const stopCompositor = () => {
    stopped = true;
    if (rafId != null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (intervalId != null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    if (rvfcHandle != null && rvfcOwner) {
      const owner = rvfcOwner as HTMLVideoElement & { cancelVideoFrameCallback?: (id: number) => void };
      owner.cancelVideoFrameCallback?.(rvfcHandle);
      rvfcHandle = null;
      rvfcOwner = null;
    }
    videoTrack.stop();
    cameraStream.getTracks().forEach((t) => t.stop());
    displayVideo.srcObject = null;
    cameraVideo.srcObject = null;
  };

  return { videoTrack, stopCompositor };
}

/**
 * Chromium/Electron MediaRecorder only reliably encodes a single audio track into WebM.
 * When both system (display) and microphone are enabled we pass two tracks; the muxer keeps
 * the first (system) and drops the mic — mix them into one track via Web Audio.
 */
async function mixAudioTracksIntoSingleTrack(
  tracks: MediaStreamTrack[]
): Promise<{ track: MediaStreamTrack; close: () => void } | null> {
  const live = tracks.filter((t) => t.kind === 'audio' && t.readyState === 'live');
  if (live.length === 0) return null;
  if (live.length === 1) {
    return {
      track: live[0],
      close: () => {
        /* nothing to tear down */
      },
    };
  }

  const ctx = new AudioContext();
  try {
    await ctx.resume();
  } catch {
    /* still try to connect */
  }
  const dest = ctx.createMediaStreamDestination();
  const sources: MediaStreamAudioSourceNode[] = [];
  for (const track of live) {
    const src = ctx.createMediaStreamSource(new MediaStream([track]));
    src.connect(dest);
    sources.push(src);
  }
  const mixed = dest.stream.getAudioTracks()[0];
  if (!mixed) {
    void ctx.close();
    return null;
  }
  const close = () => {
    try {
      for (const s of sources) {
        try {
          s.disconnect();
        } catch {
          /* ignore */
        }
      }
    } finally {
      void ctx.close();
    }
  };
  return { track: mixed, close };
}

export type RecordingLiveStats = {
  elapsedMs: number;
  bytes: number;
};

export function useRecording() {
  const [state, setState] = useState<RecordingState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<{ loaded: number; total: number } | null>(null);
  const [liveStats, setLiveStats] = useState<RecordingLiveStats>({ elapsedMs: 0, bytes: 0 });
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const compositeRef = useRef<CompositeHandle | null>(null);
  const bytesRef = useRef(0);
  const tickRef = useRef(0);
  const accumulatedMsRef = useRef(0);
  /** Video + rough audio bitrate for live size estimate when MediaRecorder buffers chunks (common with VP9/WebM). */
  const encodingEstimateBpsRef = useRef(2_500_000);
  const requestDataIntervalRef = useRef<number | null>(null);
  /** When mixing system + mic audio, close Web Audio graph on stop / error. */
  const audioMixCloseRef = useRef<(() => void) | null>(null);

  const clearRequestDataInterval = () => {
    if (requestDataIntervalRef.current != null) {
      clearInterval(requestDataIntervalRef.current);
      requestDataIntervalRef.current = null;
    }
  };

  const stopRecording = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
  }, []);

  const pauseRecording = useCallback(() => {
    const rec = recorderRef.current;
    if (!rec || rec.state !== 'recording') return;
    try {
      accumulatedMsRef.current += Date.now() - tickRef.current;
      rec.pause();
      setState('paused');
    } catch (e) {
      console.warn('[recording] Pause not supported for this recorder:', e);
    }
  }, []);

  const resumeRecording = useCallback(() => {
    const rec = recorderRef.current;
    if (!rec || rec.state !== 'paused') return;
    try {
      tickRef.current = Date.now();
      rec.resume();
      setState('recording');
    } catch (e) {
      console.warn('[recording] Resume failed:', e);
    }
  }, []);

  useEffect(() => {
    if (state !== 'recording' && state !== 'paused') return;
    const tick = () => {
      const paused = state === 'paused';
      const elapsedMs = accumulatedMsRef.current + (paused ? 0 : Date.now() - tickRef.current);
      const rawBytes = bytesRef.current;
      // Encoder often emits no non-empty chunks for a long time; show a conservative estimate until data arrives.
      let bytes = rawBytes;
      if (!paused && rawBytes === 0 && elapsedMs >= 400) {
        bytes = Math.floor((encodingEstimateBpsRef.current / 8) * (elapsedMs / 1000) * 0.88);
      }
      setLiveStats({ elapsedMs, bytes });
    };
    tick();
    const id = window.setInterval(tick, 250);
    return () => clearInterval(id);
  }, [state]);

  const startRecording = useCallback(
    async (options: { includeMic?: boolean; includeSystemAudio?: boolean; includeCamera?: boolean } = {}) => {
      clearRequestDataInterval();
      setError(null);
      setState('selecting');
      audioMixCloseRef.current?.();
      audioMixCloseRef.current = null;
      micStreamRef.current?.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
      compositeRef.current?.stop();
      compositeRef.current = null;

      let displayStream: MediaStream | null = null;

      try {
        displayStream = await navigator.mediaDevices.getDisplayMedia({
          video: {
            width: { ideal: 1920 },
            height: { ideal: MAX_RESOLUTION_HEIGHT, max: MAX_RESOLUTION_HEIGHT },
            frameRate: { ideal: MAX_FPS, max: MAX_FPS },
          },
          audio: options.includeSystemAudio ?? false,
        });

        let micStream: MediaStream | null = null;
        if (options.includeMic) {
          try {
            micStream = await navigator.mediaDevices.getUserMedia({
              audio: { echoCancellation: true, noiseSuppression: true },
              video: false,
            });
            micStreamRef.current = micStream;
          } catch {
            micStreamRef.current = null;
          }
        }

        let stream: MediaStream;

        /** Desktop: circular always-on-top webcam window is part of the display capture — skip canvas PiP to avoid a second (squared) face in the file. */
        const useSeparateWebcamPreviewOnly =
          options.includeCamera &&
          typeof window !== 'undefined' &&
          Boolean((window as unknown as { electronAPI?: unknown }).electronAPI);

        if (options.includeCamera && useSeparateWebcamPreviewOnly) {
          stream = new MediaStream([
            ...displayStream.getVideoTracks(),
            ...displayStream.getAudioTracks(),
            ...(micStreamRef.current?.getAudioTracks() ?? []),
          ]);
        } else if (options.includeCamera) {
          let cameraStream: MediaStream | null = null;
          try {
            cameraStream = await navigator.mediaDevices.getUserMedia({
              video: {
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: 'user',
              },
              audio: false,
            });
            const { videoTrack, stopCompositor } = await startScreenWithWebcamPiP(displayStream, cameraStream);
            compositeRef.current = { stop: stopCompositor };
            stream = new MediaStream([
              videoTrack,
              ...displayStream.getAudioTracks(),
              ...(micStreamRef.current?.getAudioTracks() ?? []),
            ]);
          } catch (camErr) {
            cameraStream?.getTracks().forEach((t) => t.stop());
            console.warn('[recording] Webcam PiP unavailable, recording screen only:', camErr);
            stream = new MediaStream([
              ...displayStream.getVideoTracks(),
              ...displayStream.getAudioTracks(),
              ...(micStreamRef.current?.getAudioTracks() ?? []),
            ]);
          }
        } else {
          stream = new MediaStream([
            ...displayStream.getVideoTracks(),
            ...displayStream.getAudioTracks(),
            ...(micStreamRef.current?.getAudioTracks() ?? []),
          ]);
        }

        let recordStream = stream;
        const audioTracksForMix = stream.getAudioTracks();
        if (audioTracksForMix.length > 1) {
          try {
            const mixed = await mixAudioTracksIntoSingleTrack(audioTracksForMix);
            if (mixed) {
              audioMixCloseRef.current = mixed.close;
              recordStream = new MediaStream([...stream.getVideoTracks(), mixed.track]);
            }
          } catch (e) {
            console.warn('[recording] Failed to mix system + microphone audio:', e);
          }
        }

        streamRef.current = recordStream;

        displayStream.getVideoTracks()[0]?.addEventListener('ended', () => {
          stopRecording();
        });

        const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
          ? 'video/webm;codecs=vp9'
          : 'video/webm;codecs=vp8';
        const videoBitsPerSecond =
          options.includeCamera && !useSeparateWebcamPreviewOnly ? 3_200_000 : 2_500_000;
        const audioEstimateBps =
          (options.includeMic ? 96_000 : 0) + (options.includeSystemAudio ? 96_000 : 0);
        encodingEstimateBpsRef.current = videoBitsPerSecond + audioEstimateBps;

        const recorder = new MediaRecorder(recordStream, {
          mimeType,
          videoBitsPerSecond,
        });
        recorderRef.current = recorder;

        const chunks: Blob[] = [];
        bytesRef.current = 0;
        accumulatedMsRef.current = 0;
        tickRef.current = Date.now();
        setLiveStats({ elapsedMs: 0, bytes: 0 });
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) {
            chunks.push(e.data);
            bytesRef.current += e.data.size;
          }
        };

        const displayStreamFinal = displayStream;
        recorder.onstop = async () => {
          clearRequestDataInterval();
          console.log('[recording] onstop fired, blob chunks:', chunks.length);
          audioMixCloseRef.current?.();
          audioMixCloseRef.current = null;
          compositeRef.current?.stop();
          compositeRef.current = null;
          displayStreamFinal.getTracks().forEach((t) => t.stop());
          recordStream.getTracks().forEach((t) => t.stop());
          micStreamRef.current?.getTracks().forEach((t) => t.stop());
          micStreamRef.current = null;
          recorderRef.current = null;
          streamRef.current = null;
          setState('stopping');
          const blob = new Blob(chunks, { type: mimeType });
          console.log('[recording] blob size:', blob.size);
          if (blob.size > MAX_FILE_SIZE) {
            setError('Recording is too large (max 2GB).');
            setState('idle');
            return;
          }
          try {
            await uploadAndOpenReport(blob, mimeType);
            console.log('[recording] uploadAndOpenReport completed');
          } catch (e) {
            console.log('[recording] uploadAndOpenReport error:', e);
            setError(e instanceof Error ? e.message : 'Upload failed');
          }
          setState('idle');
          setUploadProgress(null);
          setLiveStats({ elapsedMs: 0, bytes: 0 });
          bytesRef.current = 0;
        };

        // Shorter slice + periodic requestData() helps Chromium/Electron emit chunks before stop (otherwise widget stays at 0 B).
        recorder.start(500);
        requestDataIntervalRef.current = window.setInterval(() => {
          try {
            const r = recorderRef.current;
            if (r && r.state === 'recording') {
              r.requestData();
            }
          } catch {
            /* ignore */
          }
        }, 1500);

        setState('recording');
      } catch (err: unknown) {
        clearRequestDataInterval();
        audioMixCloseRef.current?.();
        audioMixCloseRef.current = null;
        const msg = err instanceof Error ? err.message : 'Screen capture failed.';
        setError(msg);
        setState('idle');
        setLiveStats({ elapsedMs: 0, bytes: 0 });
        bytesRef.current = 0;
        displayStream?.getTracks().forEach((t) => t.stop());
        micStreamRef.current?.getTracks().forEach((t) => t.stop());
        micStreamRef.current = null;
        compositeRef.current?.stop();
        compositeRef.current = null;
      }
    },
    [stopRecording]
  );

  const uploadAndOpenReport = async (blob: Blob, mimeType: string) => {
    const token = await getAuthToken();
    if (!token) {
      setError('Please sign in to upload recordings.');
      return;
    }

    const baseUrl = API_URL.replace(/\/$/, '');
    let signRes: Response;
    try {
      signRes = await fetch(`${baseUrl}/api/upload/sign-with-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          fileSize: blob.size,
          isImage: false,
          useS3Proxy: Boolean(window.electronAPI),
        }),
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : '';
      setError(
        msg === 'Failed to fetch'
          ? `Cannot reach server at ${baseUrl}. Is the web app running?`
          : msg || 'Network error. Please try again.'
      );
      return;
    }
    if (!signRes.ok) {
      setError('Failed to get upload permission. Please try again.');
      return;
    }
    let signData: Record<string, unknown>;
    try {
      signData = (await signRes.json()) as Record<string, unknown>;
    } catch {
      setError('Invalid server response. Please try again.');
      return;
    }

    let videoUrl: string;
    if (
      signData.provider === 's3' &&
      signData.proxy &&
      typeof signData.uploadUrl === 'string' &&
      typeof signData.proxyUploadToken === 'string' &&
      typeof signData.key === 'string'
    ) {
      videoUrl = await uploadProxy(blob, mimeType, signData.uploadUrl, signData.proxyUploadToken, signData.key);
    } else if (signData.provider === 's3' && typeof signData.putUrl === 'string' && typeof signData.key === 'string') {
      videoUrl = await uploadS3(blob, signData.putUrl, signData.key);
    } else if (typeof signData.signature === 'string') {
      videoUrl = await uploadCloudinary(blob, mimeType, signData as Parameters<typeof uploadCloudinary>[2]);
    } else {
      setError('Invalid upload response.');
      return;
    }

    const reportUrl = `${baseUrl}/report/new?videoUrl=${encodeURIComponent(videoUrl)}`;
    if (window.electronAPI) {
      await window.electronAPI.invoke('open-external', reportUrl);
    } else {
      window.open(reportUrl, '_blank');
    }
  };

  const uploadProxy = (
    blob: Blob,
    mimeType: string,
    uploadUrl: string,
    token: string,
    key: string
  ): Promise<string> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', uploadUrl);
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      xhr.setRequestHeader('Content-Type', mimeType);
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) setUploadProgress({ loaded: e.loaded, total: e.total });
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const j = JSON.parse(xhr.responseText);
            resolve(j.videoUrl || `__s3__/${key}`);
          } catch {
            resolve(`__s3__/${key}`);
          }
        } else reject(new Error(`Upload failed (${xhr.status})`));
      };
      xhr.onerror = () => reject(new Error('Upload failed'));
      xhr.send(blob);
    });
  };

  const uploadS3 = (blob: Blob, putUrl: string, key: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('PUT', putUrl);
      xhr.setRequestHeader('Content-Type', 'video/webm');
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) setUploadProgress({ loaded: e.loaded, total: e.total });
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) resolve(`__s3__/${key}`);
        else reject(new Error(`Upload failed (${xhr.status})`));
      };
      xhr.onerror = () => reject(new Error('Upload failed'));
      xhr.send(blob);
    });
  };

  const uploadCloudinary = (
    blob: Blob,
    _mimeType: string,
    params: {
      signature: string;
      timestamp: number;
      apiKey: string;
      cloudName: string;
      folder: string;
      publicId: string;
      resourceType?: string;
    }
  ): Promise<string> => {
    const form = new FormData();
    form.append('file', blob);
    form.append('signature', params.signature);
    form.append('timestamp', String(params.timestamp));
    form.append('api_key', params.apiKey);
    form.append('folder', params.folder);
    form.append('public_id', params.publicId);

    return fetch(
      `https://api.cloudinary.com/v1_1/${params.cloudName}/${params.resourceType || 'video'}/upload`,
      { method: 'POST', body: form }
    ).then(async (r) => {
      if (!r.ok) throw new Error('Cloudinary upload failed');
      const j = await r.json();
      return j.secure_url || j.url;
    });
  };

  return {
    state,
    error,
    uploadProgress,
    liveStats,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
  };
}
