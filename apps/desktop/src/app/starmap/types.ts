import type { SimulationLinkDatum, SimulationNodeDatum } from 'd3-force'

import type { StarmapGraph, StarmapNode } from '@/types/openamer'

// One card of the graph's memory strip. Derived from the wire type rather than
// re-declared, so a backend field rename surfaces here as a type error instead of
// a silently-unread property.
export type MemoryCard = StarmapGraph['memory'][number]

// Glyph vocabulary the canvas renderer can stamp. Small and closed on purpose:
// `shapePath` has to know every member, and a new shape is a rendering decision,
// not something a caller should be able to invent.
export type Shape = 'circle' | 'diamond' | 'hexagon' | 'square' | 'triangle'

// Camera state: `k` is the zoom factor and `x`/`y` are the translation in SCREEN
// pixels applied after projecting the disk. Keeping the projection and the
// camera apart is what lets a zoom change where glyphs sit without changing how
// big they are drawn.
export interface Viewport {
  k: number
  x: number
  y: number
}

export interface Rgb {
  b: number
  g: number
  r: number
}

export interface Rect {
  h: number
  w: number
  x: number
  y: number
}

// A node as the force simulation owns it: d3-force mutates these very objects
// (x/y/vx/vy), so simulation state lives on the node instead of in a parallel
// array that could fall out of step with the data it describes.
export interface SimNode extends StarmapNode, SimulationNodeDatum {
  // Index of the first ring whose radius already covers this node, i.e. the band
  // it is born into. Cached at layout time so the per-frame renderer never
  // re-scans the ring list to place a node.
  outerRingIndex: number
  // Recency, 0 (oldest) → 1 (newest), pre-shifted by the timeline's lead-in so
  // the map opens on a beat of emptiness rather than a ready-made core.
  rec: number
  // Radius this node is easing toward: recency mapped onto the disk and frozen at
  // layout time, so rings and nodes keep dating each other while the sim settles.
  tr: number
  x: number
  y: number
}

// d3-force rewrites source/target from ids into node objects on the first tick, so
// both shapes are legal and every reader has to resolve either one.
export interface SimLink extends SimulationLinkDatum<SimNode> {
  source: SimNode | string
  target: SimNode | string
}

// Stroke style for one theme mode. Links and rings carry their own weight and dash
// pattern instead of deriving one from the other: at ring scale a dashed link and
// a dashed ring read completely differently, so they cannot share a single switch.
export interface GraphParams {
  lineAlpha: number
  lineDash: number
  lineDashed: boolean
  lineWidth: number
  ringAlpha: number
  ringDash: number
  ringDashed: boolean
  ringWidth: number
}

// Per-mode ornament values: band wash alpha, light-sliver size, ring outline alpha
// and orb sheen. Kept beside GraphParams (which owns the strokes) so a mode is
// described by two small records rather than one wide one.
export interface RingParams {
  bandAlpha: number
  lightSize: number
  ringAlpha: number
  sheen: number
}

// Every theme-dependent value the renderer needs, resolved once per theme change
// (see color.ts). The per-frame path must never call getComputedStyle or read back
// canvas pixels, so those results are materialised here and then only read.
export interface Palette {
  bandInk: Rgb
  base: Rgb
  bg: Rgb
  c: GraphParams
  chipBg: string
  darkTheme: boolean
  inkInv: string
  memoryInk: Rgb
  primary: Rgb
  skillInk: Rgb
}

// One dated ring: its radius in graph units, where it sits on the 0..1 recency
// span (`ratio`, used to line it up with the scrubber), and its label — null when
// the graph carries no usable timestamps and the disk has no dates to show.
export interface Ring {
  label: null | string
  r: number
  ratio: number
}

// A collision-resolved label box, plus the ring index it belongs to so the
// renderer can fade a label with the ring it annotates.
export interface RingLabelRect {
  h: number
  i: number
  w: number
  x: number
  y: number
}

// Reveal-progress buckets, all keyed by element id, all in 0..1.
//
// `appear` is separate from the alpha buckets on purpose: it only ever eases
// position (nodes rise outward into place, rings grow out) and must stay monotonic
// while the scrubber advances. Folding it into an alpha bucket would let
// focus/selection changes perturb an easing curve that is supposed to be a pure
// function of time.
export interface FadeBuckets {
  appear: Map<string, number>
  labels: Map<string, number>
  links: Map<string, number>
  nodes: Map<string, number>
  rings: Map<string, number>
}
