/**
 * Zone geometry behind the pane tree's drag/drop overlay.
 *
 * A drop target is resolved in two steps. First every zone whose rect (grown by
 * a sensitivity radius) contains the pointer becomes a candidate; if a single
 * candidate is only a near miss it is rejected, because the pointer is then
 * really in the gutter between panes. When candidates overlap, one of four
 * selection algorithms decides which of them the user meant.
 *
 * On top of that sits a small highlight state machine. Plain dragging highlights
 * whatever is under the pointer. Holding the "select many" modifier latches the
 * first hit as an anchor and then grows a rectangular block of zones from the
 * anchor to the pointer, so a single gesture can fill a whole region.
 */

// ---------------------------------------------------------------------------
// Timing
// ---------------------------------------------------------------------------

// The overlay fades in over the first window; with auto-hide enabled it is gone
// again once the flash window has fully elapsed.
export const FADE_IN_DURATION_MILLIS = 200
export const FLASH_ZONES_DURATION_MILLIS = 700

// ---------------------------------------------------------------------------
// Geometry vocabulary
// ---------------------------------------------------------------------------

/** How far outside its own rect a zone still counts as hovered. */
export const DEFAULT_SENSITIVITY_RADIUS = 20

/** Two candidate centres closer than this are treated as the same target. */
const OVERLAPPING_CENTERS_SENSITIVITY = 75

export type OverlappingZonesAlgorithm = 'Smallest' | 'Largest' | 'Positional' | 'ClosestCenter'

export interface ZoneRect {
  left: number
  top: number
  right: number
  bottom: number
}

export interface EngineZone {
  id: string
  rect: ZoneRect
}

interface Point {
  x: number
  y: number
}

const areaOf = (zone: EngineZone) =>
  Math.max(0, zone.rect.right - zone.rect.left) * Math.max(0, zone.rect.bottom - zone.rect.top)

function indexZones(zoneList: EngineZone[]): Map<string, EngineZone> {
  return new Map(zoneList.map(zone => [zone.id, zone] as const))
}

// ---------------------------------------------------------------------------
// Overlay opacity ramp
// ---------------------------------------------------------------------------

export function getAnimationAlpha(startedAtMs: number, nowMs: number, autoHide: boolean): number {
  const millis = nowMs - startedAtMs

  if (autoHide && millis > FLASH_ZONES_DURATION_MILLIS) {
    return 0
  }

  // Never return 0 here: the overlay treats 0 as "hidden", and the ramp has to
  // stay visible from the very first frame.
  return Math.min(Math.max(millis / FADE_IN_DURATION_MILLIS, 0.001), 1)
}

// ---------------------------------------------------------------------------
// Zone colours
// ---------------------------------------------------------------------------

export interface ZoneColors {
  primaryColor: string
  borderColor: string
  highlightColor: string
  numberColor: string
  /** 0..100, applied as fill alpha to BOTH primary and highlight fills. */
  highlightOpacity: number
}

/** Custom-color defaults: a near-white fill with an azure highlight. */
export const FANCYZONES_DEFAULT_COLORS: ZoneColors = {
  primaryColor: '#F5FCFF',
  borderColor: '#FFFFFF',
  highlightColor: '#008CFF',
  numberColor: '#000000',
  highlightOpacity: 50
}

/**
 * System-theme colors as design tokens: the accent drives border and highlight,
 * the editor surface is the fill, and the zone number uses the primary text
 * color — CSS light-dark picks the legible side of that, which is the job the
 * contrast helper does elsewhere.
 */
export function systemThemeZoneColors(): ZoneColors {
  return {
    primaryColor: 'var(--ui-bg-editor)',
    borderColor: 'var(--ui-accent)',
    highlightColor: 'var(--ui-accent)',
    numberColor: 'var(--ui-text-primary)',
    highlightOpacity: 50
  }
}

// ---------------------------------------------------------------------------
// Selection algorithms
// ---------------------------------------------------------------------------

/** Keep just the winner, found by folding the candidate list through `wins`. */
function pickExtreme(
  zoneIndex: Map<string, EngineZone>,
  candidates: string[],
  wins: (a: EngineZone, b: EngineZone) => boolean
): string[] {
  let best = 0

  for (let i = 1; i < candidates.length; i += 1) {
    if (wins(zoneIndex.get(candidates[i])!, zoneIndex.get(candidates[best])!)) {
      best = i
    }
  }

  return [candidates[best]]
}

