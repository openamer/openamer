const {
  app, BrowserWindow, Menu, dialog, ipcMain,
  session, Notification
} = require('electron');
const path = require('path');
const fs = require('fs');

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const CDP_PORT = 9333;
const BROWSER_NAME = 'OpenAmer Browser';
const BROWSER_VERSION = '1.0';
const CHROME_VERSION = '151.0.0.0';
const CUSTOM_UA = `${BROWSER_NAME}/${BROWSER_VERSION} Chrome/${CHROME_VERSION}`;
const STEALTH_FLAG = '--openamer-stealth';

let storeData = null;
const DATA_DIR = path.join(app.getPath('userData'), 'browser-data');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');
const BOOKMARKS_FILE = path.join(DATA_DIR, 'bookmarks.json');
const HISTORY_FILE = path.join(DATA_DIR, 'history.json');
const allWindows = new Set();
let mainWindow = null;

// ---------------------------------------------------------------------------
// Simple JSON settings store (CJS-compatible, no ESM deps)
// ---------------------------------------------------------------------------
const STORE_DEFAULTS = {
  searchEngine: 'openamer',
  homepageUrl: 'http://127.0.0.1:8090/',
  downloadLocation: app.getPath('downloads'),
  blockTrackers: true,
  stealthMode: false,
  windowBounds: { width: 1400, height: 900 },
  windowMaximized: false,
};

function getStore() {
  if (storeData) return storeData;
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const raw = fs.readFileSync(SETTINGS_FILE, 'utf-8');
      storeData = { ...STORE_DEFAULTS, ...JSON.parse(raw) };
    } else {
      storeData = { ...STORE_DEFAULTS };
    }
  } catch {
    storeData = { ...STORE_DEFAULTS };
  }

  // Return a proxy-like object that auto-persists on write
  const handler = {
    get(_target, prop) {
      if (prop === 'store') return { ...storeData };
      return storeData[prop];
    },
    set(_target, prop, value) {
      storeData[prop] = value;
      fs.writeFileSync(SETTINGS_FILE, JSON.stringify(storeData, null, 2), 'utf-8');
      return true;
    },
  };

  const proxy = new Proxy(storeData, handler);

  // Also add a .set(key, value) method and .get(key) method for compatibility
  proxy.set = (key, value) => {
    const keys = key.split('.');
    let obj = storeData;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!obj[keys[i]]) obj[keys[i]] = {};
      obj = obj[keys[i]];
    }
    obj[keys[keys.length - 1]] = value;
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(storeData, null, 2), 'utf-8');
  };
  proxy.get = (key) => {
    const keys = key.split('.');
    let obj = storeData;
    for (let k of keys) {
      if (obj === undefined || obj === null) return undefined;
      obj = obj[k];
    }
    return obj;
  };

  return proxy;
}

// ---------------------------------------------------------------------------
// Ensure data directory + files
// ---------------------------------------------------------------------------
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  for (const f of [BOOKMARKS_FILE, HISTORY_FILE]) {
    if (!fs.existsSync(f)) fs.writeFileSync(f, '[]', 'utf-8');
  }
}

// ---------------------------------------------------------------------------
// Bookmark helpers
// ---------------------------------------------------------------------------
function loadBookmarks() {
  try {
    return JSON.parse(fs.readFileSync(BOOKMARKS_FILE, 'utf-8'));
  } catch { return []; }
}

function saveBookmarks(bookmarks) {
  fs.writeFileSync(BOOKMARKS_FILE, JSON.stringify(bookmarks, null, 2), 'utf-8');
}

// ---------------------------------------------------------------------------
// History helpers
// ---------------------------------------------------------------------------
const HISTORY_MAX = 10000;

function loadHistory() {
  try {
    return JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf-8'));
  } catch { return []; }
}

function addHistoryEntry(url, title) {
  if (!url || url === 'about:blank') return;
  let history = loadHistory();
  // Remove duplicate
  history = history.filter(h => h.url !== url);
  history.unshift({ url, title: title || url, visitTime: Date.now() });
  if (history.length > HISTORY_MAX) history = history.slice(0, HISTORY_MAX);
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2), 'utf-8');
}

function clearHistory() {
  fs.writeFileSync(HISTORY_FILE, '[]', 'utf-8');
}

