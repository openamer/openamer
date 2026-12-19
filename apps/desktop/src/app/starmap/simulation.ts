import { forceCollide, forceLink, forceManyBody, forceRadial, forceSimulation, type Simulation } from 'd3-force'

import type { StarmapGraph, StarmapNode } from '@/types/openamer'

import { RING_STEPS } from './constants'
import { clamp, hash, nodeRadius, radiusForRecency } from './geometry'
import { formatDate } from './text'
import { computeRecency, recForRatio } from './time-axis'
import type { Ring, SimLink, SimNode } from './types'

// Everything one layout pass hands back to the view: the simulated nodes indexed for
// O(1) lookup, the resolved links, the dated rings, and the live force machine so the
// caller can stop it when the graph is replaced.
export interface BuiltSim {
  byId: Map<string, SimNode>
  links: SimLink[]
  nodes: SimNode[]
  rings: Ring[]
  sim: Simulation<SimNode, SimLink>
}

const DAY_SECONDS = 86_400

// How many nodes one ignite burst carries. Enough that a band arrives as a few
// clustered pops; few enough that it never reads as an all-at-once flood.
const BURST_SIZE = 5

// The disk is measured in FIXED ring units, never in data: the empty core and every
// band keep the canonical 5-ring size forever, so more history grows the disk OUTWARD
// (one more ring) instead of thinning the same space. fitViewport caps the camera at
// that reference extent, which makes this world size a constant screen size too.
const CORE_RADIUS = radiusForRecency(recForRatio(0))
const BAND_WIDTH = (radiusForRecency(recForRatio(1)) - CORE_RADIUS) / RING_STEPS
const ringRadiusAt = (ringIndex: number): number => CORE_RADIUS + ringIndex * BAND_WIDTH

// Where inside a ring's annulus a node rests: biased to the middle of the band
// (0.15–0.85 of it) so the star sits visibly *within* its date ring instead of beading
// on the outline. Seeded from the node id, so a remount never reshuffles the map.
const bandedRadius = (ringIndex: number, id: string): number => {
  const outer = ringRadiusAt(ringIndex)
  const inner = ringIndex > 0 ? ringRadiusAt(ringIndex - 1) : CORE_RADIUS - BAND_WIDTH * 0.5
  const spread = (hash(id) % 1000) / 1000

  return outer - (0.15 + 0.7 * spread) * (outer - inner)
}

type IntervalKind = 'day' | 'month'

interface Interval {
  kind: IntervalKind
  step: number
}

// Candidate calendar intervals, finest → coarsest, keeping the in-between rungs
// (2-day, bi-weekly, 2/3/6-month). Without them the picker jumps from "one ring per
// week" straight to "one ring per month" and loses the ~5-ring pacing that makes the
// play-through read smoothly.
const INTERVALS: Interval[] = [
  { kind: 'day', step: 1 },
  { kind: 'day', step: 2 },
  { kind: 'day', step: 7 },
  { kind: 'day', step: 14 },
  { kind: 'month', step: 1 },
  { kind: 'month', step: 2 },
  { kind: 'month', step: 3 },
  { kind: 'month', step: 6 },
  { kind: 'month', step: 12 }
]

// Floor a timestamp onto the start of its interval — the value that decides which
// nodes end up sharing a ring.
function intervalStart(ts: number, { kind, step }: Interval): number {
  if (kind === 'day') {
    const span = step * DAY_SECONDS

    return Math.floor(ts / span) * span
  }

  const date = new Date(ts * 1000)
  date.setUTCHours(0, 0, 0, 0)
  // Month steps count in ABSOLUTE months, so a 3-month ring lands on Jan/Apr/Jul/Oct in
  // every year instead of drifting with the graph's first timestamp.
  const monthIndex = Math.floor((date.getUTCFullYear() * 12 + date.getUTCMonth()) / step) * step
  date.setUTCFullYear(Math.floor(monthIndex / 12), monthIndex % 12, 1)

  return Math.floor(date.getTime() / 1000)
}

// Only intervals that actually carry a node may become rings — an empty week must not
// leave a hole in the disk.
const filledStarts = (stamps: number[], interval: Interval): number[] =>
  [...new Set(stamps.map(ts => intervalStart(ts, interval)))].sort((a, b) => a - b)

