/**
 * The "where may it stand" layer of the pet's wander. It measures the live DOM for
 * walkable surfaces and answers pure questions about them, kept apart from the
 * decision logic (`roam-behavior.ts`) and the RAF/DOM loop (`use-pet-roam.ts`) so
 * that loop reads as motion rather than layout, and so the pure predicates below
 * (`overlapsX`, `resolveLedge`, `groundTop`) stay unit-testable without a DOM.
 */

import { TITLEBAR_HEIGHT } from '@/app/shell/titlebar'

/**
 * A horizontal surface the pet can stand and walk on. `y` is the surface line
 * (where the pet's feet rest); `left`/`right` bound the pet's top-left x so the
 * whole sprite stays on the ledge.
 */
export interface Ledge {
  y: number
  left: number
  right: number
}

/** Live viewport in CSS px, with the same fallbacks the layout engine assumes before first paint. */
interface Viewport {
  height: number
  width: number
}

// Elements the pet can perch on top of, measured fresh each beat. The bottom floor
// is always a ledge; these add the app furniture it can climb onto (the composer,
// the profile rail). Adding a `data-slot` here grows the playground.
const PERCH_SELECTORS = ['[data-slot="composer-surface"]', '[data-slot="profile-rail"]']

// A full-width bar pinned to the window bottom (the status bar). When present the
// pet walks along its TOP edge instead of the window edge, so it stands on the bar
// rather than covering it.
const FLOOR_BAR_SELECTOR = '[data-slot="statusbar"]'

// Sprites carry a few px of transparent padding under the feet; sink the pet by this
// much so the visible feet meet the surface instead of hovering above it.
const FEET_DROP_PX = 4

// Snap distance: how close the feet must be to count as "on this ledge".
export const GROUND_EPS = 2

// Slack on either side of the pet's walkable x-range. Absorbs subpixel layout noise
// when it steps between adjacent columns, and keeps a perch from being counted when
// barely wider than the sprite.
const EDGE_SLACK_PX = 2

// A perch closer than this to the window floor gives the pet nowhere to fall from,
// and one shorter than this has no room for the sprite above its top edge — both
// read as glitches, so they are not offered as ledges at all.
const FLOOR_PROXIMITY_PX = 8
const MIN_PERCH_HEIGHT_PX = 12

function viewport(): Viewport {
  return { height: window.innerHeight || 600, width: window.innerWidth || 800 }
}

/** The y a pet of height `petH` rests at when standing on `ledge`. */
export function groundTop(ledge: Ledge, petH: number): number {
  return ledge.y - petH + FEET_DROP_PX
}

/**
 * Do the pet's walkable x-ranges on two ledges overlap enough to step across?
 * (Pure — the wander uses it to find hop-reachable neighbours.)
 */
export function overlapsX(from: Ledge, to: Ledge): boolean {
  return Math.min(from.right, to.right) > Math.max(from.left, to.left) + EDGE_SLACK_PX
}

/**
 * The highest surface at or below the pet's feet under its current x — i.e. what it
 * is standing on, or what it would fall onto. Pure; falls back to the floor (always
 * `ledges[0]`) if the pet is somehow below everything.
 */
export function resolveLedge(ledges: Ledge[], x: number, y: number, petH: number): Ledge {
  const bottom = y + petH
  let best: Ledge | null = null

  for (const ledge of ledges) {
    if (!coversX(ledge, x) || ledge.y < bottom - GROUND_EPS) {
      continue
    }

    // Strict `<` keeps the first of two surfaces at the same height, so the floor
    // wins ties against a perch drawn at the same line.
    if (!best || ledge.y < best.y) {
      best = ledge
    }
  }

  return best ?? ledges[0]!
}

/**
 * `x` is the sprite's top-left corner, so the 2px slack on each side absorbs
 * subpixel layout noise when the pet steps between adjacent columns.
 */
function coversX(ledge: Ledge, x: number): boolean {
  return x >= ledge.left - EDGE_SLACK_PX && x <= ledge.right + EDGE_SLACK_PX
}

/**
 * The bottom ground line: the top of the status bar when it is pinned full-width
 * across the window bottom, otherwise the window edge.
 */
function floorLine(view: Viewport, petH: number): number {
  const bar = document.querySelector(FLOOR_BAR_SELECTOR)

  if (bar) {
    const rect = bar.getBoundingClientRect()

    if (rect.width >= view.width * 0.5 && view.height - rect.bottom < 4 && rect.top - petH >= 0) {
      return rect.top
    }
  }

  return view.height
}

/**
 * The perch a single element offers, or null when it is unusable — too narrow for
 * the sprite, no headroom above, off-screen, or flush with the floor.
 */
function perchOf(el: Element, view: Viewport, petW: number, petH: number): Ledge | null {
  const rect = el.getBoundingClientRect()
  const left = Math.max(0, rect.left)
  const right = Math.min(view.width - petW, rect.right - petW)

  if (
    right <= left + EDGE_SLACK_PX ||
    rect.top - petH < 0 ||
    rect.top > view.height - FLOOR_PROXIMITY_PX ||
    view.height - rect.top < MIN_PERCH_HEIGHT_PX
  ) {
    return null
  }

  return { left, right, y: rect.top }
}

/** Snapshot the walkable surfaces right now: the bottom floor plus any on-screen
 *  perch element with room above it for the pet to stand. */
export function snapshotLedges(petW: number, petH: number): Ledge[] {
  const view = viewport()
  const ledges: Ledge[] = [{ left: 0, right: Math.max(0, view.width - petW), y: floorLine(view, petH) }]

  for (const selector of PERCH_SELECTORS) {
    const el = document.querySelector(selector)

    if (!el) {
      continue
    }

    const perch = perchOf(el, view, petW, petH)

    if (perch) {
      ledges.push(perch)
    }
  }

  return ledges
}

/**
 * While a full-screen route overlay is up it is the only walkable surface: a single
 * ledge at the overlay card's bottom inner edge. The card uses `OverlayView`'s equal
 * inset on every side — `titlebar-height + padding` — so we derive it instead of
 * measuring, which keeps the pet in place while the overlay animates in.
 */
export function overlayLedge(petW: number): Ledge {
  const view = viewport()
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  const inset = TITLEBAR_HEIGHT + (view.width >= 640 ? 0.875 : 0.625) * rem

  return { left: inset, right: Math.max(0, view.width - inset - petW), y: view.height - inset }
}
