import { AUTH_TOKEN_URL } from '@/lib/app-config';

/** Get auth token - tries IPC first, then fetch (IPC can fail when loading from Vite dev server) */
export async function getAuthToken(): Promise<string | null> {
  if (window.electronAPI) {
    try {
      const t = await window.electronAPI.invoke('auth:get-token');
      if (typeof t === 'string' && t.length > 0) return t;
    } catch {
      // fall through to fetch
    }
  }
  try {
    const res = await fetch(AUTH_TOKEN_URL);
    if (res.ok) {
      const data = (await res.json()) as { token?: string };
      const t = data?.token;
      return typeof t === 'string' && t.length > 0 ? t : null;
    }
  } catch {
    // ignore
  }
  return null;
}