/**
 * 'Positional': cut the rectangle shared by all candidates into as many bands as
 * there are candidates, then keep the band the pointer falls in. The longer side
 * of the overlap decides whether the bands run vertically or horizontally, so
 * the split follows the shape the user is dragging across.
 */
function pickByPosition(
  zoneIndex: Map<string, EngineZone>,
  candidates: string[],
  pt: Point,
  sensitivityRadius: number
): string[] {
  const growth = sensitivityRadius / 2

  const inflate = (rect: ZoneRect): ZoneRect => ({
    top: rect.top - growth,
    bottom: rect.bottom + growth,
    left: rect.left - growth,
    right: rect.right + growth
  })

  const overlap = candidates
    .map(id => inflate(zoneIndex.get(id)!.rect))
    .reduce((acc, rect) => ({
      top: Math.max(acc.top, rect.top),
      left: Math.max(acc.left, rect.left),
      bottom: Math.min(acc.bottom, rect.bottom),
      right: Math.min(acc.right, rect.right)
    }))

  // Floors of 1 keep the divisions below finite for a degenerate overlap.
  const width = Math.max(overlap.right - overlap.left, 1)
  const height = Math.max(overlap.bottom - overlap.top, 1)
  const bands = candidates.length

  const raw =
    height > width
      ? Math.floor(((pt.y - overlap.top) * bands) / height)
      : Math.floor(((pt.x - overlap.left) * bands) / width)

  return [candidates[Math.min(Math.max(raw, 0), bands - 1)]]
}

/**
 * 'ClosestCenter': the zone whose centre is nearest to the pointer wins. When two
 * centres are within the clustering tolerance the distance is meaningless (the
 * zones are stacked), so the smaller zone wins — that is the one the user can
 * actually see themselves aiming at.
 */
function pickByClosestCenter(zoneIndex: Map<string, EngineZone>, candidates: string[], pt: Point): string[] {
  const centerOf = (zone: EngineZone): Point => ({
    x: (zone.rect.right + zone.rect.left) / 2,
    y: (zone.rect.top + zone.rect.bottom) / 2
  })

  const squaredDistance = (a: Point, b: Point) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2
  const fromPointer = (zone: EngineZone) => squaredDistance(centerOf(zone), pt)

  return pickExtreme(zoneIndex, candidates, (a, b) => {
    if (squaredDistance(centerOf(a), centerOf(b)) > OVERLAPPING_CENTERS_SENSITIVITY) {
      return fromPointer(a) < fromPointer(b)
    }

    return areaOf(a) < areaOf(b)
  })
}

/**
 * True when two candidates overlap by more than the sensitivity radius on both
 * axes — i.e. the pointer could plausibly mean either one of them.
 */
function anyCandidatesOverlap(
  zoneIndex: Map<string, EngineZone>,
  candidates: string[],
  sensitivityRadius: number
): boolean {
  for (let i = 0; i < candidates.length; i += 1) {
    for (let j = i + 1; j < candidates.length; j += 1) {
      const a = zoneIndex.get(candidates[i])!.rect
      const b = zoneIndex.get(candidates[j])!.rect
      const overlapsVertically = Math.max(a.top, b.top) + sensitivityRadius < Math.min(a.bottom, b.bottom)
      const overlapsHorizontally = Math.max(a.left, b.left) + sensitivityRadius < Math.min(a.right, b.right)

      if (overlapsVertically && overlapsHorizontally) {
        return true
      }
    }
  }

  return false
}

// ---------------------------------------------------------------------------
// Entry points
// ---------------------------------------------------------------------------

/**
 * Every zone the pointer captures. Non-overlapping candidates are all returned
 * (the caller may drop into any of them); overlapping ones are reduced to the
 * single zone the chosen algorithm picks.
 */
