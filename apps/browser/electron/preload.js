const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // ---- CDP ----
  getCdpPort: () => ipcRenderer.invoke('get-cdp-port'),
  getUserAgent: () => ipcRenderer.invoke('get-user-agent'),
  getBrowserName: () => ipcRenderer.invoke('get-browser-name'),
  getBrowserVersion: () => ipcRenderer.invoke('get-browser-version'),

  // ---- Commands from main process ----
  onCommand: (callback) => {
    ipcRenderer.on('cmd', (_event, cmd, ...args) => callback(cmd, ...args));
  },

  // ---- Bookmarks ----
  getBookmarks: () => ipcRenderer.invoke('get-bookmarks'),
  addBookmark: (bm) => ipcRenderer.invoke('add-bookmark', bm),
  updateBookmark: (id, updates) => ipcRenderer.invoke('update-bookmark', id, updates),
  deleteBookmark: (id) => ipcRenderer.invoke('delete-bookmark', id),
  importBookmarks: () => ipcRenderer.invoke('import-bookmarks'),
  exportBookmarks: () => ipcRenderer.invoke('export-bookmarks'),

  // ---- History ----
  getHistory: () => ipcRenderer.invoke('get-history'),
  addHistory: (url, title) => ipcRenderer.invoke('add-history', url, title),
  clearHistory: () => ipcRenderer.invoke('clear-history'),

  // ---- Settings ----
  getSettings: () => ipcRenderer.invoke('get-settings'),
  setSettings: (settings) => ipcRenderer.invoke('set-settings', settings),
  selectDownloadLocation: () => ipcRenderer.invoke('select-download-location'),

  // ---- Downloads (main → renderer events) ----
  onDownloadProgress: (callback) => {
    ipcRenderer.on('download-progress', (_e, data) => callback(data));
  },
  onDownloadDone: (callback) => {
    ipcRenderer.on('download-done', (_e, data) => callback(data));
  },
  onDownloadError: (callback) => {
    ipcRenderer.on('download-error', (_e, data) => callback(data));
  },
});