// ---------------------------------------------------------------------------
// User-Agent override
// ---------------------------------------------------------------------------
function applyUserAgent(win) {
  win.webContents.session.webRequest.onBeforeSendHeaders((details, callback) => {
    details.requestHeaders['User-Agent'] = CUSTOM_UA;
    callback({ requestHeaders: details.requestHeaders });
  });
}

// ---------------------------------------------------------------------------
// Stealth mode — spoof WebGL, canvas, etc. (basic)
// ---------------------------------------------------------------------------
function enableStealth(ses) {
  if (!ses) ses = session.defaultSession;
  const ua = CUSTOM_UA;
  ses.setUserAgent(ua);

  // Inject preload that patches fingerprinting APIs
  const stealthCode = `
    (() => {
      if (window.__openamerStealthPatched) return;
      window.__openamerStealthPatched = true;

      // WebGL vendor/renderer spoof
      const getExt = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type, attrs) {
        const ctx = getExt.call(this, type, attrs);
        if (type === 'webgl' || type === 'webgl2') {
          const getParam = ctx.getParameter;
          ctx.getParameter = function(p) {
            if (p === 37445) return 'Intel Inc.';
            if (p === 37446) return 'Intel Iris OpenGL Engine';
            return getParam.call(this, p);
          };
        }
        return ctx;
      };

      // Navigator overrides
      Object.defineProperties(navigator, {
        webdriver: { get: () => undefined, configurable: true },
        plugins: { get: () => [1,2,3].map(() => ({})) },
        languages: { get: () => ['en-US', 'en'], configurable: true },
      });

      // Chrome runtime flag
      delete window.chrome?.runtime;
    })();
  `;

  ses.setPreloads([
    ...(ses.getPreloads ? ses.getPreloads() : []),
    `data:text/javascript,${encodeURIComponent(stealthCode)}`,
  ]);
}

// ---------------------------------------------------------------------------
// Download manager
// ---------------------------------------------------------------------------
function setupDownloads(win) {
  const ses = win.webContents.session;

  ses.on('will-download', (event, item) => {
    const dlPath = getStore().get('downloadLocation');
    const filePath = path.join(dlPath, item.getFilename());

    item.setSavePath(filePath);

    // Send progress to renderer
    item.on('updated', (_e, state) => {
      if (state === 'progressing') {
        const pct = Math.round(item.getReceivedBytes() / item.getTotalBytes() * 100);
        win.webContents.send('download-progress', {
          filename: item.getFilename(),
          percent: pct,
          received: item.getReceivedBytes(),
          total: item.getTotalBytes(),
        });
      }
    });

    item.on('done', (_e, state) => {
      if (state === 'completed') {
        win.webContents.send('download-done', {
          filename: item.getFilename(),
          path: filePath,
        });
        if (Notification.isSupported()) {
          new Notification({
            title: 'Download abgeschlossen',
            body: item.getFilename(),
          }).show();
        }
      } else if (state === 'cancelled' || state === 'interrupted') {
        win.webContents.send('download-error', {
          filename: item.getFilename(),
          error: state,
        });
      }
    });
  });
}

// ---------------------------------------------------------------------------
// Create window
// ---------------------------------------------------------------------------
function createWindow(settings = {}) {
  const s = getStore();
  const bounds = s.get('windowBounds');
  const maximized = s.get('windowMaximized');
  const stealth = s.get('stealthMode');

  const winOptions = {
    width: bounds.width,
    height: bounds.height,
    minWidth: 600,
    minHeight: 400,
    title: BROWSER_NAME,
        icon: path.join(__dirname, 'assets', 'icon.png'),
            backgroundColor: '#f5f5f5',
        show: true,
        autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webviewTag: true,
      sandbox: false,
      spellcheck: true,
    },
  };

  const win = new BrowserWindow(winOptions);
  allWindows.add(win);

  // Immer maximiert starten - volle Browser-UI sichtbar
  win.maximize();
  s.set('windowMaximized', true);

  win.loadFile(path.join(__dirname, 'renderer', 'browser.html'));

  win.once('ready-to-show', () => win.show());

  win.on('close', () => {
    if (!win.isMaximized()) {
      const [w, h] = win.getSize();
      s.set('windowBounds', { width: w, height: h });
    }
    s.set('windowMaximized', win.isMaximized());
  });

  win.on('closed', () => {
    allWindows.delete(win);
    if (mainWindow === win) mainWindow = null;
  });

  // User-Agent injection
  applyUserAgent(win);

  // Downloads
  setupDownloads(win);

  // Stealth
  if (stealth) {
    enableStealth(win.webContents.session);
  }

  // History — tracked per-tab via webview events
  win.webContents.on('did-navigate', () => {
    // History is handled in renderer via webview events
  });

  if (!mainWindow) mainWindow = win;
  return win;
}

