import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const desktopRoot = path.join(__dirname, '../..');

export const APP_NAME: string =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_APP_NAME) ||
  process.env.VITE_APP_NAME ||
  'Vidro';

/** PNG for BrowserWindow + taskbar in dev; packaged app also ships this path inside asar */
export function getAppIconPath(): string | undefined {
  const p = path.join(desktopRoot, 'resources', 'icon.png');
  return fs.existsSync(p) ? p : undefined;
}
