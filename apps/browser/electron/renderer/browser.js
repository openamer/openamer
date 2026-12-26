/* =============================================================
   OpenAmer Browser — Renderer Process (browser.js)
   ============================================================= */

/* ---- State ---- */
const state = {
  tabs: [],          // { id, webview, tabEl, title, url, history:[] }
  activeTabId: null,
  tabCounter: 0,
  closedTabs: [],    // for reopen
  urlHistory: [],    // for autocomplete
  zoomLevels: { },   // tabId -> zoom level
  findResults: {},
  currentFind: null,
  downloads: [],
};

const DEFAULT_HOMEPAGE = 'http://127.0.0.1:8090/';
const SEARCH_ENGINES = {
  openamer: { name: 'OpenAmer', url: 'http://127.0.0.1:8090/search?q=' },
  google: { name: 'Google', url: 'https://www.google.com/search?q=' },
  duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
  bing: { name: 'Bing', url: 'https://www.bing.com/search?q=' },
};

/* ---- DOM refs ---- */
const $ = (id) => document.getElementById(id);
const tabsContainer = $('tabs-container');
const newTabBtn = $('new-tab-btn');
const urlBar = $('url-bar');
const urlSuggestions = $('url-suggestions');
const contentArea = $('content-area');
const backBtn = $('back-btn');
const forwardBtn = $('forward-btn');
const reloadBtn = $('reload-btn');
const homeBtn = $('home-btn');
const bookmarkBtn = $('bookmark-btn');
const bookmarkBar = $('bookmark-bar');
const statusText = $('status-text');
const statusTracker = $('status-tracker');
const statusZoom = $('status-zoom');
const statusCdp = $('status-cdp');
const findClose = $('find-close');
const findPrevBtn = $('find-prev');
const findNextBtn = $('find-next');
const findBar = $('find-bar');
const findInput = $('find-input');
const findCount = $('find-count');
const downloadOverlay = $('download-overlay');

/* ---- Settings cache ---- */
let settings = { searchEngine: 'openamer', homepageUrl: DEFAULT_HOMEPAGE, downloadLocation: '', blockTrackers: true, stealthMode: false };
let bookmarks = [];
let findTabId = null;

/* =============================================================
   INITIALIZATION
   ============================================================= */
async function init() {
  // Initialize internationalization first
  await init_i18n();
  
  // Load settings
  try {
    settings = await window.electronAPI.getSettings();
  } catch (e) { console.warn('Settings load failed:', e); }

  // Load bookmarks
  await loadBookmarks();

  // Load URL history from History API for autocomplete
  try {
    const hist = await window.electronAPI.getHistory();
    state.urlHistory = hist.map(h => ({ url: h.url, title: h.title }));
  } catch (e) { console.warn('History load failed:', e); }

  // CDP status
  try {
    const port = await window.electronAPI.getCdpPort();
    statusCdp.textContent = __('cdpLabel', {port: port});
  } catch (e) { statusCdp.textContent = 'CDP: --'; }

  // Apply tracker display
  updateTrackerStatus();

  // Create initial tab
  createTab(settings.homepageUrl || DEFAULT_HOMEPAGE);

  // Listen for commands from main process
  window.electronAPI.onCommand((cmd, ...args) => {
    switch (cmd) {
      case 'new-tab': createTab(); break;
      case 'open-url': createTab(String(args[0] || '')); break;
      case 'open-bookmarks': openPage('bookmarks.html'); break;
      case 'open-history': openPage('history.html'); break;
      case 'open-settings': openPage('settings.html'); break;
      case 'back': navBack(); break;
      case 'forward': navForward(); break;
      case 'reload': navReload(); break;
      case 'hard-reload': navHardReload(); break;
      case 'find': showFindBar(); break;
      case 'add-bookmark': addCurrentBookmark(); break;
      case 'save-page': saveCurrentPage(); break;
      case 'reopen-closed-tab': reopenClosedTab(); break;
      case 'clear-history': clearAllHistory(); break;
      case 'show-downloads': toggleDownloads(); break;
      case 'open-file': openFileInTab(args[0]); break;
    }
  });

  // Download events
  window.electronAPI.onDownloadProgress((data) => {
    updateDownloadProgress(data);
  });
  window.electronAPI.onDownloadDone((data) => {
    completeDownload(data);
  });
  window.electronAPI.onDownloadError((data) => {
    failDownload(data);
  });

  // Event listeners
  setupEventListeners();
}

