// Ikon/gorsel dosyalari varsa kullanilir; yoksa (veya bozuksa) varsayilanlarla derlenir.
const fs = require('fs');
const path = require('path');
const ok = (f) => {
  try { return fs.statSync(path.join(__dirname, 'build', f)).size > 2000; } catch (e) { return false; }
};
const ico = ok('icon.ico');
const side = ok('installerSidebar.bmp');

module.exports = {
  appId: 'com.wildmc.store.desktop',
  productName: 'Wild MC Store',
  copyright: 'S-Entertainment',
  directories: { output: 'dist', buildResources: 'build' },
  files: ['main.js', 'preload.js', 'app/**/*'],
  win: Object.assign({ target: [{ target: 'nsis', arch: ['x64'] }] }, ico ? { icon: 'build/icon.ico' } : {}),
  nsis: Object.assign({
    oneClick: false,
    perMachine: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: 'always',
    createStartMenuShortcut: true,
    shortcutName: 'Wild MC Store',
    runAfterFinish: true,
    language: '1055',
    deleteAppDataOnUninstall: true,
    artifactName: 'WildMC-Store-Kurulum-${version}.exe'
  },
  ico ? { installerIcon: 'build/icon.ico', uninstallerIcon: 'build/icon.ico' } : {},
  side ? { installerSidebar: 'build/installerSidebar.bmp', uninstallerSidebar: 'build/installerSidebar.bmp' } : {})
};
