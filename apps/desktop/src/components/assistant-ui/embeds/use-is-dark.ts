import { useEffect, useState } from 'react'

import { useThemeEpoch } from '@/hooks/use-theme-epoch'

/** The class `themes/context.tsx` puts on <html> while a dark theme is active. */
const DARK_CLASS = 'dark'

/** The app's theme decides this, not the OS media query -- reading the class is
 *  the only way to stay in step with a theme the user picked. */
function isDarkNow(): boolean {
  if (typeof document === 'undefined') {
    return false
  }

  return document.documentElement.classList.contains(DARK_CLASS)
}

/**
 * Track light/dark for embeds that theme their own content (a tweet, an SVG).
 *
 * Rides the shared theme-repaint observer. A style-only repaint bumps the epoch
 * too, so the state holds a boolean: React drops the update when it is unchanged
 * and an embed does not re-render for a colour it already had.
 */
export function useIsDark(): boolean {
  const epoch = useThemeEpoch()
  const [dark, setDark] = useState(isDarkNow)

  useEffect(() => setDark(isDarkNow()), [epoch])

  return dark
}