// Ring-count heuristic in the spirit of D3's "nice ticks": aim for a count that grows
// ~log2 with the span (floored at 5, below which the steps between rings get big and
// abrupt), then take the calendar interval whose populated count lands nearest to it.
// Overshooting costs a half penalty, so a tie settles on the finer interval — a slightly
// denser disk beats one that arrives in coarse jumps.
function pickInterval(stamps: number[], spanDays: number): Interval {
  const wanted = clamp(Math.round(4 + Math.log2(Math.max(1, spanDays / 60))), 5, 12)
  let chosen = INTERVALS[0]!
  let bestCost = Infinity

  for (const interval of INTERVALS) {
    const count = filledStarts(stamps, interval).length

    if (!count) {
      continue
    }

    const cost = Math.abs(count - wanted) + (count > wanted ? 0.5 : 0)

    if (cost < bestCost) {
      bestCost = cost
      chosen = interval
    }
  }

  return chosen
}

function intervalLabel(ts: number, { kind, step }: Interval): string {
  if (kind === 'day') {
    return formatDate(ts)
  }

  try {
    const date = new Date(ts * 1000)

    return step >= 12
      ? String(date.getUTCFullYear())
      : date.toLocaleDateString(undefined, { month: 'short', timeZone: 'UTC', year: 'numeric' })
  } catch {
    return formatDate(ts)
  }
}

// The three questions the simulation asks of a layout, plus the rings it draws. Kept
// as closures over one plan object so the dated and undated paths are interchangeable
// from buildSimulation's point of view.
interface RingPlan {
  // Reveal coordinate (0–1) a node ignites at, staggered within its band.
  igniteAt: (n: StarmapNode) => number
  // World radius a node is drawn at, inside its band.
  radiusOf: (n: StarmapNode) => number
  // Which ring a node belongs to — the ring it ignites behind.
  ringOf: (n: StarmapNode) => number
  rings: Ring[]
}

// Fallback for a graph we cannot date (no span at all, or a single instant): evenly
// stepped unlabeled rings and the plain linear recency mapping, so an undated map still
// builds up and nothing regresses.
function uniformPlan(
  recById: Map<string, number>,
  minTs: null | number,
  maxTs: null | number,
  timed: boolean
): RingPlan {
  const rings: Ring[] = Array.from({ length: RING_STEPS + 1 }, (_, i) => ({
    label:
      timed && minTs !== null && maxTs !== null
        ? formatDate(Math.round(minTs + (maxTs - minTs) * (i / RING_STEPS)))
        : null,
    r: ringRadiusAt(i),
    ratio: recForRatio(i / RING_STEPS)
  }))

  // First ring whose reveal coordinate has been reached — the same "cap" rule the dated
  // path uses, so both agree on what a band is.
  const capRingFor = (rec: number): number => {
    for (let i = 0; i < rings.length; i += 1) {
      if ((rings[i]?.ratio ?? 1) >= rec - 1e-3) {
        return i
      }
    }

    return rings.length - 1
  }

  return {
    igniteAt: n => recById.get(n.id) ?? 0,
    radiusOf: n => radiusForRecency(recById.get(n.id) ?? 0),
    ringOf: n => capRingFor(recById.get(n.id) ?? 0),
    rings
  }
}