/* ---- Event Listeners ---- */
function setupEventListeners() {
  // URL bar
  urlBar.addEventListener('keydown', onUrlKeyDown);
  urlBar.addEventListener('input', onUrlInput);
  urlBar.addEventListener('blur', () => setTimeout(hideSuggestions, 200));
  urlBar.addEventListener('focus', onUrlFocus);

  // Navigation buttons
  backBtn.addEventListener('click', navBack);
  forwardBtn.addEventListener('click', navForward);
  reloadBtn.addEventListener('click', navReload);
  homeBtn.addEventListener('click', navHome);

  // Bookmark button
  bookmarkBtn.addEventListener('click', addCurrentBookmark);

  // New tab
  newTabBtn.addEventListener('click', () => createTab());

  // Keyboard shortcuts
  document.addEventListener('keydown', handleGlobalKeys);

  // Find bar
  findInput.addEventListener('input', doFind);
  findInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.shiftKey ? findPrev() : findNext(); }
    if (e.key === 'Escape') hideFindBar();
  });
  findPrevBtn.addEventListener('click', findPrev);
  findNextBtn.addEventListener('click', findNext);
  findClose.addEventListener('click', hideFindBar);
}

function handleGlobalKeys(e) {
  // Ctrl+L: Focus URL bar
  if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
    e.preventDefault();
    urlBar.select();
    return;
  }
  // Ctrl+Tab / Ctrl+Shift+Tab: Cycle tabs
  if ((e.ctrlKey || e.metaKey) && e.key === 'Tab') {
    e.preventDefault();
    const idx = state.tabs.findIndex(t => t.id === state.activeTabId);
    const next = e.shiftKey
      ? (idx > 0 ? idx - 1 : state.tabs.length - 1)
      : (idx < state.tabs.length - 1 ? idx + 1 : 0);
    if (state.tabs[next]) switchTab(state.tabs[next].id);
    return;
  }
  // Ctrl+W / Ctrl+F4: Close tab
  if ((e.ctrlKey || e.metaKey) && (e.key === 'w' || e.key === 'F4')) {
    e.preventDefault();
    closeTab(state.activeTabId);
    return;
  }
  // Escape: focus webview
  if (e.key === 'Escape' && findBar.classList.contains('visible')) {
    hideFindBar();
    return;
  }
  // F5: Reload
  if (e.key === 'F5') {
    e.preventDefault();
    navReload();
    return;
  }
  // F6: Focus URL bar
  if (e.key === 'F6') {
    e.preventDefault();
    urlBar.select();
    return;
  }
}

/* =============================================================
   TAB MANAGEMENT
   ============================================================= */
function createTab(url) {
  const id = state.tabCounter++;
  const wrapper = document.createElement('div');
  wrapper.className = 'webview-wrapper';
  wrapper.id = 'wrapper-' + id;

  const webview = document.createElement('webview');
  webview.id = 'webview-' + id;
  webview.setAttribute('allowpopups', '');
  webview.setAttribute('allowfullscreen', '');
  webview.src = url || DEFAULT_HOMEPAGE;

  wrapper.appendChild(webview);
  contentArea.appendChild(wrapper);

  // Tab element
  const tabEl = document.createElement('div');
  tabEl.className = 'tab';
  tabEl.id = 'tab-' + id;
  tabEl.draggable = true;
  tabEl.dataset.tabId = id;

  // Favicon area (loading spinner initially)
  const favicon = document.createElement('span');
  favicon.className = 'tab-loading';
  tabEl.appendChild(favicon);

  const title = document.createElement('span');
  title.className = 'tab-title';
  title.textContent = url ? new URL(url).hostname : __('newTab');
  tabEl.appendChild(title);

  const closeBtn = document.createElement('button');
  closeBtn.className = 'tab-close';
  closeBtn.textContent = '✕';
  closeBtn.title = __('closeTab');
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeTab(id);
  });
  tabEl.appendChild(closeBtn);

  tabEl.addEventListener('click', () => switchTab(id));

  // Tab drag events
  tabEl.addEventListener('dragstart', onTabDragStart);
  tabEl.addEventListener('dragend', onTabDragEnd);
  tabEl.addEventListener('dragover', onTabDragOver);
  tabEl.addEventListener('dragleave', onTabDragLeave);
  tabEl.addEventListener('drop', onTabDrop);

  tabsContainer.appendChild(tabEl);

  // Tab state
  const tabState = {
    id,
    webview,
    tabEl,
    wrapper,
    title: url ? new URL(url).hostname : 'Neuer Tab',
    url: url || '',
    history: url ? [url] : [],
    historyIndex: url ? 0 : -1,
    isLoading: true,
    canGoBack: false,
    canGoForward: false,
    zoom: 1.0,
  };
  state.tabs.push(tabState);
  state.zoomLevels[id] = 1.0;

  // Webview event handlers
  bindWebviewEvents(tabState);

  switchTab(id);
  return id;
}

