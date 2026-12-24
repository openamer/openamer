/**
 * OpenAmer skin → DesktopTheme converter.
 *
 * A "skin" is the CLI/TUI theme unit: a YAML file in `$OPENAMER_HOME/skins/` (or a
 * built-in) resolved by `openamer_cli/skin_engine.py` and pushed to every surface
 * over JSON-RPC (`gateway.ready`, `skin.changed`, `config.get skin`). This is the
 * one place the desktop turns that CLI-shaped palette into a `DesktopTheme`, so a
 * skin OpenAmer authors from a prompt lights up all three surfaces from one file.
 *
 * Skins carry terminal-oriented keys (banner/status/completion). We seed the
 * desktop model from the load-bearing few (background, foreground, accent, error)
 * and derive every glass/shadcn surface by mixing toward bg/fg — the same "naive
 * token converter" strategy as the VS Code importer.
 *
 * A skin can ship BOTH poles: `colors` plus a `light_colors`/`dark_colors`
 * overlay. When it does, each pole is converted separately and handed over as
 * the shadcn light/dark pair, so the desktop's light / dark / system toggle
 * repaints the skin. A skin without an overlay stays single-mode (one palette
 * in both slots) and `renderedModeFor` still picks `.dark` from luminance.
 */

import type { OpenAmerSkin, SkinColors } from '@openamer/shared/skin'

import { ensureContrast, luminance, mix, normalizeHex, readableOn } from './color'
import type { DesktopTheme, DesktopThemeColors } from './types'

// The accent labels the sidebar in small uppercase text, so it must clear WCAG AA
// for normal text or section headers go invisible — mirrors the VS Code importer.
const ACCENT_MIN_CONTRAST = 4.5

// Body text is the one role a wrong seed makes *invisible*, and an opposite-pole
// overlay cannot compensate: `light_colors` carries only the 28 tunable TUI roles,
// and `ui_text` is not one of them (see tests/openamer_cli/test_skin_palettes.py
// REQUIRED_KEYS). So the seed order prefers `banner_text` — a role every palette
// and every overlay must carry under a contrast floor — and the result goes
// through the same `ensureContrast` guard the accent gets. Without both, a
// pole-flipping overlay pairs a light background with the dark pole's near-white
// text: measured 1.14-1.43:1 foreground across the 15 overlay-carrying builtins.
const FOREGROUND_MIN_CONTRAST = 4.5

/** First normalizable hex among `keys`, alpha flattened over `backdrop`. */
const pick = (colors: SkinColors, keys: string[], backdrop: string): string | null => {
  for (const key of keys) {
    const value = normalizeHex(colors[key], backdrop)

    if (value) {
      return value
    }
  }

  return null
}

const titleCase = (name: string): string => name.charAt(0).toUpperCase() + name.slice(1)

/**
 * Derive one shadcn palette from a single flat token set (one pole).
 *
 * Called once per pole: `colors` is the pole the skin was authored on, the
 * overlay is the opposite one. Deriving both through the same function is what
 * keeps a light variant as carefully contrasted as the dark original.
 */
function paletteFrom(colors: SkinColors): DesktopThemeColors {
  // Background is the backdrop every other token flattens alpha over. Skins are
  // terminal-first so most only tint chrome — `status_bar_bg` is the closest
  // thing to an app surface; `background` is the explicit opt-in for GUI authors.
  const seededBg = pick(colors, ['background', 'status_bar_bg'], '#000000')
  // `banner_text` first: it is the only body-capable role with a contrast floor in
  // the palette contract, so it is the one an opposite-pole overlay is guaranteed
  // to carry a hand-tuned value for. `ui_text` stays as the second choice for skins
  // authored for the desktop only.
  const foregroundSeed = pick(colors, ['banner_text', 'ui_text', 'status_bar_text'], seededBg ?? '#000000')

  // No background given: bucket by foreground luminance (light text ⇒ dark app).
  const background = seededBg ?? (foregroundSeed && luminance(foregroundSeed) > 0.5 ? '#141414' : '#f7f7f8')
  const dark = luminance(background) < 0.4
  const foreground = ensureContrast(
    foregroundSeed ?? (dark ? '#e6e6e6' : '#161616'),
    background,
    FOREGROUND_MIN_CONTRAST
  )

  const accentSeed =
    pick(colors, ['ui_accent', 'banner_accent', 'banner_title'], background) ?? mix(foreground, background, 0.55)

  const sidebar = mix(background, foreground, dark ? 0.02 : 0.012)
  const accent = ensureContrast(accentSeed, sidebar, ACCENT_MIN_CONTRAST)

  const border =
    pick(colors, ['ui_border', 'banner_border'], background) ?? mix(background, foreground, dark ? 0.16 : 0.14)

  const mutedForeground =
    pick(colors, ['banner_dim', 'session_border'], background) ?? mix(foreground, background, 0.45)

  const destructive = pick(colors, ['ui_error'], background) ?? '#e25563'

  const palette: DesktopThemeColors = {
    background,
    foreground,
    card: mix(background, foreground, dark ? 0.04 : 0.025),
    cardForeground: foreground,
    muted: mix(background, foreground, dark ? 0.06 : 0.04),
    mutedForeground,
    popover: mix(background, foreground, dark ? 0.08 : 0.05),
    popoverForeground: foreground,
    primary: accent,
    primaryForeground: readableOn(accent),
    secondary: mix(accent, background, dark ? 0.72 : 0.86),
    secondaryForeground: foreground,
    accent: mix(accent, background, dark ? 0.82 : 0.88),
    accentForeground: foreground,
    border,
    input: pick(colors, ['completion_menu_bg'], background) ?? mix(background, foreground, dark ? 0.1 : 0.06),
    ring: accent,
    midground: accent,
    midgroundForeground: readableOn(accent),
    composerRing: accent,
    destructive,
    destructiveForeground: readableOn(destructive),
    sidebarBackground: sidebar,
    sidebarBorder: border,
    userBubble: mix(background, accent, dark ? 0.18 : 0.12),
    userBubbleBorder: border
  }

  return palette
}

/**
 * Convert a resolved skin into a `DesktopTheme`, or null when it carries no
 * usable colors (so a broken/empty skin never registers junk).
 *
 * A skin carries BOTH poles: `colors` is the pole it was authored on, and
 * `light_colors` / `dark_colors` hold the opposite one. They are handed to
 * shadcn as `colors` (light set) and `darkColors` (dark set) — that pairing is
 * what makes the light / dark / system toggle actually repaint a skin instead
 * of no-op'ing. A skin with no overlay keeps the old single-mode behavior: one
 * palette in both slots.
 */
export function skinToDesktopTheme(skin: OpenAmerSkin): DesktopTheme | null {
  const name = (skin.name ?? '').trim()
  const colors = skin.colors

  if (!name || !colors || typeof colors !== 'object') {
    return null
  }

  const base = paletteFrom(colors)
  const baseIsDark = luminance(base.background) < 0.4
  const overlay = (baseIsDark ? skin.light_colors : skin.dark_colors) ?? {}
  const other = Object.keys(overlay).length > 0 ? paletteFrom({ ...colors, ...overlay }) : null

  return {
    name,
    label: titleCase(name),
    description: 'OpenAmer skin',
    colors: baseIsDark ? (other ?? base) : base,
    darkColors: baseIsDark ? base : (other ?? base)
  }
}
