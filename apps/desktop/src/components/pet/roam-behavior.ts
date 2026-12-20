/**
 * The "what to do next" layer of the floating pet's wander, split from both the
 * geometry (`roam-geometry.ts`) and the animation loop (`use-pet-roam.ts`) so the
 * roam's rhythm is tunable in one place and unit-testable — every entry point
 * takes an injectable `rng`.
 *
 * Two rules do the heavy lifting, both taken from the ambient-character playbook
 * (GameAIPro ch.36 "Breathing Life into Your Background Characters", plus the
 * usual idle/wander state machines):
 *
 *  1. Loaf, don't pace. A background character that re-picks a destination on
 *     every beat reads as nervous. Resting is what a beat does by default and
 *     movement is the exception (`REST_CHANCE`).
 *  2. Memoryless dwell times. Uniform pauses feel metronomic, so rest length is
 *     drawn from an exponential distribution: many short loafs, the odd long
 *     one, and no cadence a viewer could learn (`dwellMs` / `PAUSE_DWELL`).
 */

import type { Ledge } from './roam-geometry'

export type Rng = () => number

/** What the pet does once a rest beat runs out. */
export type RoamMove = 'rest' | 'stroll' | 'hop'

export interface DwellRange {
  /** Mean of the exponential draw — the "typical" rest length. */
  meanMs: number
  /** Floor, so a near-zero draw never produces a jittery micro-pause. */
  minMs: number
  /** Ceiling, so a fat-tail draw (or a throttled tab) can't freeze the pet. */
  maxMs: number
}

// Rest length between beats: mostly short loafs, now and then a long one.
export const PAUSE_DWELL: DwellRange = { maxMs: 13000, meanMs: 4200, minMs: 1500 }

// Most beats just keep loafing; a critter that re-walks every beat looks nervous.
export const REST_CHANCE = 0.62

// When the beat does move: hop to another ledge, or stroll the current one.
export const HOP_CHANCE = 0.2

// A stroll has to cover ground rather than shuffle — at least this share of the
// ledge, or this many px, whichever is larger, capped by the room there is.
const STROLL_MIN_FRACTION = 0.45
const STROLL_MIN_PX = 110

// Favour the roomier side so the pet crosses the app instead of pacing one spot;
// the long tail of the coin still lets it double back now and then.
const STROLL_TOWARD_ROOM = 0.85

/**
 * Exponential (memoryless) dwell time inside `[minMs, maxMs]`. rng→0 collapses to
 * `minMs`, rng→1 saturates at `maxMs`, and in between the value is
 * `-ln(u)·meanMs`, so short rests dominate while long loafs stay rare-but-possible.
 */
export function dwellMs({ meanMs, minMs, maxMs }: DwellRange, rng: Rng = Math.random): number {
  // 1 - rng() maps [0,1) onto (0,1], which is what keeps the log finite.
  const u = 1 - rng()

  return Math.min(maxMs, Math.max(minMs, -Math.log(u) * meanMs))
}

/**
 * Resolve one beat: rest (the common answer), or — when the pet really is going
 * to move — a hop to a reachable ledge if one exists and the dice agree,
 * otherwise a stroll on the current ledge. `canHop` is false when no neighbouring
 * surface overlaps, which keeps the pet from "hopping" in place.
 */
export function chooseMove(canHop: boolean, rng: Rng = Math.random): RoamMove {
  if (rng() < REST_CHANCE) {
    return 'rest'
  }

  return canHop && rng() < HOP_CHANCE ? 'hop' : 'stroll'
}

/**
 * An absolute x on `ledge` that actually goes somewhere: lean toward the side
 * with more room and guarantee a decent minimum travel, so the pet crosses the
 * app instead of shuffling on the spot.
 */
export function pickStrollTarget(ledge: Ledge, fromX: number, rng: Rng = Math.random): number {
  const span = ledge.right - ledge.left

  // A ledge this short has no meaningful interior to cross.
  if (span <= 4) {
    return ledge.left
  }

  const roomLeft = fromX - ledge.left
  const roomRight = ledge.right - fromX
  // The roomier side is taken by default; the 15% tail of the coin still sends
  // the pet the other way, which is what keeps the walk from looking mechanical.
  const goRight = rng() < STROLL_TOWARD_ROOM === (roomRight >= roomLeft)
  const room = Math.max(0, goRight ? roomRight : roomLeft)
  const minDist = Math.min(room, Math.max(span * STROLL_MIN_FRACTION, STROLL_MIN_PX))
  const dist = minDist + rng() * Math.max(0, room - minDist)

  return goRight ? fromX + dist : fromX - dist
}
