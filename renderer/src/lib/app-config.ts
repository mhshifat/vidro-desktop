export const APP_NAME =
  (typeof import.meta !== 'undefined' && (import.meta.env?.VITE_APP_NAME as string)) ||
  (typeof process !== 'undefined' && (process.env?.VITE_APP_NAME as string)) ||
  'Vidro';

export const API_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env?.VITE_API_URL as string)) ||
  (typeof process !== 'undefined' && (process.env?.VITE_API_URL as string)) ||
  'https://vidro.dev';

/**
 * Local HTTP server in the Electron **main** process for OAuth token handoff (see `main/index.ts`).
 * Must use 127.0.0.1 (same origin rules as the web `desktop-callback` redirect).
 * Port must match `AUTH_CALLBACK_PORT` in `main/index.ts` (override both via env if you change it).
 */
const AUTH_CALLBACK_PORT = (() => {
  const raw =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_AUTH_CALLBACK_PORT) ||
    (typeof process !== 'undefined' && process.env?.VITE_AUTH_CALLBACK_PORT);
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : 38473;
})();

export const AUTH_CALLBACK_ORIGIN = `http://127.0.0.1:${AUTH_CALLBACK_PORT}`;

export const AUTH_TOKEN_URL = `${AUTH_CALLBACK_ORIGIN}/token`;
export const AUTH_SIGN_OUT_URL = `${AUTH_CALLBACK_ORIGIN}/sign-out`;
