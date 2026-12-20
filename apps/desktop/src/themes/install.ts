/**
 * Install a desktop theme from an external source.
 *
 * Fetching and unpacking a `.vsix` needs the Electron main process
 * (`electron/vscode-marketplace.ts`), reached through
 * `window.openamerDesktop.themes`. Main hands back raw theme JSON; parsing,
 * conversion and persistence happen here — the renderer — so the whole
 * conversion stays in one unit-testable place instead of being split across the
 * process boundary.
 */

import type { DesktopMarketplaceThemeResult } from '@/global'

import type { DesktopTheme } from './types'
import { installUserTheme } from './user-themes'
import { convertVscodeColorTheme, parseVscodeTheme, vscodeThemeSlug } from './vscode'

/** A `publisher.extension` id, e.g. `dracula-theme.theme-dracula`. */
export const MARKETPLACE_ID_RE = /^[\w-]+\.[\w-]+$/

/** Prefix of a Marketplace theme's description — where the theme came from. */
const SOURCE_LABEL = 'VS Code'

/** One contributing color theme, reduced to what the picker needs: which pole it
 *  paints, its palette, and its terminal ANSI mapping. */
interface ThemeVariant {
  mode: 'dark' | 'light'
  palette: DesktopTheme['colors']
  terminal?: DesktopTheme['terminal']
}

function toVariant(
  file: DesktopMarketplaceThemeResult['themes'][number],
  extensionId: string,
  displayName: string
): ThemeVariant {
  const raw = parseVscodeTheme(file.contents)
  const label = file.label || raw.name || displayName
  const { mode, theme } = convertVscodeColorTheme(raw, { label, source: extensionId })

  return { mode, palette: theme.colors, terminal: theme.terminal }
}

/** Parse + convert + persist a pasted VS Code theme JSON. */
export function installVscodeThemeFromText(text: string, opts?: { label?: string; source?: string }): DesktopTheme {
  const raw = parseVscodeTheme(text)
  const { theme } = convertVscodeColorTheme(raw, opts)

  return installUserTheme(theme)
}

/**
 * Folds every color theme an extension contributes into ONE desktop theme family.
 *
 * Extensions routinely ship a light *and* a dark variant (GitHub, Solarized,
 * Winter is Coming…). Installing them as separate flat entries made the light/dark
 * toggle a no-op and let "install while in dark mode" land on the light variant.
 * So the first light variant becomes `colors` and the first dark variant becomes
 * `darkColors`: one picker entry whose light/dark toggle switches between the real
 * variants. An extension with a single variant fills both slots with that one
 * palette, which makes the toggle a no-op — correct, because there is nothing to
 * switch to.
 */
export function buildThemeFromMarketplace(result: DesktopMarketplaceThemeResult): DesktopTheme {
  if (!result.themes.length) {
    throw new Error(`"${result.extensionId}" does not contribute any color themes.`)
  }

  const variants = result.themes.map(file => toVariant(file, result.extensionId, result.displayName))
  const first = variants[0]
  const light = variants.find(variant => variant.mode === 'light') ?? first
  const dark = variants.find(variant => variant.mode === 'dark') ?? first

  // Terminal ANSI colors follow the variant that paints the UI (light → terminal,
  // dark → darkTerminal), each falling back to the other so a single-variant
  // import still themes the terminal in both modes.
  const terminal = light.terminal ?? dark.terminal
  const darkTerminal = dark.terminal ?? light.terminal

  return {
    name: vscodeThemeSlug(result.displayName),
    label: result.displayName,
    description: `${SOURCE_LABEL} · ${result.extensionId}`,
    colors: light.palette,
    darkColors: dark.palette,
    ...(terminal ? { terminal } : {}),
    ...(darkTerminal ? { darkTerminal } : {})
  }
}

/**
 * Download a Marketplace extension and install the theme family it contributes
 * (see `buildThemeFromMarketplace`). Returns the single installed theme.
 */
export async function installVscodeThemeFromMarketplace(id: string): Promise<DesktopTheme> {
  const trimmed = id.trim()

  if (!MARKETPLACE_ID_RE.test(trimmed)) {
    throw new Error('Expected a Marketplace id like "publisher.extension".')
  }

  const api = window.openamerDesktop?.themes

  if (!api?.fetchMarketplace) {
    throw new Error('Marketplace install is only available in the desktop app.')
  }

  const result = await api.fetchMarketplace(trimmed)

  return installUserTheme(buildThemeFromMarketplace(result))
}
