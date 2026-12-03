const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');

Menu.setApplicationMenu(null);

const stateFile = path.join(app.getPath('userData'), 'window-state.json');
function loadState() {
  try { return JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch (e) { return {}; }
}
function saveState(win) {
  try {
    if (win.isMinimized() || win.isFullScreen()) return;
    const s = win.isMaximized() ? { maximized: true } : Object.assign({ maximized: false }, win.getBounds());
    fs.writeFileSync(stateFile, JSON.stringify(s));
  } catch (e) {}
}

let win = null;

function createWindow() {
  const st = loadState();
  const opts = {
    width: st.width || 1180,
    height: st.height || 780,
    minWidth: 960,
    minHeight: 640,
    title: 'Wild MC Store',
    backgroundColor: '#14110b',
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  };
  if (typeof st.x === 'number' && typeof st.y === 'number') { opts.x = st.x; opts.y = st.y; }
  const icon = path.join(__dirname, 'app', 'icon.png');
  if (fs.existsSync(icon)) opts.icon = icon;

  win = new BrowserWindow(opts);
  if (st.maximized) win.maximize();
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'app', 'index.html'));

  // Dis baglantilar varsayilan tarayicida acilsin
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) {
      e.preventDefault();
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    }
  });

  // Kisayollar: F5 yenile, F11 tam ekran, Ctrl +/-/0 yakinlastir
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    const wc = win.webContents;
    if (input.key === 'F5' || (input.control && input.key.toLowerCase() === 'r')) {
      wc.reload(); event.preventDefault();
    } else if (input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen()); event.preventDefault();
    } else if (input.control && (input.key === '=' || input.key === '+')) {
      wc.setZoomLevel(Math.min(wc.getZoomLevel() + 0.5, 3)); event.preventDefault();
    } else if (input.control && input.key === '-') {
      wc.setZoomLevel(Math.max(wc.getZoomLevel() - 0.5, -2)); event.preventDefault();
    } else if (input.control && input.key === '0') {
      wc.setZoomLevel(0); event.preventDefault();
    }
  });

  // Windows fare/klavye geri tusu: uygulama ici geri
  const goBackInApp = () => win && win.webContents.executeJavaScript('window.handleBack&&window.handleBack()').catch(() => {});
  win.on('app-command', (e, cmd) => { if (cmd === 'browser-backward') goBackInApp(); });
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.alt && input.key === 'ArrowLeft') { goBackInApp(); event.preventDefault(); }
  });

  win.on('close', () => saveState(win));
  win.on('closed', () => { win = null; });
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
