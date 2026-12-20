/**
 * Grid → tree bridge. A FancyZones grid whose zones come from recursive guillotine
 * cuts (every FancyZones template, and nearly every practical layout) maps exactly
 * onto our runtime `LayoutNode` tree: each full-length cut line becomes a split,
 * weighted by the cut positions. Grids that are not guillotine-decomposable
 * (interlocking pinwheels) yield null, and the editor then disables Save with an
 * explanation instead of writing a tree it cannot represent.
 */

import type { GridLayout, GridZone } from './grid-model'
import { modelToZones } from './grid-model'
import { group, type LayoutNode, normalize, split } from './model'

/**
 * Interior cut lines on one axis: every zone edge in the sorted coordinate list
 * except the outermost two, which are the grid's own bounds rather than cuts.
 */
function interiorLines(zones: GridZone[], axis: 'x' | 'y'): number[] {
  const coords = new Set(zones.flatMap(z => (axis === 'x' ? [z.left, z.right] : [z.top, z.bottom])))

  return [...coords].sort((a, b) => a - b).slice(1, -1)
}

/**
 * A line is only a legal guillotine cut when no zone straddles it — every zone must
 * fall wholly on one side, or the two halves would not be independent subtrees.
 */
function isGuillotineLine(zones: GridZone[], axis: 'x' | 'y', at: number): boolean {
  return zones.every(zone => (axis === 'x' ? zone.right <= at || zone.left >= at : zone.bottom <= at || zone.top >= at))
}

/**
 * Recursively cut the zone set. All legal cuts on an axis are consumed at once, so
 * "three columns" becomes one flat three-child split instead of nested pairs — that
 * keeps the resulting tree as shallow as the grid actually is.
 */
function decompose(zones: GridZone[], assignPane: (zoneIndex: number) => string[]): LayoutNode | null {
  if (zones.length === 1) {
    // A zone nobody claimed becomes an EMPTY group: an editor-authored drop target
    // that survives until the first structural op prunes it (`normalize`).
    return group(assignPane(zones[0].index))
  }

  for (const axis of ['x', 'y'] as const) {
    const cuts = interiorLines(zones, axis).filter(at => isGuillotineLine(zones, axis, at))

    if (cuts.length === 0) {
      continue
    }

    const start = Math.min(...zones.map(z => (axis === 'x' ? z.left : z.top)))
    const end = Math.max(...zones.map(z => (axis === 'x' ? z.right : z.bottom)))
    const lines = [start, ...cuts, end]
    const children: LayoutNode[] = []
    const weights: number[] = []

    for (let i = 0; i < lines.length - 1; i++) {
      const lo = lines[i]
      const hi = lines[i + 1]

      const slice = zones.filter(zone =>
        axis === 'x' ? zone.left >= lo && zone.right <= hi : zone.top >= lo && zone.bottom <= hi
      )

      if (slice.length === 0) {
        continue
      }

      const child = decompose(slice, assignPane)

      if (child) {
        children.push(child)
        // Weight by cut distance, not by zone count: the split has to reproduce the
        // pixel proportions the user drew, or panes jump when the grid becomes a tree.
        weights.push(hi - lo)
      }
    }

    if (children.length === 0) {
      return null
    }

    if (children.length === 1) {
      return children[0]
    }

    return split(axis === 'x' ? 'row' : 'column', children, weights)
  }

  // No full-length line on either axis: the zones interlock, so there is no cut order
  // that reproduces them as a tree.
  return null
}

export type PanePlacementHint = 'main' | 'left' | 'right' | 'top' | 'bottom'

export interface PlacedPane {
  id: string
  placement?: PanePlacementHint
}

// Zone coordinates run 0..MULTIPLIER, so the middle of the canvas is MULTIPLIER / 2.
const CENTER = 5000

/** A zone reduced to the three numbers the assignment logic reasons about. */
interface ZoneGeometry {
  index: number
  area: number
  cx: number
  cy: number
}

/** Score and eligibility for one placement hint. */
interface RoleRule {
  accept: (g: ZoneGeometry) => boolean
  score: (g: ZoneGeometry) => number
}

/**
 * An unhinted pane is scored like `main` but must not re-anchor the `main` role — so
 * it claims through its own slot instead of borrowing the `main` one.
 */
type RoleSlot = PanePlacementHint | '_'

