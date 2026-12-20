import { useCallback, useSyncExternalStore } from 'react'

import { registry } from '../registry'
import type { Contribution } from '../types'

/**
 * Subscribe to the contributions registered for one area.
 *
 * The subscription is deliberately per-area: a statusbar registration must not
 * re-render a titlebar slot or a pane. That scoping is the whole reason this hook
 * takes an `area` at all.
 *
 * Both callbacks are memoised on `area` because `useSyncExternalStore` resubscribes
 * whenever the subscribe function's identity changes -- an inline arrow would tear
 * down and rebuild the listener on every render.
 */
export function useContributions(area: string): readonly Contribution[] {
  const subscribe = useCallback(
    (onChange: () => void) => registry.subscribeArea(area, onChange),
    [area]
  )

  const getSnapshot = useCallback(() => registry.getArea(area), [area])

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
