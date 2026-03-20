import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import electron from 'vite-plugin-electron';
import renderer from 'vite-plugin-electron-renderer';

const rootDir = dirname(fileURLToPath(import.meta.url));

/** Preload must be real CommonJS (require). Bundling with `"type":"module"` can emit ESM `import` in .cjs and break Electron. */
function copyPreloadCjs(): Plugin {
  return {
    name: 'copy-preload-cjs',
    closeBundle() {
      const src = resolve(rootDir, 'main/preload.cjs');
      const dest = resolve(rootDir, 'dist-electron/main/preload.cjs');
      mkdirSync(dirname(dest), { recursive: true });
      copyFileSync(src, dest);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    electron([
      {
        entry: 'main/index.ts',
        vite: {
          plugins: [copyPreloadCjs()],
          build: {
            outDir: 'dist-electron/main',
            emptyOutDir: true,
            rollupOptions: {
              external: ['electron'],
            },
          },
        },
      },
    ]),
    renderer(),
  ],
  resolve: {
    alias: {
      '@': resolve(rootDir, './renderer/src'),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        recordingOverlay: resolve(rootDir, 'recording-overlay.html'),
        webcamPreview: resolve(rootDir, 'webcam-preview.html'),
        regionPicker: resolve(rootDir, 'region-picker.html'),
      },
    },
  },
});