// ---------------------------------------------------------------------------
// Application menu
// ---------------------------------------------------------------------------
function buildMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    // File
    {
      label: 'Datei',
      submenu: [
        {
          label: 'Neuer Tab',
          accelerator: 'CmdOrCtrl+T',
          click: () => {
            if (mainWindow) mainWindow.webContents.send('cmd', 'new-tab');
          },
        },
        {
          label: 'Neues Fenster',
          accelerator: 'CmdOrCtrl+N',
          click: () => createWindow(),
        },
        { type: 'separator' },
        {
          label: 'Datei öffnen…',
          accelerator: 'CmdOrCtrl+O',
          click: async () => {
            const result = await dialog.showOpenDialog(mainWindow, {
              properties: ['openFile'],
              filters: [{ name: 'Alle Dateien', extensions: ['*'] }],
            });
            if (!result.canceled && result.filePaths.length > 0) {
              const filePath = result.filePaths[0];
              mainWindow.webContents.send('cmd', 'open-file', filePath);
            }
          },
        },
        { type: 'separator' },
        {
          label: 'Seite speichern unter…',
          accelerator: 'CmdOrCtrl+S',
          click: () => {
            if (mainWindow) mainWindow.webContents.send('cmd', 'save-page');
          },
        },
        { type: 'separator' },
        {
          label: 'Lesezeichen verwalten',
          accelerator: 'CmdOrCtrl+B',
          click: () => {
            if (mainWindow) mainWindow.webContents.send('cmd', 'open-bookmarks');
          },
        },
        {
          label: 'Verlauf',
          accelerator: 'CmdOrCtrl+H',
          click: () => {
            if (mainWindow) mainWindow.webContents.send('cmd', 'open-history');
          },
        },
        {
          label: 'Einstellungen',
          accelerator: 'CmdOrCtrl+,',
          click: () => {
            if (mainWindow) mainWindow.webContents.send('cmd', 'open-settings');
          },
        },
        { type: 'separator' },
        isMac
          ? { role: 'close', label: 'Fenster schließen' }
          : { role: 'quit', label: 'Beenden' },
      ],
    },
    // Edit
    {
      label: 'Bearbeiten',
      submenu: [
        { role: 'undo', label: 'Rückgängig' },
        { role: 'redo', label: 'Wiederholen' },
        { type: 'separator' },
        { role: 'cut', label: 'Ausschneiden' },
        { role: 'copy', label: 'Kopieren' },
        { role: 'paste', label: 'Einfügen' },
        { role: 'selectAll', label: 'Alles auswählen' },
        { type: 'separator' },
        {
          label: 'Suche…',
          accelerator: 'CmdOrCtrl+F',
          click: () => {
            if (mainWindow) mainWindow.webContents.send('cmd', 'find');
          },
        },
      ],
    },
    // View
    {
      label: 'Ansicht',
      submenu: [
        {
          label: 'Navigation',
          submenu: [
            {
              label: 'Zurück',
              accelerator: 'CmdOrCtrl+[',
              click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'back'); },
            },
            {
              label: 'Vor',
              accelerator: 'CmdOrCtrl+]',
              click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'forward'); },
            },
            {
              label: 'Neu laden',
              accelerator: 'CmdOrCtrl+R',
              click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'reload'); },
            },
            {
              label: 'Hard Reload',
              accelerator: 'CmdOrCtrl+Shift+R',
              click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'hard-reload'); },
            },
          ],
        },
        { type: 'separator' },
        { role: 'zoomIn', label: 'Vergrößern' },
        { role: 'zoomOut', label: 'Verkleinern' },
        { role: 'resetZoom', label: 'Zurücksetzen' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: 'Vollbild' },
        { type: 'separator' },
        {
          label: 'Entwicklerwerkzeuge',
          accelerator: 'CmdOrCtrl+Shift+I',
          click: () => {
            if (mainWindow) mainWindow.webContents.toggleDevTools();
          },
        },
      ],
    },
    // History
    {
      label: 'Verlauf',
      submenu: [
        {
          label: 'Verlauf anzeigen',
          accelerator: 'CmdOrCtrl+Y',
          click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'open-history'); },
        },
        {
          label: 'Zuletzt geschlossen',
          accelerator: 'CmdOrCtrl+Shift+T',
          click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'reopen-closed-tab'); },
        },
        { type: 'separator' },
        {
          label: 'Verlauf löschen…',
          click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'clear-history'); },
        },
      ],
    },
    // Bookmarks
    {
      label: 'Lesezeichen',
      submenu: [
        {
          label: 'Lesezeichen hinzufügen',
          accelerator: 'CmdOrCtrl+D',
          click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'add-bookmark'); },
        },
        {
          label: 'Lesezeichen verwalten',
          accelerator: 'CmdOrCtrl+Shift+B',
          click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'open-bookmarks'); },
        },
      ],
    },
    // Tools
    {
      label: 'Extras',
      submenu: [
        {
          label: 'Einstellungen',
          accelerator: 'CmdOrCtrl+,',
          click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'open-settings'); },
        },
        { type: 'separator' },
        {
          label: 'Downloads',
          accelerator: 'CmdOrCtrl+J',
          click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'show-downloads'); },
        },
        { type: 'separator' },
        {
          label: 'Stealth-Modus',
          type: 'checkbox',
          checked: getStore().get('stealthMode'),
          click: (menuItem) => {
            getStore().set('stealthMode', menuItem.checked);
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Stealth-Modus',
              message: menuItem.checked
                ? 'Stealth-Modus aktiviert. Die Änderung wird im nächsten Fenster wirksam.'
                : 'Stealth-Modus deaktiviert.',
            });
          },
        },
      ],
    },
    // Window
    {
      label: 'Fenster',
      submenu: [
        { role: 'minimize', label: 'Minimieren' },
        { role: 'zoom', label: 'Vollbild' },
        { type: 'separator' },
        { role: 'front', label: 'Nach vorne' },
      ],
    },
    // Help
    {
      role: 'help',
      label: 'Hilfe',
      submenu: [
        {
          label: 'Über ' + BROWSER_NAME,
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Über ' + BROWSER_NAME,
              message: `${BROWSER_NAME} ${BROWSER_VERSION}\nChromium ${CHROME_VERSION}\nElectron ${process.versions.electron}\nNode.js ${process.versions.node}`,
              detail: `Ein professioneller, KI-gesteuerter Webbrowser basierend auf Electron.\n\nCDP-Port: ${CDP_PORT}\nStealth-Modus: ${getStore().get('stealthMode') ? 'Aktiv' : 'Inaktiv'}`,
              icon: path.join(__dirname, 'assets', 'icon.png'),
            });
          },
        },
        {
          label: 'Entwicklerwerkzeuge',
          accelerator: 'CmdOrCtrl+Shift+I',
          click: () => {
            if (mainWindow) mainWindow.webContents.toggleDevTools();
          },
        },
      ],
    },
  ];

  if (isMac) {
    template.unshift({
      label: BROWSER_NAME,
      submenu: [
        { role: 'about', label: 'Über ' + BROWSER_NAME },
        { type: 'separator' },
        {
          label: 'Einstellungen…',
          accelerator: 'Cmd+,',
          click: () => { if (mainWindow) mainWindow.webContents.send('cmd', 'open-settings'); },
        },
        { type: 'separator' },
        { role: 'services', label: 'Dienste' },
        { type: 'separator' },
        { role: 'hide', label: BROWSER_NAME + ' ausblenden' },
        { role: 'hideOthers', label: 'Andere ausblenden' },
        { role: 'unhide', label: 'Alle einblenden' },
        { type: 'separator' },
        { role: 'quit', label: BROWSER_NAME + ' beenden' },
      ],
    });
  }

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

