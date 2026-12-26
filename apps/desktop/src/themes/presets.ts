/**
 * Built-in desktop themes. Names match the CLI skins / dashboard presets.
 * Add new themes here — no code changes needed elsewhere.
 */

import type { DesktopTheme, DesktopThemeTypography } from './types'

// Color-emoji fonts to append to every stack as a last resort. None of the UI
// text/mono fonts carry emoji glyphs, so without this emoji render as tofu
// boxes on platforms whose default text font lacks them (e.g. Linux/#40364).
// Covers macOS, Windows, Linux, plus the `emoji` generic for anything else.
export const EMOJI_FALLBACK = '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", emoji'

const SYSTEM_SANS =
  '"Segoe WPC", "Segoe UI", -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", system-ui, sans-serif, ' +
  EMOJI_FALLBACK

const SYSTEM_MONO =
  '"Cascadia Code", "JetBrains Mono", "SF Mono", ui-monospace, Menlo, Monaco, Consolas, monospace, ' + EMOJI_FALLBACK

export const DEFAULT_TYPOGRAPHY: DesktopThemeTypography = { fontSans: SYSTEM_SANS, fontMono: SYSTEM_MONO }

const OPENAMER_BLUE = '#0053FD'
const PSYCHE_BLUE = '#1540B1'
const PSYCHE_WARM = '#FFE6CB'

const openamerTint = (pct: number) => `color-mix(in srgb, ${OPENAMER_BLUE} ${pct}%, #FFFFFF)`
const openamerTintTransparent = (pct: number) => `color-mix(in srgb, ${OPENAMER_BLUE} ${pct}%, transparent)`

/**
 * OpenAmer — canonical OpenAmer desktop identity. The palette keeps the current
 * glass geometry neutral, then lets the old bb/gui blue and psyche cream
 * return as accent seeds.
 */
export const openamerTheme: DesktopTheme = {
  name: 'openamer',
  label: 'OpenAmer',
  description: 'Glass neutrals with OpenAmer blue accents',
  colors: {
    background: '#F8FAFF',
    foreground: '#17171A',
    card: '#FFFFFF',
    cardForeground: '#17171A',
    muted: openamerTint(5),
    mutedForeground: '#666678',
    popover: '#FFFFFF',
    popoverForeground: '#17171A',
    primary: OPENAMER_BLUE,
    primaryForeground: '#FCFCFC',
    secondary: openamerTint(7),
    secondaryForeground: '#242432',
    accent: openamerTint(10),
    accentForeground: '#202030',
    border: openamerTintTransparent(22),
    input: openamerTintTransparent(30),
    ring: OPENAMER_BLUE,
    midground: OPENAMER_BLUE,
    composerRing: OPENAMER_BLUE,
    destructive: '#C72E4D',
    destructiveForeground: '#FFFFFF',
    sidebarBackground: '#F3F7FF',
    sidebarBorder: openamerTintTransparent(18),
    userBubble: openamerTint(6),
    userBubbleBorder: openamerTintTransparent(24)
  },
  darkColors: {
    background: '#0D2F86',
    foreground: PSYCHE_WARM,
    card: '#12378F',
    cardForeground: PSYCHE_WARM,
    muted: '#183F9A',
    mutedForeground: '#B5C7F3',
    popover: '#123A96',
    popoverForeground: PSYCHE_WARM,
    primary: PSYCHE_WARM,
    primaryForeground: '#0D2F86',
    secondary: '#1B45A4',
    secondaryForeground: '#E0E8FF',
    accent: PSYCHE_BLUE,
    accentForeground: '#F0F4FF',
    border: '#3158AD',
    input: '#0B2566',
    ring: PSYCHE_WARM,
    midground: OPENAMER_BLUE,
    composerRing: PSYCHE_WARM,
    destructive: '#C0473A',
    destructiveForeground: '#FEF2F2',
    sidebarBackground: '#09286F',
    sidebarBorder: '#234A9C',
    userBubble: '#143B91',
    userBubbleBorder: '#3A63BD'
  },
  typography: {
    fontSans: SYSTEM_SANS,
    fontMono: `"Courier Prime", ${SYSTEM_MONO}`,
    fontUrl: 'https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&display=swap'
  }
}

