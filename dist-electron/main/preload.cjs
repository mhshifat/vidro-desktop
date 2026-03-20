'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  invoke: (channel, ...args) => ipcRenderer.invoke(channel, ...args),
  on: (channel, callback) => {
    const subscription = (_, ...args) => {
      console.log('[preload] IPC received:', channel);
      callback(...args);
    };
    ipcRenderer.on(channel, subscription);
    return () => ipcRenderer.removeListener(channel, subscription);
  },
  recordingOverlayOpen: (opts) => {
    const o = opts ?? {};
    console.log('[vidro:preload] send recording-overlay:open', JSON.stringify(o));
    ipcRenderer.send('recording-overlay:open', o);
  },
  recordingOverlayClose: () => {
    console.log('[vidro:preload] send recording-overlay:close');
    ipcRenderer.send('recording-overlay:close');
  },
  recordingOverlayUpdate: (() => {
    let lastLog = 0;
    return (payload) => {
      const now = Date.now();
      if (now - lastLog > 2000) {
        lastLog = now;
        console.log(
          '[vidro:preload] send recording-overlay:update (throttled 2s)',
          JSON.stringify({
            webcamEnabled: payload?.webcamEnabled,
            recordingState: payload?.recordingState,
            elapsedMs: payload?.liveStats?.elapsedMs,
          })
        );
      }
      ipcRenderer.send('recording-overlay:update', payload);
    };
  })(),
  recordingOverlayUserAction: (action) => ipcRenderer.send('recording-overlay:user-action', action),
  onRecordingOverlayState: (callback) => {
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('recording-overlay:state', handler);
    return () => ipcRenderer.removeListener('recording-overlay:state', handler);
  },
  webcamPreviewOpen: () => ipcRenderer.send('webcam-preview:open'),
  webcamPreviewClose: () => ipcRenderer.send('webcam-preview:close'),
  minimizeFloatingWindow: () => ipcRenderer.send('floating-window:minimize'),
  /** Region picker overlay — invoke so the renderer can detect rejections / main-process guard failures */
  regionPickerSubmit: (payload) => ipcRenderer.invoke('region-picker-submit', payload),
});
