const fs = require('node:fs');
const path = require('node:path');

function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return {};
  const vars = {};
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq < 0) continue;
    vars[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
  }
  return vars;
}

const env = loadEnv();
const appName = process.env.VITE_APP_NAME || env.VITE_APP_NAME || 'Vidro';
const appId = `dev.${appName.toLowerCase()}.desktop`;

module.exports = {
  appId,
  productName: appName,
  icon: 'resources/icon.png',
  directories: { output: 'release' },
  files: ['dist/**/*', 'dist-electron/**/*', 'resources/icon.png'],
  win: { target: 'nsis', sign: null },
  mac: {
    target: 'dmg',
    category: 'public.app-category.utilities',
    hardenedRuntime: true,
    gatekeeperAssess: false,
    entitlements: 'build/entitlements.mac.plist',
    entitlementsInherit: 'build/entitlements.mac.plist',
  },
  linux: {
    target: ['AppImage', 'deb'],
    category: 'Utility',
    icon: 'resources/icon.png',
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
    installerIcon: 'resources/icon.ico',
    uninstallerIcon: 'resources/icon.ico',
  },
  publish: { provider: 'github', releaseType: 'release' },
};