function bindWebviewEvents(tabState) {
  const { id, webview, tabEl } = tabState;

  webview.addEventListener('did-start-loading', () => {
    setLoading(id, true);
  });

  webview.addEventListener('did-stop-loading', () => {
    setLoading(id, false);
  });

  webview.addEventListener('did-navigate', (e) => {
    tabState.url = e.url;
    const idx = tabState.historyIndex;
    // Trim forward history
    if (idx < tabState.history.length - 1) {
      tabState.history = tabState.history.slice(0, idx + 1);
    }
    tabState.history.push(e.url);
    tabState.historyIndex = tabState.history.length - 1;
    tabState.canGoBack = tabState.historyIndex > 0;
    tabState.canGoForward = false;

    updateNavButtons(id);
    if (id === state.activeTabId) {
      urlBar.value = e.url;
    }
    // Track history in main process
    window.electronAPI.addHistory(e.url, tabState.title);
    // Add to URL autocomplete
    addToUrlHistory(e.url, tabState.title);
  });

  webview.addEventListener('did-navigate-in-page', (e) => {
    if (e.isMainFrame) {
      tabState.url = e.url;
      if (id === state.activeTabId) {
        urlBar.value = e.url;
      }
    }
  });

  webview.addEventListener('page-title-updated', (e) => {
    tabState.title = e.title || __('newTab');
    const titleEl = tabEl.querySelector('.tab-title');
    if (titleEl) titleEl.textContent = tabState.title;
  });

  webview.addEventListener('page-favicon-updated', (e) => {
    const favicon = tabEl.querySelector('.tab-loading, .tab-favicon');
    if (favicon && e.favicons.length > 0) {
      favicon.className = 'tab-favicon';
      favicon.style.backgroundImage = `url(${e.favicons[0]})`;
      favicon.style.backgroundSize = 'contain';
    }
  });

  webview.addEventListener('update-target-url', (e) => {
    if (e.url) {
      statusText.textContent = e.url;
    } else {
      statusText.textContent = __('ready');
    }
  });

  webview.addEventListener('enter-html-full-screen', () => {
    tabState.wrapper.style.position = 'fixed';
    tabState.wrapper.style.top = '0';
    tabState.wrapper.style.left = '0';
    tabState.wrapper.style.width = '100vw';
    tabState.wrapper.style.height = '100vh';
    tabState.wrapper.style.zIndex = '10000';
    tabState.wrapper.style.background = '#000';
    tabState.wrapper.querySelector('webview').style.width = '100%';
    tabState.wrapper.querySelector('webview').style.height = '100%';
  });

  webview.addEventListener('leave-html-full-screen', () => {
    tabState.wrapper.style.position = '';
    tabState.wrapper.style.top = '';
    tabState.wrapper.style.left = '';
    tabState.wrapper.style.width = '';
    tabState.wrapper.style.height = '';
    tabState.wrapper.style.zIndex = '';
    tabState.wrapper.style.background = '';
    tabState.wrapper.querySelector('webview').style.width = '';
    tabState.wrapper.querySelector('webview').style.height = '';
  });

  webview.addEventListener('console-message', (e) => {
    // Silently consume webview console
  });

  webview.addEventListener('new-window', (e) => {
    const newUrl = e.url;
    if (e.disposition === 'new-window' || e.disposition === 'foreground-tab') {
      createTab(newUrl);
    } else if (e.disposition === 'background-tab') {
      createTab(newUrl);
      // Switch back to current tab
      switchTab(state.activeTabId);
    } else {
      createTab(newUrl);
    }
  });

  // Context menu on webview (basic)
  webview.addEventListener('context-menu', (e) => {
    e.params ? null : null; // Placeholder for context menu
  });
}

