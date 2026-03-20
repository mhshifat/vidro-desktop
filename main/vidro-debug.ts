import { app } from 'electron';

const PREFIX = '[vidro]';

/** Set VIDRO_DEBUG=1 or run unpackaged dev build for verbose webcam/overlay logs (main process terminal). */
export function vidroDebugEnabled(): boolean {
  return !app.isPackaged || process.env.VIDRO_DEBUG === '1' || process.env.VIDRO_DEBUG_WEBCAM === '1';
}

export function vidroLog(scope: string, ...args: unknown[]): void {
  if (!vidroDebugEnabled()) return;
  console.log(PREFIX, `[${scope}]`, ...args);
}

export function vidroWarn(scope: string, ...args: unknown[]): void {
  if (!vidroDebugEnabled()) return;
  console.warn(PREFIX, `[${scope}]`, ...args);
}

/** Always printed (errors / load failures) */
export function vidroError(scope: string, ...args: unknown[]): void {
  console.error(PREFIX, `[${scope}]`, ...args);
}
