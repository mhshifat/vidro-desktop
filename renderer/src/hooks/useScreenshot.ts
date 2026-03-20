import { useState, useCallback, useRef } from 'react';
import { API_URL } from '@/lib/app-config';
import { getAuthToken } from '@/lib/auth-token';
import {
  captureDesktopRegionToPngBlob,
  type DesktopSourceMeta,
} from '@/lib/desktop-region-capture';
import { waitForCapturedVideoFrames } from '@/lib/wait-captured-video-frames';

export type ScreenshotCaptureMode = 'full' | 'region';

async function grabFullFrameFromStream(
  stream: MediaStream,
  options?: { advanceFrames?: number }
): Promise<Blob> {
  const video = document.createElement('video');
  video.srcObject = stream;
  video.muted = true;
  await video.play();
  await new Promise<void>((resolve) => {
    if (video.videoWidth > 0 && video.videoHeight > 0) resolve();
    else video.onloadedmetadata = () => resolve();
  });
  const advance = options?.advanceFrames ?? 0;
  if (advance > 0) {
    await waitForCapturedVideoFrames(video, advance);
  }
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context failed');
  ctx.drawImage(video, 0, 0);
  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png');
  });
}

export function useScreenshot() {
  const [capturing, setCapturing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** When set, App shows region overlay; user crops then we upload */
  const [regionPickStream, setRegionPickStream] = useState<MediaStream | null>(null);
  const regionStreamRef = useRef<MediaStream | null>(null);

  const uploadBlob = useCallback(async (blob: Blob) => {
    const token = await getAuthToken();
    if (!token) {
      setError('Please sign in to upload screenshots.');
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
          isImage: true,
          /** S3 presigned PUT from Electron (e.g. localhost:5173) hits CORS; proxy POST goes to same origin as API_URL. */
          useS3Proxy: Boolean(window.electronAPI),
        }),
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : '';
      setError(
        msg === 'Failed to fetch'
          ? `Cannot reach server at ${baseUrl}. Is the web app running?`
          : msg || 'Network error.'
      );
      return;
    }
    if (!signRes.ok) {
      setError('Failed to get upload permission.');
      return;
    }
    let signData: Record<string, unknown>;
    try {
      signData = (await signRes.json()) as Record<string, unknown>;
    } catch {
      setError('Invalid server response. Please try again.');
      return;
    }

    let imageUrl: string;
    if (
      signData.provider === 's3' &&
      signData.proxy &&
      typeof signData.uploadUrl === 'string' &&
      typeof signData.proxyUploadToken === 'string' &&
      typeof signData.key === 'string'
    ) {
      imageUrl = await uploadProxy(blob, signData.uploadUrl, signData.proxyUploadToken, signData.key);
    } else if (signData.provider === 's3' && typeof signData.putUrl === 'string' && typeof signData.key === 'string') {
      imageUrl = await uploadS3(blob, signData.putUrl, signData.key);
    } else if (typeof signData.signature === 'string') {
      imageUrl = await uploadCloudinary(blob, signData as Parameters<typeof uploadCloudinary>[1]);
    } else {
      setError('Invalid upload response.');
      return;
    }

    const reportUrl = `${baseUrl}/report/new?type=screenshot&imageUrl=${encodeURIComponent(imageUrl)}`;
    if (window.electronAPI) {
      await window.electronAPI.invoke('open-external', reportUrl);
    } else {
      window.open(reportUrl, '_blank');
    }
  }, []);

  const captureScreenshot = useCallback(
    async (mode: ScreenshotCaptureMode) => {
      setError(null);
      setCapturing(true);
      let waitingForRegionUi = false;
      /** Electron full-surface: hide main until after one video frame is read (not right after the picker closes). */
      let tuckedMainForFullSurface = false;
      try {
        /** Desktop app: draw region on the real desktop (fullscreen overlay), then capture without in-app preview. */
        if (mode === 'region' && typeof window.electronAPI?.invoke === 'function') {
          const restoreMain = () =>
            window.electronAPI!.invoke('vidro:restore-main-after-region-picker').catch(() => {});

          let picked:
            | { cancelled: true }
            | { cancelled: false; x: number; y: number; width: number; height: number }
            | null
            | undefined;
          try {
            picked = (await window.electronAPI.invoke('region-picker-open')) as typeof picked;
          } catch {
            await restoreMain();
            throw new Error('Region picker failed to open.');
          }

          if (!picked || picked.cancelled) {
            await restoreMain();
            return;
          }

          const rect = {
            x: picked.x,
            y: picked.y,
            width: picked.width,
            height: picked.height,
          };

          /**
           * Main window stays hidden until after desktop capture. Restoring immediately when the
           * overlay closed was putting Vidro back on screen before `getUserMedia`, so it appeared in the PNG.
           */
          try {
            const meta = (await window.electronAPI.invoke('desktop:get-source-for-rect', rect)) as
              | DesktopSourceMeta
              | null
              | undefined;
            if (!meta?.sourceId) {
              setError('Could not match a screen for that region. Try full screen or move the selection.');
              return;
            }
            const blob = await captureDesktopRegionToPngBlob(meta, rect);
            await uploadBlob(blob);
          } finally {
            await restoreMain();
          }
          return;
        }

        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: false,
        });

        if (mode === 'region') {
          regionStreamRef.current = stream;
          setRegionPickStream(stream);
          waitingForRegionUi = true;
          return;
        }

        /**
         * Do not hide before `getDisplayMedia`: Electron’s display picker is rendered in this window;
         * hiding first makes the picker invisible and the flow appears stuck.
         * Hide after the user picks a source, then wait briefly so the next video frame excludes Vidro.
         */
        if (typeof window.electronAPI?.invoke === 'function') {
          try {
            await window.electronAPI.invoke('vidro:request-hide-main-for-screenshot');
            tuckedMainForFullSurface = true;
          } catch {
            /* ignore */
          }
          /** DWM/compositor + capture pipeline need time after hide before pixels update. */
          await new Promise((r) => setTimeout(r, 350));
        }

        try {
          const blob = await grabFullFrameFromStream(stream, {
            /** Skip buffered frames that may still show Vidro before the stream catches up. */
            advanceFrames: typeof window.electronAPI?.invoke === 'function' ? 12 : 0,
          });
          stream.getTracks().forEach((t) => t.stop());
          await uploadBlob(blob);
        } catch (e) {
          stream.getTracks().forEach((t) => t.stop());
          throw e;
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Screenshot failed');
      } finally {
        if (tuckedMainForFullSurface && typeof window.electronAPI?.invoke === 'function') {
          try {
            await window.electronAPI.invoke('vidro:restore-main-after-region-picker');
          } catch {
            /* ignore */
          }
        }
        if (!waitingForRegionUi) setCapturing(false);
      }
    },
    [uploadBlob]
  );

  const completeRegionScreenshot = useCallback(
    async (blob: Blob) => {
      const s = regionStreamRef.current;
      regionStreamRef.current = null;
      setRegionPickStream(null);
      s?.getTracks().forEach((t) => t.stop());
      setCapturing(true);
      setError(null);
      try {
        await uploadBlob(blob);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Upload failed');
      } finally {
        setCapturing(false);
      }
    },
    [uploadBlob]
  );

  const cancelRegionScreenshot = useCallback(() => {
    const s = regionStreamRef.current;
    regionStreamRef.current = null;
    setRegionPickStream(null);
    s?.getTracks().forEach((t) => t.stop());
    setCapturing(false);
  }, []);

  return {
    capturing,
    error,
    captureScreenshot,
    regionPickStream,
    completeRegionScreenshot,
    cancelRegionScreenshot,
  };
}

