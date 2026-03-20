export type RecordingOverlayStatePayload = {
  recordingState: 'recording' | 'paused';
  liveStats: { elapsedMs: number; bytes: number };
  webcamEnabled: boolean;
};

declare global {
  interface Window {
    electronAPI?: {
      invoke: (channel: string, ...args: unknown[]) => Promise<unknown>;
      on: (channel: string, callback: (...args: unknown[]) => void) => () => void;
      recordingOverlayOpen: (opts?: { webcamEnabled?: boolean }) => void;
      recordingOverlayClose: () => void;
      recordingOverlayUpdate: (payload: RecordingOverlayStatePayload) => void;
      recordingOverlayUserAction: (action: 'pause' | 'resume' | 'stop') => void;
      onRecordingOverlayState: (callback: (payload: RecordingOverlayStatePayload) => void) => () => void;
      webcamPreviewOpen: () => void;
      webcamPreviewClose: () => void;
      /** Minimize the current frameless window (recording bar or webcam preview only). */
      minimizeFloatingWindow: () => void;
      /** Region picker overlay — completes pick in main (invoke). */
      regionPickerSubmit: (
        payload: { x: number; y: number; width: number; height: number } | null
      ) => Promise<unknown>;
    };
  }
}

export {};