function setLoading(tabId, loading) {
  const tab = state.tabs.find(t => t.id === tabId);
  if (!tab) return;
  tab.isLoading = loading;
  const favicon = tab.tabEl.querySelector('.tab-loading, .tab-favicon');
  if (favicon) {
    if (loading) {
      favicon.className = 'tab-loading';
      favicon.style.backgroundImage = '';
    }
  }
  if (tabId === state.activeTabId) {
    reloadBtn.textContent = loading ? '✕' : '↻';
    reloadBtn.title = loading ? __('stop') : __('reload');
  }
}

function switchTab(tabId) {
  state.tabs.forEach(t => {
    const active = t.id === tabId;
    t.wrapper.classList.toggle('active', active);
    t.tabEl.classList.toggle('active', active);
  });
  state.activeTabId = tabId;
  const tab = state.tabs.find(t => t.id === tabId);
  if (tab) {
    urlBar.value = tab.url || '';
    updateNavButtons(tabId);
    statusZoom.textContent = Math.round(tab.zoom * 100) + '%';
  }
  // Scroll tab into view
  const tabEl = document.getElementById('tab-' + tabId);
  if (tabEl) {
    tabEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

function closeTab(tabId) {
  const tab = state.tabs.find(t => t.id === tabId);
  if (!tab) return;
  // Save to closed tabs for reopening
  state.closedTabs.unshift({ url: tab.url, title: tab.title });
  if (state.closedTabs.length > 10) state.closedTabs.pop();

  // Remove DOM
  tab.wrapper.remove();
  tab.tabEl.remove();
  state.tabs = state.tabs.filter(t => t.id !== tabId);
  delete state.zoomLevels[tabId];

  // If no tabs left, create a new one
  if (state.tabs.length === 0) {
    createTab(settings.homepageUrl || DEFAULT_HOMEPAGE);
    return;
  }

  // Switch to neighbor
  if (tabId === state.activeTabId) {
    const idx = state.tabs.findIndex(t => t.id > tabId);
    const nextTab = idx >= 0 ? state.tabs[idx] : state.tabs[state.tabs.length - 1];
    if (nextTab) switchTab(nextTab.id);
  }
}

function reopenClosedTab() {
  const closed = state.closedTabs.shift();
  if (closed) createTab(closed.url);
}

/* ---- Tab Drag & Drop ---- */
let dragSourceId = null;

function onTabDragStart(e) {
  dragSourceId = parseInt(e.target.closest('.tab').dataset.tabId);
  e.dataTransfer.effectAllowed = 'move';
  e.target.closest('.tab').classList.add('dragging');
}

function onTabDragEnd(e) {
  e.target.closest('.tab').classList.remove('dragging');
  document.querySelectorAll('.tab.drag-over').forEach(el => el.classList.remove('drag-over'));
  dragSourceId = null;
}

function onTabDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  const tabEl = e.target.closest('.tab');
  if (tabEl) tabEl.classList.add('drag-over');
}

function onTabDragLeave(e) {
  const tabEl = e.target.closest('.tab');
  if (tabEl) tabEl.classList.remove('drag-over');
}

function onTabDrop(e) {
  e.preventDefault();
  const targetId = parseInt(e.target.closest('.tab').dataset.tabId);
  if (dragSourceId === null || dragSourceId === targetId) return;
  const srcIdx = state.tabs.findIndex(t => t.id === dragSourceId);
  const dstIdx = state.tabs.findIndex(t => t.id === targetId);
  if (srcIdx < 0 || dstIdx < 0) return;

  // Reorder tabs array
  const [movedTab] = state.tabs.splice(srcIdx, 1);
  state.tabs.splice(dstIdx, 0, movedTab);

  // Reorder DOM elements
  const srcTabEl = document.getElementById('tab-' + dragSourceId);
  const dstTabEl = document.getElementById('tab-' + targetId);
  tabsContainer.insertBefore(srcTabEl, srcIdx < dstIdx ? dstTabEl.nextSibling : dstTabEl);

  document.querySelectorAll('.tab.drag-over').forEach(el => el.classList.remove('drag-over'));
}

/* =============================================================
   NAVIGATION
   ============================================================= */
function getActiveWebview() {
  const tab = state.tabs.find(t => t.id === state.activeTabId);
  return tab ? tab.webview : null;
}

function getActiveTab() {
  return state.tabs.find(t => t.id === state.activeTabId);
}

function updateNavButtons(tabId) {
  const tab = state.tabs.find(t => t.id === tabId);
  if (!tab) return;
  backBtn.disabled = !tab.canGoBack;
  forwardBtn.disabled = !tab.canGoForward;
}

function navBack() {
  const tab = getActiveTab();
  if (!tab || !tab.canGoBack) return;
  tab.historyIndex--;
  tab.webview.goBack();
  tab.canGoBack = tab.historyIndex > 0;
  tab.canGoForward = true;
  updateNavButtons(tab.id);
}

function navForward() {
  const tab = getActiveTab();
  if (!tab || !tab.canGoForward) return;
  tab.historyIndex++;
  tab.webview.goForward();
  tab.canGoBack = true;
  tab.canGoForward = tab.historyIndex < tab.history.length - 1;
  updateNavButtons(tab.id);
}

function navReload() {
  const wv = getActiveWebview();
  if (!wv) return;
  const tab = getActiveTab();
  if (tab && tab.isLoading) {
    wv.stop();
  } else {
    wv.reload();
  }
}

function navHardReload() {
  const wv = getActiveWebview();
  if (wv) wv.reloadIgnoringCache();
}

function navHome() {
  const wv = getActiveWebview();
  if (wv) wv.loadURL(settings.homepageUrl || DEFAULT_HOMEPAGE);
}

/* ---- URL bar ---- */
function onUrlKeyDown(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    navigateTo(urlBar.value.trim());
    urlBar.blur();
    hideSuggestions();
  }
}

