import { describe, expect, it } from 'vitest'

import { contrastRatio, luminance, normalizeHex } from './color'
import { skinToDesktopTheme } from './skin'

/** Minimum contrast a body foreground needs against its own background. */
const READABLE = 4.5

const withColors = (name: string, colors: Record<string, string>) => skinToDesktopTheme({ name, colors })

/** Body text has to be legible on whichever pole is painted — a skin that only
 *  works in one mode is a skin that ships an invisible window in the other. */
function expectReadableOnBothPoles(theme: {
  colors: { background: string; foreground: string }
  darkColors?: { background: string; foreground: string }
}) {
  expect(contrastRatio(theme.colors.foreground, theme.colors.background)).toBeGreaterThanOrEqual(READABLE)
  expect(contrastRatio(theme.darkColors!.foreground, theme.darkColors!.background)).toBeGreaterThanOrEqual(READABLE)
}

describe('skinToDesktopTheme', () => {
  it('needs both a name and colors to produce a theme', () => {
    expect(skinToDesktopTheme({ name: 'x' })).toBeNull()
    expect(skinToDesktopTheme({ name: '', colors: { background: '#101010' } })).toBeNull()
  })

  it('paints every brand token from the accent and keeps one palette', () => {
    const theme = withColors('neon', { background: '#101020', ui_accent: '#ff33aa', banner_text: '#eeeeee' })!

    expect(theme.name).toBe('neon')
    expect(theme.colors.ring).toBe(theme.colors.primary)
    expect(theme.colors.midground).toBe(theme.colors.primary)
    // No overlay ⇒ single-mode, so the light/dark toggle must not invert anything.
    expect(theme.colors).toBe(theme.darkColors)
  })

  it('pairs both poles when the skin carries an overlay', () => {
    // A dark-authored skin with a hand-tuned light pole.
    const theme = skinToDesktopTheme({
      name: 'both',
      colors: { background: '#0a0a0c', banner_text: '#e8e8ee', ui_accent: '#5be7a9', banner_dim: '#6e8579' },
      light_colors: { background: '#f7fefb', banner_text: '#16211c', ui_accent: '#0b8f5f', banner_dim: '#5a6e63' }
    })!

    // shadcn pairing: `colors` is the light set, `darkColors` the dark set.
    expect(luminance(theme.colors.background)).toBeGreaterThan(0.5)
    expect(luminance(theme.darkColors!.background)).toBeLessThan(0.2)
    expect(theme.colors).not.toBe(theme.darkColors)
    // Both poles were converted, not copied — each keeps its own foreground.
    expect(theme.colors.foreground).not.toBe(theme.darkColors!.foreground)
  })

  it('mirrors a light-authored skin into the dark slot', () => {
    const theme = skinToDesktopTheme({
      name: 'lightFirst',
      colors: { background: '#fbf8f2', banner_text: '#2e2619', ui_accent: '#3546d6' },
      dark_colors: { background: '#0a0d15', banner_text: '#e6e8ef', ui_accent: '#8ea2ff' }
    })!

    expect(luminance(theme.colors.background)).toBeGreaterThan(0.5)
    expect(luminance(theme.darkColors!.background)).toBeLessThan(0.2)
  })

  it('seeds the background from status_bar_bg when no background is given', () => {
    const theme = withColors('s', { status_bar_bg: '#0b0b0b', banner_text: '#ffffff' })!

    expect(theme.colors.background).toBe('#0b0b0b')
    expect(theme.colors.foreground).toBe('#ffffff')
  })

  // Every overlay-carrying builtin ships this shape: `light_colors` mirrors the 28
  // tunable TUI roles, and `ui_text` is NOT one of them. Seeding the body
  // foreground from `ui_text` therefore paired the dark pole's near-white text
  // with the overlay's light background — 1.14-1.43:1 across 15 builtin skins.
  it('keeps body text readable on a pole-flipping overlay that carries no ui_text', () => {
    const theme = skinToDesktopTheme({
      name: 'overlay',
      colors: { background: '#070b0a', ui_text: '#dceae3', banner_text: '#dceae3', ui_accent: '#5be7a9' },
      light_colors: { background: '#f7fefb', banner_text: '#050808', ui_accent: '#0b8f5f' }
    })!

    expectReadableOnBothPoles(theme)
    // The overlay's own ink wins over the dark pole's text on the light ground.
    expect(theme.colors.foreground).toBe(normalizeHex('#050808'))
  })

  it('rescues a foreground that is unreadable on its own background', () => {
    // No overlay at all: text that is wrong for its ground still renders legibly
    // rather than as an invisible window.
    const theme = withColors('broken', { background: '#fafafa', banner_text: '#f0f0f0' })!

    expect(contrastRatio(theme.colors.foreground, theme.colors.background)).toBeGreaterThanOrEqual(READABLE)
  })

  it('keeps a fills-only overlay readable (no background to flip the pole)', () => {
    // `default` ships exactly this: light menu/status fills, no `background`.
    const theme = skinToDesktopTheme({
      name: 'fills',
      colors: { status_bar_bg: '#0b1b2b', banner_text: '#e3f2fd', ui_accent: '#22d3ee' },
      light_colors: { status_bar_bg: '#eaf3f9', banner_text: '#0f3550', completion_menu_bg: '#f0f6fb' }
    })!

    expectReadableOnBothPoles(theme)
  })

  it('buckets dark vs light from background luminance', () => {
    const dark = withColors('d', { background: '#111111', banner_text: '#eeeeee' })!
    const light = withColors('l', { background: '#fafafa', banner_text: '#111111' })!

    expect(luminance(dark.colors.background)).toBeLessThan(0.4)
    expect(luminance(light.colors.background)).toBeGreaterThan(0.4)
  })

  it('derives a dark base from light text when no background is given', () => {
    const theme = withColors('x', { banner_text: '#eeeeee', ui_accent: '#33ccff' })!

    expect(luminance(theme.colors.background)).toBeLessThan(0.4)
  })

  it('maps ui_error to destructive', () => {
    const theme = withColors('e', { background: '#101010', ui_error: '#ff5566' })!

    expect(theme.colors.destructive).toBe(normalizeHex('#ff5566'))
  })
})
