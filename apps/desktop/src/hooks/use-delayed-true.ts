import { useEffect, useState } from 'react'

/** Long enough to skip a fast operation, short enough to feel immediate. */
const DEFAULT_DELAY_MS = 180

/**
 * True only once `active` has stayed true continuously for `delayMs`, and false
 * again the instant it goes false -- so a gated skeleton disappears with the work
 * instead of outliving it.
 *
 * The delay exists to prevent a one-frame flash: a fast operation leaves the area
 * blank for a window too short to perceive, and the skeleton shows only when the
 * load is genuinely slow. Restarting the timer on every change is what
 * "continuously" means here.
 */
export function useDelayedTrue(active: boolean, delayMs = DEFAULT_DELAY_MS): boolean {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!active) {
      setShown(false)

      return
    }

    const handle = window.setTimeout(() => setShown(true), delayMs)

    return () => window.clearTimeout(handle)
  }, [active, delayMs])

  return shown
}