/** Deep blue-violet with cool accents. Matches the dashboard midnight theme. */
export const midnightTheme: DesktopTheme = {
  name: 'midnight',
  label: 'Midnight',
  description: 'Deep blue-violet with cool accents',
  colors: {
    background: '#08081c',
    foreground: '#ddd6ff',
    card: '#0d0d28',
    cardForeground: '#ddd6ff',
    muted: '#13133a',
    mutedForeground: '#7c7ab0',
    popover: '#0f0f2e',
    popoverForeground: '#ddd6ff',
    primary: '#ddd6ff',
    primaryForeground: '#08081c',
    secondary: '#1a1a4a',
    secondaryForeground: '#c4bff0',
    accent: '#1a1a44',
    accentForeground: '#d0c8ff',
    border: '#1e1e52',
    input: '#1e1e52',
    ring: '#8b80e8',
    midground: '#8b80e8',
    destructive: '#b03060',
    destructiveForeground: '#fef2f2',
    sidebarBackground: '#06061a',
    sidebarBorder: '#12123a',
    userBubble: '#14143a',
    userBubbleBorder: '#242466'
  },
  typography: {
    fontMono: `"JetBrains Mono", ${SYSTEM_MONO}`,
    fontUrl: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap'
  }
}

/** Warm crimson and bronze — forge vibes. Matches the CLI ares skin. */
export const emberTheme: DesktopTheme = {
  name: 'ember',
  label: 'Ember',
  description: 'Warm crimson and bronze — forge vibes',
  colors: {
    background: '#160800',
    foreground: '#ffd8b0',
    card: '#1e0e04',
    cardForeground: '#ffd8b0',
    muted: '#2a1408',
    mutedForeground: '#aa7a56',
    popover: '#221008',
    popoverForeground: '#ffd8b0',
    primary: '#ffd8b0',
    primaryForeground: '#160800',
    secondary: '#341800',
    secondaryForeground: '#f0c090',
    accent: '#301600',
    accentForeground: '#e8c080',
    border: '#3a1c08',
    input: '#3a1c08',
    ring: '#d97316',
    midground: '#d97316',
    destructive: '#c43010',
    destructiveForeground: '#fef2f2',
    sidebarBackground: '#100600',
    sidebarBorder: '#2a1004',
    userBubble: '#2a1000',
    userBubbleBorder: '#4a2010'
  },
  typography: {
    fontMono: `"IBM Plex Mono", ${SYSTEM_MONO}`,
    fontUrl: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;700&display=swap'
  }
}

/** Clean grayscale. Matches the CLI mono skin and dashboard mono theme. */
export const monoTheme: DesktopTheme = {
  name: 'mono',
  label: 'Mono',
  description: 'Clean grayscale — minimal and focused',
  colors: {
    background: '#0e0e0e',
    foreground: '#eaeaea',
    card: '#141414',
    cardForeground: '#eaeaea',
    muted: '#1e1e1e',
    mutedForeground: '#808080',
    popover: '#181818',
    popoverForeground: '#eaeaea',
    primary: '#eaeaea',
    primaryForeground: '#0e0e0e',
    secondary: '#262626',
    secondaryForeground: '#c8c8c8',
    accent: '#222222',
    accentForeground: '#d8d8d8',
    border: '#2a2a2a',
    input: '#2a2a2a',
    ring: '#9a9a9a',
    midground: '#9a9a9a',
    destructive: '#a84040',
    destructiveForeground: '#fef2f2',
    sidebarBackground: '#0a0a0a',
    sidebarBorder: '#202020',
    userBubble: '#1a1a1a',
    userBubbleBorder: '#363636'
  }
}