export function zonesFromPoint(
  zoneList: EngineZone[],
  pt: Point,
  sensitivityRadius = DEFAULT_SENSITIVITY_RADIUS,
  overlappingAlgorithm: OverlappingZonesAlgorithm = 'Smallest'
): string[] {
  const zoneIndex = indexZones(zoneList)
  const candidates: string[] = []
  const strictlyInside: string[] = []

  for (const zone of zoneList) {
    const { rect } = zone

    if (
      rect.left - sensitivityRadius <= pt.x &&
      pt.x <= rect.right + sensitivityRadius &&
      rect.top - sensitivityRadius <= pt.y &&
      pt.y <= rect.bottom + sensitivityRadius
    ) {
      candidates.push(zone.id)
    }

    if (rect.left <= pt.x && pt.x < rect.right && rect.top <= pt.y && pt.y < rect.bottom) {
      strictlyInside.push(zone.id)
    }
  }

  // A lone near miss is not a hit: the pointer sits in the gap beside that zone,
  // not over it, and highlighting it would feel like a magnet.
  if (candidates.length === 1 && strictlyInside.length === 0) {
    return []
  }

  if (!anyCandidatesOverlap(zoneIndex, candidates, sensitivityRadius)) {
    return candidates
  }

  switch (overlappingAlgorithm) {
    case 'Smallest':
      return pickExtreme(zoneIndex, candidates, (a, b) => areaOf(a) < areaOf(b))

    case 'Largest':
      return pickExtreme(zoneIndex, candidates, (a, b) => areaOf(a) > areaOf(b))

    case 'Positional':
      return pickByPosition(zoneIndex, candidates, pt, sensitivityRadius)

    case 'ClosestCenter':
      return pickByClosestCenter(zoneIndex, candidates, pt)
  }
}

/** The one zone a drop would land in: nearest centre within the highlighted set. */
export function primaryZone(zoneList: EngineZone[], highlighted: string[], pt: Point): string | null {
  if (highlighted.length === 0) {
    return null
  }

  if (highlighted.length === 1) {
    return highlighted[0]
  }

  return pickByClosestCenter(indexZones(zoneList), highlighted, pt)[0] ?? highlighted[0]
}

/**
 * The rectangular block swept between an earlier and the current hit: every zone
 * of the layout that fits inside the bounding box of the two sets. This is what
 * turns "drag diagonally with the modifier held" into a filled region instead of
 * a jagged trail.
 */
export function getCombinedZoneRange(zoneList: EngineZone[], initialZones: string[], finalZones: string[]): string[] {
  const zoneIndex = indexZones(zoneList)
  const ids = [...new Set([...initialZones, ...finalZones])]
  const rects = ids.map(id => zoneIndex.get(id)?.rect).filter((rect): rect is ZoneRect => rect != null)

  if (rects.length === 0) {
    return []
  }

  const bounds = rects.reduce((acc, rect) => ({
    left: Math.min(acc.left, rect.left),
    top: Math.min(acc.top, rect.top),
    right: Math.max(acc.right, rect.right),
    bottom: Math.max(acc.bottom, rect.bottom)
  }))

  return zoneList
    .filter(
      zone =>
        bounds.left <= zone.rect.left &&
        zone.rect.right <= bounds.right &&
        bounds.top <= zone.rect.top &&
        zone.rect.bottom <= bounds.bottom
    )
    .map(zone => zone.id)
}

// ---------------------------------------------------------------------------
// Highlight state machine
// ---------------------------------------------------------------------------

export class HighlightedZones {
  private current: string[] = []
  private anchor: string[] = []

  zones(): readonly string[] {
    return this.current
  }

  empty(): boolean {
    return this.current.length === 0
  }

  /** Returns true when the highlight set changed. */
  update(zoneList: EngineZone[], point: Point, selectManyZones: boolean): boolean {
    let next = zonesFromPoint(zoneList, point)

    if (selectManyZones) {
      if (this.anchor.length === 0) {
        // First hit of the gesture: remember it so later positions can sweep a
        // block out from here.
        this.anchor = next
      } else {
        next = getCombinedZoneRange(zoneList, this.anchor, next)
      }
    } else {
      this.anchor = []
    }

    const changed = next.length !== this.current.length || next.some((id, i) => id !== this.current[i])

    this.current = next

    return changed
  }

  reset(): void {
    this.current = []
    this.anchor = []
  }
}
