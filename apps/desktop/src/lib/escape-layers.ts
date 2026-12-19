/**
 * A single ordering for Escape across the app's transient window-level layers.
 *
 * Narrow-pane reveal, layout edit mode, the zone editor and full-page overlays
 * each bind their own `window` `keydown` handler for Escape. With no shared order
 * one Escape press hit all of them at once — closing a pinned pane *and* leaving
 * edit mode, or dismissing an overlay *and* the pane underneath. Radix dialogs
 * already call stopPropagation / preventDefault, so this ordering only governs
 * the app's own handlers.
 *
 * What a layer handler owes the contract:
 *   1. do nothing if `event.defaultPrevented` — a propagation-stopping layer
 *      above it (a Radix dialog) already handled the key;
 *   2. do nothing unless `isTopEscapeLayer(myPriority)` — something above is open;
 *   3. otherwise act, and `event.preventDefault()`.
 *
 * A layer registers (through `pushEscapeLayer`) only while it is actually open.
 */

// Larger means closer to the user. The gaps are intentional: new layers can be
// slotted in later without renumbering the existing ones.
export const ESCAPE_PRIORITY = {
  narrowOverlay: 10,
  layoutEdit: 20,
  zoneEditor: 30,
  overlay: 40,
  // An in-flight pane drag: Escape means "abort this drag" and must not also
  // exit edit mode or close the overlay the drag began over. Registered only for
  // the drag's few-hundred-millisecond lifetime (drag-session.ts).
  drag: 50
} as const

// Keyed by an opaque token rather than the priority, so two layers of equal
// priority both stay registered and both release independently.
const openLayers = new Map<symbol, number>()

/** Mark a layer as open. Call the returned function when it closes. */
export function pushEscapeLayer(priority: number): () => void {
  const token = Symbol('escape-layer')

  openLayers.set(token, priority)

  return () => {
    openLayers.delete(token)
  }
}

/** True when no open layer outranks `priority`, meaning its handler should act. */
export function isTopEscapeLayer(priority: number): boolean {
  for (const openPriority of openLayers.values()) {
    if (openPriority > priority) {
      return false
    }
  }

  return true
}