/** Neon green on black. Matches the CLI cyberpunk skin and dashboard theme. */
export const cyberpunkTheme: DesktopTheme = {
  name: 'cyberpunk',
  label: 'Cyberpunk',
  description: 'Neon green on black — matrix terminal',
  colors: {
    background: '#000a00',
    foreground: '#00ff41',
    card: '#001200',
    cardForeground: '#00ff41',
    muted: '#001a00',
    mutedForeground: '#1a8a30',
    popover: '#001000',
    popoverForeground: '#00ff41',
    primary: '#00ff41',
    primaryForeground: '#000a00',
    secondary: '#002800',
    secondaryForeground: '#00cc34',
    accent: '#002000',
    accentForeground: '#00e038',
    border: '#003000',
    input: '#003000',
    ring: '#00ff41',
    midground: '#00ff41',
    destructive: '#ff003c',
    destructiveForeground: '#000a00',
    sidebarBackground: '#000600',
    sidebarBorder: '#001800',
    userBubble: '#001400',
    userBubbleBorder: '#004800'
  },
  typography: {
    fontMono: `"Courier New", Courier, monospace, ${EMOJI_FALLBACK}`,
    fontSans: `"Courier New", Courier, monospace, ${EMOJI_FALLBACK}`
  }
}

/** Cool slate blue for developers. Matches the CLI slate skin. */
export const slateTheme: DesktopTheme = {
  name: 'slate',
  label: 'Slate',
  description: 'Cool slate blue — focused developer theme',
  colors: {
    background: '#0d1117',
    foreground: '#c9d1d9',
    card: '#161b22',
    cardForeground: '#c9d1d9',
    muted: '#21262d',
    mutedForeground: '#8b949e',
    popover: '#1c2128',
    popoverForeground: '#c9d1d9',
    primary: '#c9d1d9',
    primaryForeground: '#0d1117',
    secondary: '#2a3038',
    secondaryForeground: '#adb5bf',
    accent: '#1e2530',
    accentForeground: '#c0c8d0',
    border: '#30363d',
    input: '#30363d',
    ring: '#58a6ff',
    midground: '#58a6ff',
    destructive: '#cf4848',
    destructiveForeground: '#fef2f2',
    sidebarBackground: '#090d13',
    sidebarBorder: '#1c2228',
    userBubble: '#1e2a38',
    userBubbleBorder: '#2e4060'
  },
  typography: {
    fontMono: `"JetBrains Mono", ${SYSTEM_MONO}`
  }
}

/**
 * OpenAmer 2026 — the desktop's default look from 2026-11-20 on.
 *
 * It is a faithful port of chatgpt.com's own design tokens, measured from the
 * live stylesheet of build `29c71e2ab8`. The source palette is a neutral grey
 * ramp plus one brand green that the product uses only in its mark; every
 * interactive surface is neutral:
 *
 *   light  surface #FFFFFF  secondary #F9F9F9  tertiary #F3F3F3  text #0D0D0D
 *   dark   surface #212121  secondary #303030  tertiary #414141  text #DFDFDF
 *
 * Borders are the measured foreground-alpha strokes (8% of #0D0D0D on light,
 * 8% of #FFFFFF on dark), user messages sit on a 5%/8% alpha wash, and the
 * action colour is the text colour itself — the send button is black on light
 * and white on dark, never green. `mix: 100` is load-bearing: the glass skins
 * dilute their seed into a neutral wash, which would drag #212121 down to
 * ~#1D1D1E and lose the exact surface.
 *
 * Typography is the measured UI stack (`ui-sans-serif` → `Segoe UI` on
 * Windows) — not the bundled Inter, which the source does not use.
 */
const OA2026_INK = '#0D0D0D'
const OA2026_SURFACE = '#212121'

/** The source writes borders as `color-mix(in oklab, <fg> N%, transparent)`. */
const oa2026Stroke = (ink: string, pct: number) => `color-mix(in srgb, ${ink} ${pct}%, transparent)`

const oa2026Mix = { chrome: 100, sidebar: 100, card: 100, elevated: 100, bubble: 100 } as const