function uploadProxy(blob: Blob, uploadUrl: string, token: string, key: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', uploadUrl);
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.setRequestHeader('Content-Type', 'image/png');
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const j = JSON.parse(xhr.responseText);
          resolve(j.imageUrl || j.videoUrl || `__s3__/${key}`);
        } catch {
          resolve(`__s3__/${key}`);
        }
      } else reject(new Error(`Upload failed (${xhr.status})`));
    };
    xhr.onerror = () => reject(new Error('Upload failed'));
    xhr.send(blob);
  });
}

function uploadS3(blob: Blob, putUrl: string, key: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', putUrl);
    xhr.setRequestHeader('Content-Type', 'image/png');
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve(`__s3__/${key}`);
      else reject(new Error(`Upload failed (${xhr.status})`));
    };
    xhr.onerror = () => reject(new Error('Upload failed'));
    xhr.send(blob);
  });
}

function uploadCloudinary(
  blob: Blob,
  params: {
    signature: string;
    timestamp: number;
    apiKey: string;
    cloudName: string;
    folder: string;
    publicId: string;
  }
): Promise<string> {
  const form = new FormData();
  form.append('file', blob);
  form.append('signature', params.signature);
  form.append('timestamp', String(params.timestamp));
  form.append('api_key', params.apiKey);
  form.append('folder', params.folder);
  form.append('public_id', params.publicId);

  return fetch(`https://api.cloudinary.com/v1_1/${params.cloudName}/image/upload`, {
    method: 'POST',
    body: form,
  }).then(async (r) => {
    if (!r.ok) throw new Error('Cloudinary upload failed');
    const j = await r.json();
    return j.secure_url || j.url;
  });
}
