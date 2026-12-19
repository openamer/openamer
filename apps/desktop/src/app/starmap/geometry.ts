import type { StarmapNode } from '@/types/openamer'

import { AGE_GRADIENT, FIT_PADDING, RING_INNER, RING_OUTER, TILT, ZOOM_MAX, ZOOM_MIN } from './constants'
import type { Ring, Shape, Viewport } from './types'

// Hold a value inside a closed interval. Every caller here is guarding a degenerate
// input (zero-size viewport, empty ring list, negative use count) rather than
// reporting an error, so clamping to the nearest legal value is the right shape.
export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v))
}

// FNV-1a parameters.
const FNV_BASIS = 2166136261
const FNV_PRIME = 16777619

// Stable per-id seed for layout angles and the starfield. It must be a hash and not
// Math.random(): the same graph has to land on the same angles on every mount, or
// the map rearranges itself under the user's eye between visits.
export function hash(input: string): number {
  let digest = FNV_BASIS

  for (let i = 0; i < input.length; i += 1) {
    digest ^= input.charCodeAt(i)
    digest = Math.imul(digest, FNV_PRIME)
  }

  // >>> 0 reinterprets the signed 32-bit accumulator as an unsigned seed.
  return digest >>> 0
}

const MEMORY_GLYPH_RADIUS = 4.4
const SKILL_GLYPH_RADIUS = 3
const DORMANT_GLYPH_RADIUS = 2.4
// Sub-linear growth: a 100-use skill should read as clearly bigger than a 4-use one
// without outgrowing the ring it sits on.
const USE_COUNT_GROWTH = 0.55
const PINNED_GROWTH = 0.8

// Glyph radius in graph units. Memories are one fixed weight because the kind is a
// category, not a ranking; skills scale with how much they are actually used.
export function nodeRadius(n: StarmapNode): number {
  if (n.kind === 'memory') {
    return MEMORY_GLYPH_RADIUS
  }

  const base = n.state === 'archived' || n.state === 'stale' ? DORMANT_GLYPH_RADIUS : SKILL_GLYPH_RADIUS

  return base + Math.sqrt(Math.max(0, n.useCount)) * USE_COUNT_GROWTH + (n.pinned ? PINNED_GROWTH : 0)
}

// Hermite smoothstep: slope 0 at both ends, so the two gradient segments below meet
// without a visible crease at the midpoint.
const smoothstep = (p: number): number => p * p * (3 - 2 * p)

// Recency → ink alpha along the fixed age gradient. Split into old→mid and mid→new
// segments (rather than one ramp) so the middle of the timeline keeps a readable
// contrast step instead of reading as one flat fade.
export function recencyInk(rec: number): number {
  const reach = Math.max(0.01, AGE_GRADIENT.reach)
  const mid = clamp(AGE_GRADIENT.mid, 0.01, 0.99)
  const t = clamp(rec / reach, 0, 1)

  if (t <= mid) {
    return AGE_GRADIENT.oldInk + (AGE_GRADIENT.midInk - AGE_GRADIENT.oldInk) * smoothstep(t / mid)
  }

  return AGE_GRADIENT.midInk + (AGE_GRADIENT.newInk - AGE_GRADIENT.midInk) * smoothstep((t - mid) / (1 - mid))
}

type Polygon = 'diamond' | 'hexagon' | 'triangle'

const POLYGON_SIDES: Record<Polygon, number> = { diamond: 4, hexagon: 6, triangle: 3 }

// Hexagons start at 30° so they sit flat-topped; a point-up hexagon beside a
// point-up diamond reads as a rendering mistake. Diamond and triangle point up.
const POLYGON_START: Record<Polygon, number> = { diamond: -Math.PI / 2, hexagon: Math.PI / 6, triangle: -Math.PI / 2 }

// Trace a centred glyph of radius r into the CURRENT path, leaving it open for the
// caller to fill or stroke. Squares and circles use canvas primitives; the rest are
// generated so the "which shape" decision never leaks into "how it is inked".
export function shapePath(ctx: CanvasRenderingContext2D, shape: Shape, x: number, y: number, r: number): void {
  ctx.beginPath()

  if (shape === 'square') {
    ctx.rect(x - r, y - r, r * 2, r * 2)

    return
  }

  if (shape === 'circle') {
    ctx.arc(x, y, r, 0, Math.PI * 2)

    return
  }

  const sides = POLYGON_SIDES[shape]
  const start = POLYGON_START[shape]

  for (let corner = 0; corner < sides; corner += 1) {
    const angle = start + (corner / sides) * Math.PI * 2
    const px = x + Math.cos(angle) * r
    const py = y + Math.sin(angle) * r

    if (corner === 0) {
      ctx.moveTo(px, py)
    } else {
      ctx.lineTo(px, py)
    }
  }

  ctx.closePath()
}

// Fit zoom ceiling. Past it the disk stops reading as structure and starts reading
// as texture.
const MAX_FIT_ZOOM = 2.2
// Graph-unit breathing room per side around the fitted disk.
const EDGE_SLOP = 30
// The timeline along the top adds visual weight up there, so the geometric centre
// reads as sitting high; nudge the disk down.
const VERTICAL_BIAS = 0.05

// Centre the tilted disk in the viewport at a fit zoom. `outer` is the radius to fit
// and defaults to the full disk; the scrubber passes the revealed extent, so the
// camera starts tight on the core and widens as the rings grow — the zoom-out IS the
// sense of the map building up.
export function fitViewport(w: number, h: number, outer: number = RING_OUTER): Viewport {
  if (w <= 0 || h <= 0) {
    return { k: 1, x: w / 2, y: h / 2 }
  }

  const usableW = w - FIT_PADDING * 2
  const usableH = h - FIT_PADDING * 2

  const zoomFor = (radius: number): number => {
    const span = (radius + EDGE_SLOP) * 2

    return Math.min(usableW / span, usableH / (span * TILT), MAX_FIT_ZOOM)
  }

  // Never fit below the reference ring extent: a bigger map renders at that floor
  // and overflows (you pan it) rather than shrinking every node to a dot. Smaller
  // extents — few rings, or the playback core — still fit tightly or zoom in.
  const k = clamp(Math.max(zoomFor(outer), zoomFor(RING_OUTER)), ZOOM_MIN, ZOOM_MAX)

  return { k, x: w / 2, y: h / 2 + h * VERTICAL_BIAS }
}

// Target radius for a node at recency `rec`, oldest at the core, scaled onto a disk
// of the given outer radius.
export function radiusForRecency(rec: number, outer: number = RING_OUTER): number {
  return RING_INNER + rec * (outer - RING_INNER)
}

// Screen-space scale at the graph's fully-rested fit. Glyphs size against THIS and
// not the live camera, so a spore zoom moves where nodes sit without changing how
// big they read (billboarded), while a full-map view keeps its honest density.
export const fitScale = (w: number, h: number, rings: Ring[]): number =>
  fitViewport(w, h, rings.at(-1)?.r ?? RING_OUTER).k

// Squared distance from (px,py) to the segment a→b. Squared because the only caller
// compares it against a radius² — a sqrt on a per-move hit-test path buys nothing.
// A zero-length segment (both ends coincident) degrades to distance-to-point.
export function distToSegmentSq(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax
  const dy = by - ay
  const lenSq = dx * dx + dy * dy
  const t = lenSq ? clamp(((px - ax) * dx + (py - ay) * dy) / lenSq, 0, 1) : 0
  const nearestX = ax + dx * t
  const nearestY = ay + dy * t

  return (px - nearestX) ** 2 + (py - nearestY) ** 2
}
