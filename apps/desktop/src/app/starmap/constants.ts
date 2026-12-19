import type { StarmapNode } from '@/types/openamer'

import type { GraphParams, Rgb, RingParams, Shape } from './types'

// ── Disk geometry ────────────────────────────────────────────────────────────
// Expressed in the same projected units as the graph itself, so zooming scales
// the canvas rather than the data.
export const RING_INNER = 58
export const RING_OUTER = 340
export const ZOOM_MIN = 0.3
export const ZOOM_MAX = 5
export const FIT_PADDING = 80
export const TILT = 1 // vertical squash → "looking down at a tilted disk"
export const RING_STEPS = 4

export const WHITE: Rgb = { b: 255, g: 255, r: 255 }
export const BLACK: Rgb = { b: 0, g: 0, r: 0 }

// Recency (age) gradient, held fixed so pictures stay comparable over time: old
// content recedes into the disk, recent content reads bright.
export const AGE_GRADIENT = { mid: 0.52, midInk: 0.74, newInk: 0.95, oldInk: 0.42, reach: 1 }

// Glyph per node kind, as pure path geometry — the single seam a future
// sprite/instanced renderer would bake from.
export const NODE_SHAPE: Record<StarmapNode['kind'], Shape> = { memory: 'diamond', skill: 'circle' }

// The orb body is darkened so a bright primary colour cannot swallow the sheen;
// the highlight is still computed from the original ink, so it keeps reading.
export const ORB_DARKEN = 0.3

// Sheen is forced this high when the orb ink is near-white: a white body needs a
// pure-white core before it reads as a sphere at all.
export const WHITEISH_SHEEN = 0.95

// Flat wash alpha for the band of a lit (hovered/selected) date. The focused ring
// outline is derived from this value (×2).
export const LIT_BAND_ALPHA = 0.04

export const MODE_DEFAULTS: Record<'dark' | 'light', GraphParams> = {
  dark: {
    lineAlpha: 0.24,
    lineDash: 1.5,
    lineDashed: true,
    lineWidth: 0.5,
    ringAlpha: 0.1,
    ringDash: 4,
    ringDashed: false,
    ringWidth: 1.5
  },
  light: {
    lineAlpha: 0.18,
    lineDash: 1.5,
    lineDashed: true,
    lineWidth: 0.5,
    ringAlpha: 0.06,
    ringDash: 4,
    ringDashed: false,
    ringWidth: 2
  }
}

export const RING_PARAMS: Record<'dark' | 'light', RingParams> = {
  dark: { bandAlpha: 0.01, lightSize: 0.64, ringAlpha: 0.06, sheen: 0.12 },
  light: { bandAlpha: 0.03, lightSize: 0.27, ringAlpha: 0.028, sheen: 0.1 }
}
