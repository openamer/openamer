/**
 * The single source of truth for how a horizontal drag-to-reorder strip feels:
 * profile rail squares, pane tab chips, and anything added later. Every reorder
 * surface reads the same way —
 *
 *  - the item being dragged jumps from slot to slot on the snappier drag
 *    transition instead of floating smoothly under the pointer,
 *  - the neighbours it displaces spring out of the way on the slower rail
 *    transition,
 *  - both share the easeOutBack overshoot so nothing looks mismatched,
 *  - a selection tick fires per slot crossing and a success pulse on commit.
 *
 * The mechanisms differ per surface (dnd-kit on the profile rail, pointer
 * capture in the layout tree's tab strip) but the timings must not.
 */

import { triggerHaptic } from '@/lib/haptics'

/** easeOutBack: overshoots slightly, so an item lands with a small spring. */
export const REORDER_SPRING = 'cubic-bezier(0.34, 1.56, 0.64, 1)'

/** Displaced neighbours reflow on this, in both dnd-kit and CSS-string form. */
export const REORDER_RAIL_DURATION_MS = 300
export const REORDER_RAIL_TRANSITION = { duration: REORDER_RAIL_DURATION_MS, easing: REORDER_SPRING }
export const REORDER_RAIL_TRANSITION_CSS = `transform ${REORDER_RAIL_DURATION_MS}ms ${REORDER_SPRING}`

/** The held item hops between slots on this — deliberately quicker than the rail. */
export const REORDER_DRAG_TRANSITION_CSS = `transform 200ms ${REORDER_SPRING}`

/** Fired whenever the drag crosses into a different slot. */
export const reorderStepHaptic = () => triggerHaptic('selection')

/** Fired once, when a reorder is committed. */
export const reorderCommitHaptic = () => triggerHaptic('success')
