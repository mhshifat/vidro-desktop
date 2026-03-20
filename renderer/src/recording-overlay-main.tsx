import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { FloatingRecordingWidget } from '@/components/FloatingRecordingWidget';
import './index.css';
import './recording-overlay.css';

type RecordingOverlayStatePayload = {
  recordingState: 'recording' | 'paused';
  liveStats: { elapsedMs: number; bytes: number };
  webcamEnabled: boolean;
};

function RecordingOverlayApp() {
  const [state, setState] = useState<RecordingOverlayStatePayload | null>(null);

  useEffect(() => {
    const unsub = window.electronAPI?.onRecordingOverlayState?.((payload) => {
      setState(payload);
    });
    return () => unsub?.();
  }, []);

  if (!state) {
    return null;
  }

  return (
    <div className="recording-overlay-root">
      <FloatingRecordingWidget
        detached
        recordingState={state.recordingState}
        liveStats={state.liveStats}
        webcamEnabled={state.webcamEnabled}
        onPause={() => window.electronAPI?.recordingOverlayUserAction('pause')}
        onResume={() => window.electronAPI?.recordingOverlayUserAction('resume')}
        onStop={() => window.electronAPI?.recordingOverlayUserAction('stop')}
      />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<RecordingOverlayApp />);
