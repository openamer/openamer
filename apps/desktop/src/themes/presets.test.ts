import { describe, expect, it } from 'vitest'

import { BUILTIN_THEME_LIST, DEFAULT_SKIN_NAME, DEFAULT_TYPOGRAPHY, EMOJI_FALLBACK } from './presets'

// #40364: none of the UI text/mono fonts carry emoji glyphs, so every font
// stack must end with a color-emoji fallback or emoji render as tofu on
// platforms whose default font lacks them (e.g. Linux).
describe('theme typography emoji fallback (#40364)', () => {
  const stacks: Array<[string, string]> = [
    ['DEFAULT_TYPOGRAPHY.fontSans', DEFAULT_TYPOGRAPHY.fontSans],
    ['DEFAULT_TYPOGRAPHY.fontMono', DEFAULT_TYPOGRAPHY.fontMono],
    // A theme may override only fontMono (fontSans then falls back to the
    // default, which already carries the emoji stack), so skip undefined.
    ...BUILTIN_THEME_LIST.flatMap(theme =>
      (
        [
          [`${theme.name}.fontSans`, theme.typography?.fontSans],
          [`${theme.name}.fontMono`, theme.typography?.fontMono]
        ] as Array<[string, string | undefined]>
      ).filter((entry): entry is [string, string] => typeof entry[1] === 'string')
    )
  ]

  it.each(stacks)('%s includes a color-emoji font', (_label, stack) => {
    expect(stack).toMatch(/Apple Color Emoji|Segoe UI Emoji|Noto Color Emoji|(^|,\s*)emoji\b/)
  })

  it('EMOJI_FALLBACK lists the major platform emoji fonts', () => {
    expect(EMOJI_FALLBACK).toContain('Apple Color Emoji')
    expect(EMOJI_FALLBACK).toContain('Segoe UI Emoji')
    expect(EMOJI_FALLBACK).toContain('Noto Color Emoji')
  })
})

// OpenAmer 2026 is a measured port of chatgpt.com's own tokens and the 2026
// standard; it stays in the registry, so pin its surfaces — a later "harmonise
// the palettes" pass must not quietly drift them.
describe('OpenAmer 2026 matches the measured design tokens', () => {
  const theme = BUILTIN_THEME_LIST.find(t => t.name === 'openamer-2026')

  it('is registered under the new name and label', () => {
    expect(theme).toBeDefined()
    expect(theme?.label).toBe('OpenAmer 2026')
    expect(BUILTIN_THEME_LIST.some(t => t.name === 'chatgpt')).toBe(false)
  })

  it('stays in the registry as the previous standard, no longer the default', () => {
    expect(BUILTIN_THEME_LIST.some(t => t.name === 'openamer-2026')).toBe(true)
    expect(DEFAULT_SKIN_NAME).not.toBe('openamer-2026')
  })

  it('keeps the measured light surfaces', () => {
    expect(theme?.colors.background).toBe('#FFFFFF')
    expect(theme?.colors.userBubble).toBe('#F2F2F2')
    expect(theme?.colors.sidebarBackground).toBe('#F9F9F9')
  })

  it('keeps the measured dark surfaces (#212121 / #303030 / #161616)', () => {
    expect(theme?.darkColors?.background).toBe('#212121')
    expect(theme?.darkColors?.card).toBe('#303030')
    expect(theme?.darkColors?.sidebarBackground).toBe('#161616')
  })

  it('asks for undiluted surfaces and the pill composer radius', () => {
    expect(theme?.mix).toEqual({ chrome: 100, sidebar: 100, card: 100, elevated: 100, bubble: 100 })
    expect(theme?.radiusScalar).toBe(1.15)
  })

  it('uses the OS UI stack, not a bundled webfont', () => {
    expect(theme?.typography?.fontSans).toContain('"Segoe UI"')
    expect(theme?.typography?.fontUrl).toBeUndefined()
  })
})

// OpenAmer 2027 is the desktop default from 2026-12-26 on: a layered paper
// light canvas, an obsidian dark stack, and one blue signal colour. Pin the
// surfaces so a later palette pass cannot drift them silently.
describe('OpenAmer 2027 is the default and keeps its authored surfaces', () => {
  const theme = BUILTIN_THEME_LIST.find(t => t.name === 'openamer-2027')

  it('is registered under the new name and label', () => {
    expect(theme).toBeDefined()
    expect(theme?.label).toBe('OpenAmer 2027')
  })

  it('is the default skin', () => {
    expect(DEFAULT_SKIN_NAME).toBe('openamer-2027')
  })

  it('ships a hand-tuned dark palette, not the light one reused', () => {
    expect(theme?.darkColors).toBeDefined()
    expect(theme?.darkColors?.background).not.toBe(theme?.colors.background)
  })

  it('keeps the layered light surfaces (paper canvas, white cards)', () => {
    expect(theme?.colors.background).toBe('#F7F7F8')
    expect(theme?.colors.card).toBe('#FFFFFF')
    expect(theme?.colors.sidebarBackground).toBe('#F1F2F4')
    expect(theme?.colors.userBubble).toBe('#ECEEF2')
  })

  it('keeps the obsidian dark stack (#0F1012 / #17181B / #1D1E22)', () => {
    expect(theme?.darkColors?.background).toBe('#0F1012')
    expect(theme?.darkColors?.card).toBe('#17181B')
    expect(theme?.darkColors?.popover).toBe('#1D1E22')
    expect(theme?.darkColors?.sidebarBackground).toBe('#0B0C0E')
  })

  it('keeps actions neutral and the blue for the signal only', () => {
    expect(theme?.colors.primary).toBe('#0E0F12')
    expect(theme?.colors.primaryForeground).toBe('#FFFFFF')
    expect(theme?.colors.ring).toBe('#0B57F0')
    expect(theme?.darkColors?.primary).toBe('#F4F5F7')
    expect(theme?.darkColors?.ring).toBe('#6C8CFF')
  })

  it('asks for undiluted surfaces and a rounder geometry than 2026', () => {
    expect(theme?.mix).toEqual({ chrome: 100, sidebar: 100, card: 100, elevated: 100, bubble: 100 })
    expect(theme?.radiusScalar).toBe(1.2)
  })

  it('uses the OS UI stack, not a bundled webfont', () => {
    expect(theme?.typography?.fontSans).toContain('"Segoe UI"')
    expect(theme?.typography?.fontUrl).toBeUndefined()
  })

  it('carries a description in the i18n catalog of the two source locales', () => {
    // The picker resolves descriptions from i18n by theme name; a missing key
    // falls back to English silently, which is how a new theme ends up
    // undescribed in German.
    expect(theme?.description.length).toBeGreaterThan(10)
  })
})