function navigateTo(input) {
  if (!input) return;
  let url = input;

  // Check if it's a search
  if (!input.includes('.') && !input.startsWith('http') && !input.startsWith('file://') && !input.startsWith('about:')) {
    const engine = SEARCH_ENGINES[settings.searchEngine] || SEARCH_ENGINES.duckduckgo;
    url = engine.url + encodeURIComponent(input);
  } else if (!input.startsWith('http') && !input.startsWith('file://') && !input.startsWith('about:')) {
    url = 'https://' + input;
  }

  const wv = getActiveWebview();
  if (wv) {
    wv.loadURL(url);
  } else {
    createTab(url);
  }
}

function onUrlInput(e) {
  const value = e.target.value.trim();
  if (value.length < 1) { hideSuggestions(); return; }
  const suggestions = getSuggestions(value);
  renderSuggestions(suggestions, value);
}

function onUrlFocus() {
  urlBar.select();
  const value = urlBar.value.trim();
  if (value.length >= 1) {
    const suggestions = getSuggestions(value);
    renderSuggestions(suggestions, value);
  }
}

function getSuggestions(query) {
  const q = query.toLowerCase();
  const results = [];

  // History matches
  for (const h of state.urlHistory) {
    if (h.url.toLowerCase().includes(q) || (h.title && h.title.toLowerCase().includes(q))) {
      results.push({ type: 'history', url: h.url, title: h.title || h.url });
      if (results.length >= 8) break;
    }
  }

  // Bookmark matches
  for (const bm of bookmarks) {
    if (results.length >= 10) break;
    if (bm.url.toLowerCase().includes(q) || bm.title.toLowerCase().includes(q)) {
      if (!results.find(r => r.url === bm.url)) {
        results.push({ type: 'bookmark', url: bm.url, title: bm.title });
      }
    }
  }

  // Search suggestion
  const engine = SEARCH_ENGINES[settings.searchEngine] || SEARCH_ENGINES.duckduckgo;
  results.push({ type: 'search', url: engine.url + encodeURIComponent(query), title: '„' + query + '“ suchen' });

  return results.slice(0, 12);
}

function renderSuggestions(suggestions, query) {
  urlSuggestions.innerHTML = '';
  if (suggestions.length === 0) { hideSuggestions(); return; }

  suggestions.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'suggestion-item';
    const icon = document.createElement('span');
    icon.className = 'sug-icon';
    icon.textContent = s.type === 'search' ? '🔍' : s.type === 'bookmark' ? '⭐' : '📄';
    const title = document.createElement('span');
    title.className = 'sug-title';
    title.textContent = s.title || s.url;
    const urlEl = document.createElement('span');
    urlEl.className = 'sug-url';
    urlEl.textContent = s.url;

    el.appendChild(icon);
    el.appendChild(title);
    el.appendChild(urlEl);

    el.addEventListener('click', () => {
      navigateTo(s.url);
      hideSuggestions();
    });

    // Highlight matching text
    if (query && s.title) {
      const idx = s.title.toLowerCase().indexOf(query.toLowerCase());
      if (idx >= 0) {
        title.innerHTML = s.title.slice(0, idx) + '<strong>' + s.title.slice(idx, idx + query.length) + '</strong>' + s.title.slice(idx + query.length);
      }
    }

    urlSuggestions.appendChild(el);
  });

  urlSuggestions.classList.add('visible');
}