export const openamer2026Theme: DesktopTheme = {
  name: 'openamer-2026',
  label: 'OpenAmer 2026',
  description: 'Neutral greys, near-black actions, pill composer — the 2026 standard',
  mix: oa2026Mix,
  // The composer is a pill: ~28px radius on a ~52px field. The glass default
  // (0.85) renders it at 20px; 1.15 lands `--radius-2xl` at 27.6px.
  radiusScalar: 1.15,
  colors: {
    background: '#FFFFFF',
    foreground: OA2026_INK,
    card: '#FFFFFF',
    cardForeground: OA2026_INK,
    muted: '#F9F9F9',
    mutedForeground: '#5D5D5D',
    popover: '#FFFFFF',
    popoverForeground: OA2026_INK,
    primary: OA2026_INK,
    primaryForeground: '#FFFFFF',
    secondary: '#F9F9F9',
    secondaryForeground: OA2026_INK,
    accent: '#F3F3F3',
    accentForeground: OA2026_INK,
    border: oa2026Stroke(OA2026_INK, 8),
    input: oa2026Stroke(OA2026_INK, 10),
    ring: OA2026_INK,
    midground: OA2026_INK,
    composerRing: OA2026_INK,
    destructive: '#E02E2A',
    destructiveForeground: '#FFFFFF',
    sidebarBackground: '#F9F9F9',
    sidebarBorder: oa2026Stroke(OA2026_INK, 6),
    userBubble: '#F2F2F2',
    userBubbleBorder: oa2026Stroke(OA2026_INK, 5)
  },
  darkColors: {
    background: OA2026_SURFACE,
    foreground: '#DFDFDF',
    card: '#303030',
    cardForeground: '#ECECEC',
    muted: '#303030',
    mutedForeground: '#B4B4B4',
    popover: '#303030',
    popoverForeground: '#ECECEC',
    primary: '#FFFFFF',
    primaryForeground: OA2026_INK,
    secondary: '#303030',
    secondaryForeground: '#ECECEC',
    accent: '#2F2F2F',
    accentForeground: '#FFFFFF',
    border: oa2026Stroke('#FFFFFF', 8),
    input: oa2026Stroke('#FFFFFF', 12),
    ring: '#FFFFFF',
    midground: '#FFFFFF',
    composerRing: '#DFDFDF',
    destructive: '#FA423E',
    destructiveForeground: '#FFFFFF',
    sidebarBackground: '#161616',
    sidebarBorder: oa2026Stroke('#FFFFFF', 6),
    userBubble: '#2F2F2F',
    userBubbleBorder: oa2026Stroke('#FFFFFF', 8)
  },
  typography: {
    // Measured `--font-sans-default`: the OS UI face, not a webfont.
    fontSans: `ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif, ${EMOJI_FALLBACK}`,
    // Measured `--font-mono-default`.
    fontMono: `ui-monospace, "SFMono-Regular", "SF Mono", Menlo, Consolas, "Liberation Mono", monospace, ${EMOJI_FALLBACK}`
  }
}

/**
 * OpenAmer 2027 — the desktop default from 2026-12-26 on.
 *
 * Same measured discipline as the 2026 palette above, carried into the next
 * year's surfaces in two directions:
 *
 *   - light is a layered paper canvas: the chat surface is #F7F7F8, cards and
 *     popovers sit on pure white, so elevation comes from the ramp instead of
 *     a shadow;
 *   - dark is a deeper obsidian stack than 2026's #212121: canvas #0F1012,
 *     cards #17181B, popovers #1D1E22 — layers separate without grey-on-grey.
 *
 * One signal colour, used only where it means something (focus ring, composer
 * focus, active row): OpenAmer blue #0B57F0 on light, lifted to #6C8CFF on
 * dark so it clears the dark ground. Actions stay neutral — near-black on
 * light, near-white on dark.
 *
 * Measured contrast (WCAG, 2026-12-26): foreground 17.9:1 light / 16.3:1 dark;
 * muted foreground 5.85:1 light on the canvas (6.27:1 on white) and 7.29:1
 * dark on the canvas (6.79:1 on cards); the blue ring 5.78:1 on white and
 * 6.19:1 on the dark canvas.
 *
 * `mix: 100` keeps every surface exactly as authored (the glass skins would
 * otherwise dilute the seed into a neutral wash), and `radiusScalar: 1.2`
 * rounds cards and the composer pill a notch past 2026's 1.15.
 */
