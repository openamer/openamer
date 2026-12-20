import { BLACK, MODE_DEFAULTS } from './constants'
import { clamp } from './geometry'
import type { Palette, Rgb } from './types'

// Theme tokens arrive as `oklch()`, `color-mix()` or `color(srgb …)`, none of which
// the 2D context accepts — and it rejects them silently, painting black. Rasterizing
// a single pixel is the only way to get the real sRGB bytes back. The context is
// cached because getImageData is a GPU readback and must stay out of any per-frame
// path.
let probe: CanvasRenderingContext2D | null = null

// Grey fallback, used when the token cannot be rasterized at all. Chosen to stay
// visible on both a light and a dark overlay, so a broken theme degrades to
// something legible rather than to nothing.
const FALLBACK_INK: Rgb = { b: 184, g: 163, r: 148 }
// Opaque seed painted before the real colour: a transparent fill would leave
// premultiplied zeros in the buffer and read back as pure black.
const PROBE_SEED = '#888888'

export function resolveRgb(color: string): Rgb {
  if (!probe) {
    const canvas = document.createElement('canvas')
    canvas.width = 1
    canvas.height = 1
    probe = canvas.getContext('2d', { willReadFrequently: true })
  }

  if (!probe) {
    return { ...FALLBACK_INK }
  }

  probe.clearRect(0, 0, 1, 1)
  probe.fillStyle = PROBE_SEED
  probe.fillStyle = color
  probe.fillRect(0, 0, 1, 1)
  const bytes = probe.getImageData(0, 0, 1, 1).data

  return { b: bytes[2], g: bytes[1], r: bytes[0] }
}

export function rgba(c: Rgb, a: number): string {
  return `rgba(${c.r},${c.g},${c.b},${a})`
}

export function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  const p = clamp(t, 0, 1)

  return {
    b: Math.round(a.b + (b.b - a.b) * p),
    g: Math.round(a.g + (b.g - a.g) * p),
    r: Math.round(a.r + (b.r - a.r) * p)
  }
}

export function darken(c: Rgb, amount: number): Rgb {
  return mixRgb(c, BLACK, amount)
}

export function luminance(r: number, g: number, b: number): number {
  return (0.2126 * r + 0.7152 * g + 0.114 * b) / 255
}

// RGB → HSL. Plain number triples, no colour library: the only consumer is the hue
// rotation below, and a dependency for six lines of arithmetic is not worth a type
// boundary in the render path.
function toHsl(c: Rgb): [number, number, number] {
  const r = c.r / 255
  const g = c.g / 255
  const b = c.b / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  let h = 0
  let s = 0

  if (d) {
    // Saturation peaks at l = 0.5, so the denominator flips on either side of it.
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    // The max channel picks the 60° sector; `+ (g < b ? 6 : 0)` is the wrap that keeps
    // a red-sector hue from coming out negative.
    h = (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60
  }

  return [h, s, l]
}

type Slot = 'chroma' | 'second' | 'zero'

// Which of chroma / second / zero fills each of r,g,b per 60° sector of the HSL
// hexagon. A table because the equivalent nested ternary is exactly where a sector
// or a channel gets swapped and nobody notices for months.
const HSL_SECTORS: [Slot, Slot, Slot][] = [
  ['chroma', 'second', 'zero'],
  ['second', 'chroma', 'zero'],
  ['zero', 'chroma', 'second'],
  ['zero', 'second', 'chroma'],
  ['second', 'zero', 'chroma'],
  ['chroma', 'zero', 'second']
]

function fromHsl(h: number, s: number, l: number): Rgb {
  const hue = ((h % 360) + 360) % 360
  const chroma = (1 - Math.abs(2 * l - 1)) * s
  const second = chroma * (1 - Math.abs(((hue / 60) % 2) - 1))
  const match = l - chroma / 2
  const amounts: Record<Slot, number> = { chroma, second, zero: 0 }
  const [rSlot, gSlot, bSlot] = HSL_SECTORS[Math.floor(hue / 60)] ?? HSL_SECTORS[0]!
  const channel = (amount: number): number => Math.round((amount + match) * 255)

  return { b: channel(amounts[bSlot]), g: channel(amounts[gSlot]), r: channel(amounts[rSlot]) }
}

// Rotate the source hue far enough that a memory glyph can never be confused with a
// skill glyph, and hold saturation/lightness up so the rotation still reads after it
// is mixed toward the background below.
const COMPLEMENT_TURN = 165
const MIN_COMPLEMENT_SATURATION = 0.5
const COMPLEMENT_LIGHTNESS = [0.5, 0.7] as const
// How far the complement is pulled toward the overlay background — a "fake alpha"
// that quiets the memory ink instead of letting it pop at full saturation.
const MEMORY_INK_QUIETING = 0.45

function complementOf(c: Rgb): Rgb {
  const [h, s, l] = toHsl(c)

  return fromHsl(
    h + COMPLEMENT_TURN,
    Math.max(s, MIN_COMPLEMENT_SATURATION),
    clamp(l, COMPLEMENT_LIGHTNESS[0], COMPLEMENT_LIGHTNESS[1])
  )
}

export function memoryInkFor(primary: Rgb, bg: Rgb): Rgb {
  return mixRgb(complementOf(primary), bg, MEMORY_INK_QUIETING)
}

// Band tint strength: on dark the band leans on the primary so rings stay visible;
// on light the primary is already dark enough to print at full strength.
const BAND_TINT_DARK = 0.3
const BAND_TINT_LIGHT = 0
const SKILL_TINT_DARK = 0.12
const SKILL_TINT_LIGHT = 0.18
// A computed style reports luminance > 0.55 for every theme we ship as "dark", which
// is the only signal available without asking the theme layer (the renderer receives
// just the canvas).
const DARK_LUMINANCE = 0.55

// Resolve the theme-derived palette once per theme change. Everything expensive or
// theme-bound is materialised here so the draw loop only reads numbers.
export function computePalette(canvas: HTMLCanvasElement): Palette {
  const style = getComputedStyle(canvas)
  const fg = resolveRgb(style.color)
  const darkTheme = luminance(fg.r, fg.g, fg.b) > DARK_LUMINANCE
  const base: Rgb = darkTheme ? { b: 255, g: 255, r: 255 } : { b: 0, g: 0, r: 0 }
  const primary = resolveRgb(style.getPropertyValue('--theme-primary').trim() || style.color)

  // Fallback chain: the app's --background, then the desktop theme's --dt-background,
  // then pure black/white. The last rung matters because the canvas can be mounted
  // before the theme variables are injected.
  const bg = resolveRgb(
    style.getPropertyValue('--background').trim() ||
      style.getPropertyValue('--dt-background').trim() ||
      (darkTheme ? '#000' : '#fff')
  )

  return {
    bandInk: mixRgb(primary, base, darkTheme ? BAND_TINT_DARK : BAND_TINT_LIGHT),
    base,
    bg,
    c: MODE_DEFAULTS[darkTheme ? 'dark' : 'light'],
    chipBg: darkTheme ? 'rgba(0,0,0,0.72)' : 'rgba(255,255,255,0.85)',
    darkTheme,
    inkInv: darkTheme ? 'rgba(0,0,0,1)' : 'rgba(255,255,255,1)',
    memoryInk: memoryInkFor(primary, bg),
    primary,
    skillInk: mixRgb(primary, base, darkTheme ? SKILL_TINT_DARK : SKILL_TINT_LIGHT)
  }
}
