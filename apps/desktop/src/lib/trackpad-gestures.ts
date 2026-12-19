// Gesture primitives shared by the canvas and DOM surfaces.
//
// Chromium/Electron on macOS quirk: pinch-zoom and "smart zoom" both reach us as
// `wheel` events with `ctrlKey` set synthetically — the DOM has no dedicated
// event for either. Deltas are what tell them apart:
//   - pinch-to-zoom: ctrlKey + a non-zero delta
//   - smart zoom:    ctrlKey + both deltas zero   (two-finger double-tap)
// A plain two-finger scroll keeps ctrlKey === false. Owning that trivia in one
// place stops every zoom/pan surface from re-deriving it — and from getting it
// wrong, which reads a smart zoom as a zoom-in.

export interface WheelLike {
  ctrlKey: boolean
  deltaX: number
  deltaY: number
}

/** macOS "smart zoom" (two-finger double-tap): a ctrl-wheel that carries no delta. */
export function isSmartZoomWheel(e: WheelLike): boolean {
  return e.ctrlKey && e.deltaX === 0 && e.deltaY === 0
}

/** Pinch-to-zoom, or ctrl + mouse wheel: a ctrl-wheel that carries a delta. */
export function isPinchZoomWheel(e: WheelLike): boolean {
  return e.ctrlKey && (e.deltaX !== 0 || e.deltaY !== 0)
}

export const DOUBLE_TAP_MS = 300

/**
 * Double-tap detector for surfaces where a native `dblclick` may never arrive
 * (a trackpad with tap-to-click switched off, say). Feed it one call per
 * discrete tap: it reports true when two taps land within `thresholdMs`, then
 * clears its memory so a third tap begins a fresh pair.
 */
export function createDoubleTapDetector(thresholdMs: number = DOUBLE_TAP_MS): (now?: number) => boolean {
  let previousTapAt = 0

  return (now: number = Date.now()): boolean => {
    if (now - previousTapAt < thresholdMs) {
      previousTapAt = 0

      return true
    }

    previousTapAt = now

    return false
  }
}