const OA2027_INK = '#0E0F12'
const OA2027_BLUE = '#0B57F0'
const OA2027_BLUE_DARK = '#6C8CFF'

const oa2027Stroke = (ink: string, pct: number) => `color-mix(in srgb, ${ink} ${pct}%, transparent)`

const oa2027Mix = { chrome: 100, sidebar: 100, card: 100, elevated: 100, bubble: 100 } as const

export const openamer2027Theme: DesktopTheme = {
  name: 'openamer-2027',
  label: 'OpenAmer 2027',
  description: 'Layered paper canvas, obsidian dark, one blue signal — the 2027 standard',
  mix: oa2027Mix,
  radiusScalar: 1.2,
  colors: {
    background: '#F7F7F8',
    foreground: OA2027_INK,
    card: '#FFFFFF',
    cardForeground: OA2027_INK,
    muted: '#F2F3F5',
    mutedForeground: '#5B6070',
    popover: '#FFFFFF',
    popoverForeground: OA2027_INK,
    primary: OA2027_INK,
    primaryForeground: '#FFFFFF',
    secondary: '#EFEFF2',
    secondaryForeground: '#14151A',
    accent: '#E9EBF0',
    accentForeground: OA2027_INK,
    border: oa2027Stroke(OA2027_INK, 9),
    input: oa2027Stroke(OA2027_INK, 12),
    ring: OA2027_BLUE,
    midground: OA2027_BLUE,
    composerRing: OA2027_BLUE,
    destructive: '#D22D2D',
    destructiveForeground: '#FFFFFF',
    sidebarBackground: '#F1F2F4',
    sidebarBorder: oa2027Stroke(OA2027_INK, 7),
    userBubble: '#ECEEF2',
    userBubbleBorder: oa2027Stroke(OA2027_INK, 7)
  },
  darkColors: {
    background: '#0F1012',
    foreground: '#ECEDF0',
    card: '#17181B',
    cardForeground: '#ECEDF0',
    muted: '#1B1C20',
    mutedForeground: '#9CA0AC',
    popover: '#1D1E22',
    popoverForeground: '#F2F3F6',
    primary: '#F4F5F7',
    primaryForeground: '#0F1012',
    secondary: '#1E1F24',
    secondaryForeground: '#E6E7EB',
    accent: '#23252B',
    accentForeground: '#F2F3F6',
    border: oa2027Stroke('#FFFFFF', 9),
    input: oa2027Stroke('#FFFFFF', 13),
    ring: OA2027_BLUE_DARK,
    midground: OA2027_BLUE_DARK,
    composerRing: OA2027_BLUE_DARK,
    destructive: '#FF5C55',
    destructiveForeground: '#FFFFFF',
    sidebarBackground: '#0B0C0E',
    sidebarBorder: oa2027Stroke('#FFFFFF', 7),
    userBubble: '#1C1D22',
    userBubbleBorder: oa2027Stroke('#FFFFFF', 8)
  },
  typography: {
    fontSans: `ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif, ${EMOJI_FALLBACK}`,
    fontMono: `ui-monospace, "SFMono-Regular", "SF Mono", Menlo, Consolas, "Liberation Mono", monospace, ${EMOJI_FALLBACK}`
  }
}

export const BUILTIN_THEMES: Record<string, DesktopTheme> = {
  openamer: openamerTheme,
  'openamer-2026': openamer2026Theme,
  'openamer-2027': openamer2027Theme,
  midnight: midnightTheme,
  ember: emberTheme,
  mono: monoTheme,
  cyberpunk: cyberpunkTheme,
  slate: slateTheme
}

export const BUILTIN_THEME_LIST = Object.values(BUILTIN_THEMES)

/** Skin used when nothing is persisted or the persisted name is retired. */
export const DEFAULT_SKIN_NAME = 'openamer-2027'