// ---------------------------------------------------------------------------
// IPC handlers
// ---------------------------------------------------------------------------
function setupIPC() {
  // CDP port
  ipcMain.handle('get-cdp-port', () => CDP_PORT);

  // Bookmark CRUD
  ipcMain.handle('get-bookmarks', () => loadBookmarks());
  ipcMain.handle('add-bookmark', (_e, bm) => {
    const bms = loadBookmarks();
    if (!bms.find(b => b.url === bm.url)) {
      bms.push({ id: Date.now(), ...bm, createdAt: Date.now() });
      saveBookmarks(bms);
    }
    return bms;
  });
  ipcMain.handle('update-bookmark', (_e, id, updates) => {
    const bms = loadBookmarks();
    const idx = bms.findIndex(b => b.id === id);
    if (idx >= 0) {
      bms[idx] = { ...bms[idx], ...updates };
      saveBookmarks(bms);
    }
    return bms;
  });
  ipcMain.handle('delete-bookmark', (_e, id) => {
    const bms = loadBookmarks().filter(b => b.id !== id);
    saveBookmarks(bms);
    return bms;
  });
  ipcMain.handle('import-bookmarks', async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      properties: ['openFile'],
      filters: [{ name: 'Lesezeichen (HTML/JSON)', extensions: ['html', 'json'] }],
    });
    if (result.canceled || !result.filePaths.length) return loadBookmarks();
    const content = fs.readFileSync(result.filePaths[0], 'utf-8');
    let imported = [];
    if (result.filePaths[0].endsWith('.json')) {
      imported = JSON.parse(content);
    } else {
      // Simple HTML bookmark parser
      const urlRegex = /<a[^>]+href="([^"]+)"[^>]*>([^<]+)<\/a>/gi;
      let match;
      while ((match = urlRegex.exec(content)) !== null) {
        imported.push({ id: Date.now() + Math.random(), url: match[1], title: match[2], createdAt: Date.now() });
      }
    }
    const bms = loadBookmarks();
    for (const ib of imported) {
      if (!bms.find(b => b.url === ib.url)) {
        bms.push({ id: Date.now() + Math.random(), url: ib.url, title: ib.title || ib.url, createdAt: Date.now() });
      }
    }
    saveBookmarks(bms);
    return bms;
  });
  ipcMain.handle('export-bookmarks', async () => {
    const result = await dialog.showSaveDialog(mainWindow, {
      defaultPath: 'bookmarks.json',
      filters: [{ name: 'JSON', extensions: ['json'] }, { name: 'HTML', extensions: ['html'] }],
    });
    if (result.canceled || !result.filePath) return;
    const bms = loadBookmarks();
    if (result.filePath.endsWith('.html')) {
      const html = `<!DOCTYPE NETSCAPE-Bookmark-file-1><html><head><title>Bookmarks</title></head><body><dl>
${bms.map(b => `<dt><a href="${b.url}">${b.title}</a></dt>`).join('\n')}
</dl></body></html>`;
      fs.writeFileSync(result.filePath, html, 'utf-8');
    } else {
      fs.writeFileSync(result.filePath, JSON.stringify(bms, null, 2), 'utf-8');
    }
  });

  // History
  ipcMain.handle('get-history', () => loadHistory());
  ipcMain.handle('add-history', (_e, url, title) => {
    addHistoryEntry(url, title);
    return loadHistory();
  });
  ipcMain.handle('clear-history', () => {
    clearHistory();
    return [];
  });

  // Settings
  ipcMain.handle('get-settings', () => ({
    searchEngine: getStore().get('searchEngine'),
    homepageUrl: getStore().get('homepageUrl'),
    downloadLocation: getStore().get('downloadLocation'),
    blockTrackers: getStore().get('blockTrackers'),
    stealthMode: getStore().get('stealthMode'),
  }));
  ipcMain.handle('set-settings', (_e, settings) => {
    for (const [key, value] of Object.entries(settings)) {
      getStore().set(key, value);
    }
    // Apply tracker blocking
    if (settings.blockTrackers !== undefined) {
      applyTrackerBlocking(settings.blockTrackers);
    }
    return getStore().store;
  });
  ipcMain.handle('select-download-location', async () => {
    const result = await dialog.showOpenDialog(mainWindow, {
      properties: ['openDirectory'],
    });
    if (!result.canceled && result.filePaths.length > 0) {
      getStore().set('downloadLocation', result.filePaths[0]);
      return result.filePaths[0];
    }
    return getStore().get('downloadLocation');
  });

  // Tab commands forwarded from main menu
  ipcMain.handle('get-user-agent', () => CUSTOM_UA);
  ipcMain.handle('get-browser-name', () => BROWSER_NAME);
  ipcMain.handle('get-browser-version', () => BROWSER_VERSION);
}

