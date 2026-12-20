import type { StarmapGraph, StarmapNode } from '@/types/openamer'

import { clamp } from './geometry'

// Empty lead-in. The oldest node is pushed off 0 so the timeline opens on a beat
// of emptiness — you watch the first node grow in instead of finding it already
// there. Everything past that beat is a truthful linear map of time, which is what
// keeps each ring aligned with the nodes it dates.
export const LEAD_IN = 0.06

export const recForRatio = (ratio: number): number => LEAD_IN + (1 - LEAD_IN) * clamp(ratio, 0, 1)

export interface Recency {
  maxTs: null | number
  minTs: null | number
  // id → recency ratio (0 oldest … 1 newest). From timestamps when the graph is
  // genuinely dated, otherwise from position in a stable ordering, so an undated
  // graph still builds up in a repeatable sequence.
  rec: Map<string, number>
  timed: boolean
}

// A timestamp we may trust for the span. Anything else (absent, non-numeric, NaN
// from a half-migrated graph) has to be excluded rather than coerced: one NaN
// poisons min/max and every node ends up at the same radius.
function finiteStamp(node: StarmapNode): null | number {
  const stamp = node.timestamp

  return typeof stamp === 'number' && Number.isFinite(stamp) ? Number(stamp) : null
}

function spanOf(nodes: StarmapNode[]): { maxTs: null | number; minTs: null | number } {
  let minTs: null | number = null
  let maxTs: null | number = null

  for (const node of nodes) {
    const stamp = finiteStamp(node)

    if (stamp === null) {
      continue
    }

    minTs = minTs === null ? stamp : Math.min(minTs, stamp)
    maxTs = maxTs === null ? stamp : Math.max(maxTs, stamp)
  }

  return { maxTs, minTs }
}

// Fallback ordering for undated nodes: undated sort last (Infinity sorts after any
// real timestamp) and ties break on id, so two renders of the same graph agree.
function ordinalOrder(nodes: StarmapNode[]): StarmapNode[] {
  const sortKey = (node: StarmapNode): number => (typeof node.timestamp === 'number' ? node.timestamp : Infinity)

  return [...nodes].sort((a, b) => {
    const at = sortKey(a)
    const bt = sortKey(b)

    return at === bt ? a.id.localeCompare(b.id) : at - bt
  })
}

// Stable ordinal position in 0..1 for every node, used whenever the graph cannot be
// dated: an undated map still has to build up in a repeatable order, and index/last is
// the only ordering we can justify without timestamps.
function ordinalRatios(nodes: StarmapNode[]): Map<string, number> {
  const ordered = ordinalOrder(nodes)
  const last = ordered.length - 1

  return new Map(ordered.map((node, index) => [node.id, last > 0 ? index / last : 0]))
}

interface TimeSpan {
  max: number
  min: number
}

// Recency ratio for one node. Only a genuine span licenses the linear-time ratio; a
// node that cannot be placed on it falls back to its ordinal position.
function ratioFor(node: StarmapNode, span: null | TimeSpan, ordinal: Map<string, number>): number {
  if (span && typeof node.timestamp === 'number') {
    return (Number(node.timestamp) - span.min) / (span.max - span.min)
  }

  return ordinal.get(node.id) ?? 0
}

// Shared recency model for the radial layout (simulation.ts) and the timeline
// scrubber. A node's ring distance and the moment it ignites both come from this one
// map, so scrubbing to "half way" really does show half the disk.
export function computeRecency(nodes: StarmapNode[]): Recency {
  const { maxTs, minTs } = spanOf(nodes)
  const timed = minTs !== null && maxTs !== null && maxTs > minTs
  const ordinal = ordinalRatios(nodes)
  // Co-timed nodes share a radius and fan out by ANGLE in the simulation, so a burst
  // reads as a populated ring while the dated rings stay accurate.
  const span: null | TimeSpan = timed && minTs !== null && maxTs !== null ? { max: maxTs, min: minTs } : null
  const rec = new Map<string, number>()

  for (const node of nodes) {
    rec.set(node.id, recForRatio(ratioFor(node, span, ordinal)))
  }

  return { maxTs, minTs, rec, timed }
}

export interface TimeBucket {
  memory: number
  skill: number
  total: number
}

export interface TimeAxis {
  buckets: TimeBucket[]
  maxTotal: number
  maxTs: null | number
  minTs: null | number
  // Total node count: the denominator for the "n / total" readout when the graph
  // has no dates to put on the axis.
  size: number
  timed: boolean
}

const DEFAULT_BUCKET_COUNT = 48

// Histogram of node counts across recency [0,1] — the little bars the scrubber
// rides over. Skill and memory are counted separately so a bar can show the same
// two-tone split as the glyphs on the map above it.
export function buildTimeAxis(graph: StarmapGraph, bucketCount = DEFAULT_BUCKET_COUNT): TimeAxis {
  const { maxTs, minTs, rec, timed } = computeRecency(graph.nodes)
  const columns = Math.max(1, bucketCount)
  const buckets: TimeBucket[] = Array.from({ length: columns }, () => ({ memory: 0, skill: 0, total: 0 }))

  for (const node of graph.nodes) {
    const ratio = rec.get(node.id) ?? 0
    // Clamped because ratio is 1 for the newest node, which would otherwise index
    // one past the last bucket.
    const bucket = buckets[clamp(Math.floor(ratio * columns), 0, columns - 1)]!
    bucket.total += 1

    if (node.kind === 'memory') {
      bucket.memory += 1
    } else {
      bucket.skill += 1
    }
  }

  const maxTotal = buckets.reduce((peak, bucket) => Math.max(peak, bucket.total), 0)

  return { buckets, maxTotal, maxTs, minTs, size: graph.nodes.length, timed }
}

// Wall-clock date at a reveal ratio (linear in time when the graph is dated).
// Null when there is nothing honest to print — an undated graph gets no date chip
// rather than a fabricated one.
export function dateAtReveal(axis: TimeAxis, reveal: number): null | number {
  if (!axis.timed || axis.minTs === null || axis.maxTs === null) {
    return null
  }

  return Math.round(axis.minTs + clamp(reveal, 0, 1) * (axis.maxTs - axis.minTs))
}