function hideSuggestions() {
  urlSuggestions.classList.remove('visible');
}

function addToUrlHistory(url, title) {
  state.urlHistory = state.urlHistory.filter(h => h.url !== url);
  state.urlHistory.unshift({ url, title: title || url });
  if (state.urlHistory.length > 200) state.urlHistory.pop();
}

/* ---- Open local page (settings/history/bookmarks) ---- */
function openPage(page) {
  const url = 'file://' + window.location.href.replace('browser.html', page);
  createTab(url);
}

/* =============================================================
   BOOKMARKS
   ============================================================= */
async function loadBookmarks() {
  try {
    bookmarks = await window.electronAPI.getBookmarks();
  } catch (e) { bookmarks = []; }
  renderBookmarkBar();
}

function renderBookmarkBar() {
  bookmarkBar.innerHTML = '';
  const maxVisible = Math.floor((bookmarkBar.offsetWidth || 800) / 120);
  const visible = bookmarks.slice(0, Math.max(maxVisible, 5));
  const hidden = bookmarks.slice(visible.length);

  visible.forEach(bm => {
    const item = document.createElement('div');
    item.className = 'bookmark-bar-item';
    const icon = document.createElement('span');
    icon.className = 'bm-icon';
    icon.textContent = '⭐';
    const label = document.createElement('span');
    label.textContent = bm.title || bm.url;
    item.appendChild(icon);
    item.appendChild(label);
    item.title = bm.url;
    item.addEventListener('click', () => {
      const wv = getActiveWebview();
      if (wv) wv.loadURL(bm.url);
    });
    bookmarkBar.appendChild(item);
  });

  if (hidden.length > 0) {
    const more = document.createElement('button');
    more.id = 'bookmark-bar-more';
    more.textContent = '»»';
    more.title = 'Weitere Lesezeichen (' + hidden.length + ')';
    more.addEventListener('click', () => openPage('bookmarks.html'));
    bookmarkBar.appendChild(more);
  }
}

async function addCurrentBookmark() {
  const tab = getActiveTab();
  if (!tab || !tab.url || tab.url.startsWith('file://')) return;
  if (bookmarks.find(b => b.url === tab.url)) {
    statusText.textContent = __('addBookmark') + ': ' + tab.title;
    return;
  }
  try {
    const bm = { url: tab.url, title: tab.title || tab.url };
    bookmarks = await window.electronAPI.addBookmark(bm);
    renderBookmarkBar();
    bookmarkBtn.querySelector('svg path').setAttribute('fill', '#ffa502');
    bookmarkBtn.style.color = '#ffd700';
    statusText.textContent = __('addBookmark') + ' ✓ ' + tab.title;
    setTimeout(() => { if (bookmarkBtn.querySelector('svg path')) bookmarkBtn.querySelector('svg path').setAttribute('fill', ''); }, 2000);
  } catch (e) {
    statusText.textContent = __('addBookmark') + ' ✗';
  }
}

/* =============================================================
   FIND IN PAGE
   ============================================================= */
function showFindBar() {
  findBar.classList.add('visible');
  findInput.value = '';
  findCount.textContent = '';
  setTimeout(() => findInput.focus(), 100);
  findTabId = state.activeTabId;
}

function hideFindBar() {
  findBar.classList.remove('visible');
  const wv = getActiveWebview();
  if (wv) wv.stopFindInPage('clearSelection');
}

function doFind() {
  const wv = getActiveWebview();
  if (!wv || !findInput.value) {
    findCount.textContent = '';
    return;
  }
  wv.findInPage(findInput.value);
  wv.addEventListener('found-in-page', function handler(e) {
    if (e.result) {
      findCount.textContent = e.result.activeMatchOrdinal + ' / ' + e.result.matches;
    }
    wv.removeEventListener('found-in-page', handler);
  });
}