// The area term is scaled by 1e8 so it only breaks ties between zones that sit the
// same distance from centre; side membership itself is decided by the 5000 midline.
const SIDE_SCORE = {
  left: { accept: (g: ZoneGeometry) => g.cx < CENTER, score: (g: ZoneGeometry) => CENTER - g.cx + g.area / 1e8 },
  right: { accept: (g: ZoneGeometry) => g.cx > CENTER, score: (g: ZoneGeometry) => g.cx - CENTER + g.area / 1e8 },
  top: { accept: (g: ZoneGeometry) => g.cy < CENTER, score: (g: ZoneGeometry) => CENTER - g.cy + g.area / 1e8 },
  bottom: { accept: (g: ZoneGeometry) => g.cy > CENTER, score: (g: ZoneGeometry) => g.cy - CENTER + g.area / 1e8 }
} satisfies Record<Exclude<PanePlacementHint, 'main'>, RoleRule>

const ROLES: Record<PanePlacementHint, RoleRule> = {
  main: { accept: () => true, score: g => g.area },
  ...SIDE_SCORE
}

/**
 * Semantic zone assignment: panes claim zones by ROLE, matched on geometry. `main`
 * takes the largest zone; `left`/`right`/`top`/`bottom` only take zones whose centroid
 * actually sits on that side. A hinted pane with no acceptable zone left STACKS with
 * its role-mates (or with main) rather than squatting in an arbitrary cell; unhinted
 * panes fill whatever remains, biggest first; leftover zones stay empty.
 */
function assignZones(zones: GridZone[], panes: PlacedPane[]): Map<number, string[]> {
  const geometry: ZoneGeometry[] = zones.map(z => ({
    index: z.index,
    area: (z.right - z.left) * (z.bottom - z.top),
    cx: (z.left + z.right) / 2,
    cy: (z.top + z.bottom) / 2
  }))

  const remaining = new Map(geometry.map(g => [g.index, g]))
  const assignments = new Map<number, string[]>()
  // Where each role actually landed, so later panes of the same role can join it.
  const roleHome = new Map<string, number>()

  const claim = (pane: PlacedPane, role: RoleSlot) => {
    const rule = role === '_' ? ROLES.main : ROLES[role]
    let best: ZoneGeometry | null = null

    for (const g of remaining.values()) {
      if (rule.accept(g) && (!best || rule.score(g) > rule.score(best))) {
        best = g
      }
    }

    if (best) {
      remaining.delete(best.index)
      assignments.set(best.index, [pane.id])
      roleHome.set(role, best.index)

      // The first zone anyone claims also becomes the stack home for panes that find
      // nowhere of their own.
      if (role === 'main' || !roleHome.has('main')) {
        roleHome.set('main', roleHome.get('main') ?? best.index)
      }

      return
    }

    // Nothing acceptable left: stack with the role's own home, else with main, else on
    // the most recently claimed zone. A pane is never silently dropped.
    const home = roleHome.get(role) ?? roleHome.get('main') ?? [...assignments.keys()].pop()

    if (home !== undefined) {
      assignments.get(home)?.push(pane.id)
    }
  }

  // Placement priority: the anchoring `main` pane goes first so it gets the biggest
  // zone, then the sided panes, then everything unhinted.
  const rank = (p: PlacedPane) => (p.placement === 'main' ? 0 : p.placement ? 1 : 2)

  for (const pane of [...panes].sort((a, b) => rank(a) - rank(b))) {
    claim(pane, pane.placement ?? '_')
  }

  return assignments
}

/**
 * Convert a grid to a tree. Panes carry placement hints (from their contribution's
 * `data.placement`) and land in geometrically fitting zones; zones beyond the pane
 * count stay behind as EMPTY zones.
 */
export function gridToTree(gridModel: GridLayout, panes: PlacedPane[]): LayoutNode | null {
  const zones = modelToZones(gridModel)

  if (!zones || zones.length === 0 || panes.length === 0) {
    return null
  }

  const assignments = assignZones(zones, panes)
  const result = decompose(zones, zoneIndex => assignments.get(zoneIndex) ?? [])

  return result ? normalize(result) : null
}

/** True when the grid is expressible as a tree (guillotine-cuttable). */
export function gridIsTreeExpressible(gridModel: GridLayout): boolean {
  const zones = modelToZones(gridModel)

  if (!zones) {
    return false
  }

  // Probe with a fixed assignment: only the cut geometry matters for this question,
  // so which pane lands where must not influence the answer.
  const probe = decompose(zones, () => ['probe'])

  return probe !== null
}
