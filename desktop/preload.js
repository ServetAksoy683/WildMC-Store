const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('wmcDesktop', {
  update: async (url, onProgress) => {
    const listener = (e, p) => onProgress(p);
    ipcRenderer.on('update-progress', listener);
    try { await ipcRenderer.invoke('update', url); }
    finally { ipcRenderer.removeListener('update-progress', listener); }
  }
});