// ---------------------------------------------------------------------------
// Tracker blocking (via webRequest)
// ---------------------------------------------------------------------------
const TRACKER_DOMAINS = [
  'doubleclick.net', 'googleadservices.com', 'googlesyndication.com',
  'google-analytics.com', 'googletagmanager.com', 'facebook.com/tr',
  'connect.facebook.net', 'amplitude.com', 'segment.io', 'segment.com',
  'mixpanel.com', 'hotjar.com', 'fullstory.com', 'crazyegg.com',
  'optimizely.com', 'mouseflow.com', 'luckyorange.com',
  'adzerk.net', 'exponential.com', 'turn.com', 'adsrvr.org',
  'criteo.com', 'outbrain.com', 'taboola.com', 'scorecardresearch.com',
  '.quantserve.com', '.comscore.com', '.adnxs.com', '.rubiconproject.com',
];

function applyTrackerBlocking(block) {
  if (!mainWindow) return;
  const ses = mainWindow.webContents.session;

  if (block) {
    ses.webRequest.onBeforeRequest({ urls: ['*://*/*'] }, (details, callback) => {
      const url = details.url.toLowerCase();
      const shouldBlock = TRACKER_DOMAINS.some(d => url.includes(d));
      callback({ cancel: shouldBlock });
    });
  } else {
    // Clear all webRequest listeners
    ses.webRequest.onBeforeRequest(null);
    // Re-apply UA
    applyUserAgent(mainWindow);
  }
}