function findNext() {
  const wv = getActiveWebview();
  if (wv && findInput.value) {
    wv.findInPage(findInput.value, { forward: true });
  }
}

function findPrev() {
  const wv = getActiveWebview();
  if (wv && findInput.value) {
    wv.findInPage(findInput.value, { forward: false });
  }
}

/* =============================================================
   DOWNLOADS
   ============================================================= */
function toggleDownloads() {
  downloadOverlay.classList.toggle('visible');
}

function updateDownloadProgress(data) {
  let item = state.downloads.find(d => d.filename === data.filename);
  if (!item) {
    item = { filename: data.filename, percent: 0, status: 'Lädt…' };
    state.downloads.unshift(item);
    if (state.downloads.length > 20) state.downloads.pop();
  }
  item.percent = data.percent;
  item.status = Math.round(data.percent) + '%';
  renderDownloads();
  if (!downloadOverlay.classList.contains('visible')) {
    statusText.textContent = __('statusLoading', {name: data.filename, pct: Math.round(data.percent)});
  }
}

function completeDownload(data) {
  const item = state.downloads.find(d => d.filename === data.filename);
  if (item) { item.percent = 100; item.status = __('dlComplete'); }
  renderDownloads();
  statusText.textContent = __('statusDownloadComplete', {name: data.filename});
  setTimeout(() => { if (statusText.textContent !== __('ready')) statusText.textContent = __('ready'); }, 3000);
}

function failDownload(data) {
  const item = state.downloads.find(d => d.filename === data.filename);
  if (item) item.status = 'Fehlgeschlagen';
  renderDownloads();
  statusText.textContent = __('dlFailed') + ': ' + data.filename;
}

function renderDownloads() {
  downloadOverlay.innerHTML = '';
  if (state.downloads.length === 0) {
    downloadOverlay.innerHTML = '<div style="padding:12px;color:var(--text-muted);text-align:center">Keine Downloads</div>';
    return;
  }
  state.downloads.forEach(d => {
    const el = document.createElement('div');
    el.className = 'download-item';
    el.innerHTML = `
      <div class="download-name">${d.filename}</div>
      <div class="download-progress"><div class="download-progress-bar" style="width:${d.percent}%"></div></div>
      <div class="download-status">${d.status}</div>
    `;
    downloadOverlay.appendChild(el);
  });
}

/* =============================================================
   HISTORY
   ============================================================= */
async function clearAllHistory() {
  try {
    await window.electronAPI.clearHistory();
    state.urlHistory = [];
    statusText.textContent = __('hiClear') + ' ✓';
  } catch (e) {
    statusText.textContent = __('hiClear') + ' ✗';
  }
}

/* =============================================================
   MISC
   ============================================================= */
function saveCurrentPage() {
  statusText.textContent = __('savePageAs');
}

function openFileInTab(filePath) {
  createTab('file://' + filePath.replace(/\\/g, '/'));
}

function updateTrackerStatus() {
  statusTracker.textContent = settings.blockTrackers ? __('trackerActive') : __('trackerInactive');
  statusTracker.classList.toggle('active', settings.blockTrackers);
}

/* =============================================================
   ZOOM
   ============================================================= */
// Listen for zoom commands from menu
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === '=') { e.preventDefault(); zoomIn(); }
  if ((e.ctrlKey || e.metaKey) && e.key === '-') { e.preventDefault(); zoomOut(); }
  if ((e.ctrlKey || e.metaKey) && e.key === '0') { e.preventDefault(); zoomReset(); }
});

function zoomIn() {
  const tab = getActiveTab();
  if (!tab) return;
  tab.zoom = Math.min(3.0, (tab.zoom || 1.0) + 0.1);
  tab.webview.setZoomFactor(tab.zoom);
  statusZoom.textContent = Math.round(tab.zoom * 100) + '%';
}

function zoomOut() {
  const tab = getActiveTab();
  if (!tab) return;
  tab.zoom = Math.max(0.3, (tab.zoom || 1.0) - 0.1);
  tab.webview.setZoomFactor(tab.zoom);
  statusZoom.textContent = Math.round(tab.zoom * 100) + '%';
}

function zoomReset() {
  const tab = getActiveTab();
  if (!tab) return;
  tab.zoom = 1.0;
  tab.webview.setZoomFactor(1.0);
  statusZoom.textContent = '100%';
}

/* ---- Start ---- */
document.addEventListener('DOMContentLoaded', init);