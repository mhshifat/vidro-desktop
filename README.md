# Vidro Desktop

Desktop app for Vidro/Tapt - screen recording and screenshots. Built with Electron, React, and TypeScript.

## Development

```bash
npm install
npm run dev
```

### Debugging (webcam preview + recording overlay)

Logs use the `[vidro]` prefix.

| Where | What you’ll see |
|--------|------------------|
| **Terminal** (the process that started Electron) | Main process: `[vidro] [webcam-preview]`, `[vidro] [recording-overlay]`, load URL, `reveal`, errors |
| **DevTools** (main Vidro window) | Renderer: `[vidro:app] overlay effect …`; preload: `[vidro:preload] send recording-overlay:…` |
| **Webcam window DevTools** | Only if you set `VIDRO_DEBUG_WEBCAM=1` (see below) — then `getUserMedia` / React logs in that window |

**Unpackaged dev** (`npm run dev`): verbose main logs are **on** by default (`!app.isPackaged`).

**Packaged build**: set `VIDRO_DEBUG=1` in the environment before launching, or `VIDRO_DEBUG_WEBCAM=1` to also auto-open DevTools on the webcam preview window after load.

Windows (PowerShell) example:

```powershell
$env:VIDRO_DEBUG_WEBCAM='1'; npm run dev
```

## App icon (window + taskbar + installer)

The red “target” icon is generated from `../web/public/icon.svg` into `resources/icon.png` (512×512).

```bash
npm run generate-icons
```

Run this after changing the SVG, then rebuild. **Packaged** Windows/macOS builds use `electron-builder`’s `build.icon` (see `package.json`) so the `.exe` / `.app` shows Vidro instead of the default Electron icon.

> **Dev mode:** `npm run dev` still runs the `electron` binary, so the taskbar may show Electron until you install a packaged build. The in-window title bar icon should still use Vidro when `resources/icon.png` exists.

## Build

```bash
# Full build with electron-builder (creates installers)
npm run build

# Build without packaging (for testing)
npm run build:no-package

# Platform-specific
npm run build:win
npm run build:mac
```

## Configuration

Create `.env` in the desktop folder:

```
VITE_APP_NAME=Vidro
VITE_API_URL=https://vidro.dev
```

For local development, set `VITE_API_URL=http://localhost:3000` to point to your local web app.

## Auth

Sign in opens your browser to the web app's login page with `?redirect=/api/auth/desktop-callback`. After you log in (Google, GitHub, or email), the web app redirects to `vidro://auth?token=YOUR_TOKEN`, which launches the desktop app and stores the token. The desktop app will then show you as signed in.

## Features

- Screen/window recording
- Screenshots (visible area)
- Upload to Vidro backend (Cloudinary, S3, or proxy)
- Sign in / Sign out
- Theme matches web dashboard (primary red-orange, same logo)