// ---------------------------------------------------------------------------
// App lifecycle
// ---------------------------------------------------------------------------
app.setName(BROWSER_NAME);

// Persistent profile path — cookies bleiben erhalten
const PROFILE_DIR = path.join(app.getPath('appData'), 'openamer-browser-profile');
app.setPath('userData', PROFILE_DIR);

// Command-line switches: CDP must be set before app is ready
app.commandLine.appendSwitch('remote-debugging-port', String(CDP_PORT));
app.commandLine.appendSwitch('remote-allow-origins', '*');
// Disable GPU blacklist for smoother rendering
app.commandLine.appendSwitch('ignore-gpu-blacklist');
// Enable smooth scrolling
app.commandLine.appendSwitch('enable-smooth-scrolling');

// Check for stealth flag in command line
if (process.argv.includes(STEALTH_FLAG)) {
  // Set stealth mode on startup
  app.whenReady().then(() => {
    getStore().set('stealthMode', true);
  });
}

app.whenReady().then(() => {
  ensureDataDir();
  setupIPC();
  buildMenu();

  // Apply tracker blocking if enabled
  if (getStore().get('blockTrackers')) {
    app.once('browser-window-created', () => {
      setTimeout(() => applyTrackerBlocking(true), 500);
    });
  }

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Prevent multiple instances (single-instance lock)
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', (_e, argv) => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
    // Check for stealth flag on second instance
    if (argv.includes(STEALTH_FLAG)) {
      getStore().set('stealthMode', true);
    }
  });
}

// ---------------------------------------------------------------------------
// Export for testing
// ---------------------------------------------------------------------------
module.exports = { createWindow, loadBookmarks, saveBookmarks, addHistoryEntry, clearHistory, CDP_PORT, BROWSER_NAME, CUSTOM_UA };

const _oaHttp = require('http')
const _oaCp = require('child_process')

// --- OpenAmer Search: default engine + auto-start of the local engine --------
const OA_SEARCH_URL = 'http://127.0.0.1:8090/'

function searchEngineUp() {
  return new Promise((resolve) => {
    const req = _oaHttp.get(OA_SEARCH_URL, (res) => {
      res.resume()
      resolve(res.statusCode === 200)
    })
    req.on('error', () => resolve(false))
    req.setTimeout(1200, () => {
      req.destroy()
      resolve(false)
    })
  })
}

async function ensureSearchEngine() {
  if (await searchEngineUp()) return
  try {
    _oaCp.spawn('openamer', ['search', '--no-browser'], { shell: true, detached: true, stdio: 'ignore' }).unref()
  } catch (err) {
    // engine stays unreachable; the start page shows the browser error
  }
  for (let i = 0; i < 40 && !(await searchEngineUp()); i += 1) {
    await new Promise((r) => setTimeout(r, 250))
  }
}

app.whenReady().then(() => {
  void ensureSearchEngine()
})
