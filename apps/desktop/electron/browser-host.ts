import fs from 'node:fs'
import path from 'node:path'

/** In-app browser host: implements the IPC contract of apps/browser/electron/preload.js
 *  so the full browser UI (tabs, address bar, bookmarks, history, 16 locales) runs
 *  inside the desktop app instead of a separate program. */
import { app, dialog, ipcMain, shell } from 'electron'

const DATA_DIR = path.join(app.getPath('appData'), 'openamer-browser', 'browser-data')

const DEFAULTS: Record<string, unknown> = {
  searchEngine: 'openamer',
  homepageUrl: 'http://127.0.0.1:8090/',
  downloadLocation: app.getPath('downloads'),
  blockTrackers: true,
  stealthMode: false
}

function readJson(name: string, fallback: unknown): unknown {
  try {
    return JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf-8'))
  } catch {
    return fallback
  }
}

function writeJson(name: string, value: unknown): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true })
    fs.writeFileSync(path.join(DATA_DIR, name), JSON.stringify(value, null, 2), 'utf-8')
  } catch {
    // best effort
  }
}

let registered = false

export function registerBrowserHost(): void {
  if (registered) {
    return
  }
  registered = true

  const settings = (): Record<string, unknown> => ({
    ...DEFAULTS,
    ...(readJson('settings.json', {}) as Record<string, unknown>)
  })

  ipcMain.handle('get-cdp-port', () => 9222)
  ipcMain.handle('get-user-agent', () => app.userAgentFallback)
  ipcMain.handle('get-browser-name', () => 'OpenAmer Browser')
  ipcMain.handle('get-browser-version', () => app.getVersion())

  ipcMain.handle('get-bookmarks', () => readJson('bookmarks.json', []))
  ipcMain.handle('add-bookmark', (_e, bm: Record<string, unknown>) => {
    const list = readJson('bookmarks.json', []) as Array<Record<string, unknown>>
    const item = { id: String(Date.now()), addedAt: new Date().toISOString(), ...bm }
    list.push(item)
    writeJson('bookmarks.json', list)

    return item
  })
  ipcMain.handle('update-bookmark', (_e, id: string, updates: Record<string, unknown>) => {
    const list = readJson('bookmarks.json', []) as Array<Record<string, unknown>>
    const next = list.map(b => (b.id === id ? { ...b, ...updates } : b))
    writeJson('bookmarks.json', next)

    return next
  })
  ipcMain.handle('delete-bookmark', (_e, id: string) => {
    const list = readJson('bookmarks.json', []) as Array<Record<string, unknown>>
    const next = list.filter(b => b.id !== id)
    writeJson('bookmarks.json', next)

    return next
  })
  ipcMain.handle('import-bookmarks', () => null)
  ipcMain.handle('export-bookmarks', () => null)

  ipcMain.handle('get-history', () => readJson('history.json', []))
  ipcMain.handle('add-history', (_e, url: string, title: string) => {
    const list = readJson('history.json', []) as Array<Record<string, unknown>>
    list.push({ url, title, at: new Date().toISOString() })

    if (list.length > 5000) {
      list.splice(0, list.length - 5000)
    }
    writeJson('history.json', list)

    return true
  })
  ipcMain.handle('clear-history', () => {
    writeJson('history.json', [])

    return true
  })

  ipcMain.handle('get-settings', () => settings())
  ipcMain.handle('set-settings', (_e, next: Record<string, unknown>) => {
    const merged = { ...settings(), ...next }
    writeJson('settings.json', merged)

    return merged
  })
  ipcMain.handle('select-download-location', async () => {
    const result = await dialog.showOpenDialog({ properties: ['openDirectory'] })

    if (result.canceled || !result.filePaths[0]) {
      return null
    }

    return result.filePaths[0]
  })

  void shell
}