// The dated layout: one equal-width ring per POPULATED calendar interval. A ring's nodes
// fan out across the band beneath it by angle, and ignite staggered across that same
// band so the ring fills in over its own slice of time.
function datedPlan(
  graph: StarmapGraph,
  recById: Map<string, number>,
  minTs: null | number,
  maxTs: null | number,
  timed: boolean
): RingPlan {
  const stamps = graph.nodes.map(n => Number(n.timestamp)).filter(Number.isFinite)

  if (!(timed && minTs !== null && maxTs !== null && maxTs > minTs && stamps.length)) {
    return uniformPlan(recById, minTs, maxTs, timed)
  }

  const spanDays = (maxTs - minTs) / DAY_SECONDS
  const interval = pickInterval(stamps, spanDays)
  const ringStarts = filledStarts(stamps, interval)

  // A single bucket is not a timeline: one ring cannot pace a build-up.
  if (ringStarts.length < 2) {
    return uniformPlan(recById, minTs, maxTs, timed)
  }

  const ringOfStart = new Map(ringStarts.map((start, i) => [start, i]))
  // Reveal pacing is per RING — one even step each, matching the equal-width bands.
  // Pacing by raw time instead decouples a ring from the nodes it holds: one busy month
  // and the ring appears several bands ahead of the stars that belong to it. Only the
  // PACING is even; the labels stay real dates.
  const lastRing = Math.max(1, ringStarts.length - 1)

  const rings: Ring[] = ringStarts.map((start, i) => ({
    label: intervalLabel(start, interval),
    r: ringRadiusAt(i),
    ratio: recForRatio(i / lastRing)
  }))

  // A node's ring is its interval. Undated stragglers inside an otherwise dated graph
  // fall onto the newest ring so they still appear instead of silently vanishing.
  const ringOf = (n: StarmapNode): number => {
    const ts = Number(n.timestamp)

    if (!Number.isFinite(ts)) {
      return ringStarts.length - 1
    }

    return ringOfStart.get(intervalStart(ts, interval)) ?? ringStarts.length - 1
  }

  // Group the nodes per ring once, so the ignite pass below walks each band alone.
  const groups: StarmapNode[][] = ringStarts.map(() => [])

  for (const n of graph.nodes) {
    groups[ringOf(n)]!.push(n)
  }

  const timeOf = (n: StarmapNode): number => (Number.isFinite(Number(n.timestamp)) ? Number(n.timestamp) : Infinity)
  const igniteByNode = new Map<string, number>()

  groups.forEach((group, i) => {
    group.sort((a, b) => (timeOf(a) === timeOf(b) ? a.id.localeCompare(b.id) : timeOf(a) - timeOf(b)))

    const hi = rings[i]!.ratio
    const lo = i > 0 ? rings[i - 1]!.ratio : 0
    const size = group.length

    // Fire in BURSTS of ~BURST_SIZE instead of one node at a time. The group is already
    // in time order, so slicing it into a few sub-bursts preserves the real sequence
    // while giving each slice one shared ignite moment; the hair of jitter keeps a burst
    // from looking mechanical. Each burst lands inside the band, never past its end.
    const bursts = Math.max(1, Math.round(size / BURST_SIZE))

    group.forEach((n, k) => {
      const burst = Math.min(bursts - 1, Math.floor((k / size) * bursts))
      const jitter = ((hash(n.id) % 100) / 100 - 0.5) * (0.5 / bursts)
      const progress = clamp((burst + 1) / bursts + jitter, 0.02, 1)
      igniteByNode.set(n.id, lo + progress * (hi - lo))
    })
  })

  return {
    igniteAt: n => igniteByNode.get(n.id) ?? 0,
    radiusOf: n => bandedRadius(ringOf(n), n.id),
    ringOf,
    rings
  }
}

// Assemble the radial time map. Distance from the core encodes the node's date interval
// — the radial force dominates, while charge and collide only spread neighbours around
// their own ring — so the disk is a date axis you can read at a glance.
export function buildSimulation(graph: StarmapGraph, onTick: () => void): BuiltSim {
  const { maxTs, minTs, rec: recById, timed } = computeRecency(graph.nodes)
  const plan = datedPlan(graph, recById, minTs, maxTs, timed)

  const nodes: SimNode[] = graph.nodes.map(n => {
    const rec = plan.igniteAt(n)
    const tr = plan.radiusOf(n)
    const outerRingIndex = plan.ringOf(n)
    // Angle comes from the same id hash as the radius: stable across mounts, and
    // unrelated to time, so a burst fans around its ring instead of stacking on it.
    const angle = ((hash(n.id) % 3600) / 3600) * Math.PI * 2

    return { ...n, outerRingIndex, rec, tr, vx: 0, vy: 0, x: Math.cos(angle) * tr, y: Math.sin(angle) * tr }
  })

  const byId = new Map(nodes.map(n => [n.id, n]))

  // Only edges whose ends both survived as nodes can be simulated; a dangling id would
  // make forceLink resolve to undefined and throw on the first tick.
  const links: SimLink[] = graph.edges
    .filter(edge => byId.has(edge.source) && byId.has(edge.target))
    .map(edge => ({ source: edge.source, target: edge.target }))

  const sim = forceSimulation(nodes)
    .alphaDecay(0.05)
    .velocityDecay(0.62)
    .force('charge', forceManyBody<SimNode>().strength(-12))
    .force(
      'link',
      forceLink<SimNode, SimLink>(links)
        .id(n => n.id)
        .distance(26)
        .strength(0.06)
    )
    .force(
      'collide',
      forceCollide<SimNode>()
        .radius(n => nodeRadius(n) + 2)
        .iterations(2)
    )
    .force('radial', forceRadial<SimNode>(n => (n as SimNode).tr, 0, 0).strength(0.92))
    .on('tick', onTick)

  return { byId, links, nodes, rings: plan.rings, sim }
}
