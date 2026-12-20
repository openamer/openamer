import { type ReactNode, useEffect, useState } from 'react'

/**
 * Why this component exists: several shell panes (files, preview, review, logs)
 * are mounted with `display: none` and stay invisible until the user reveals
 * them. Building their trees during the first paint is time the user never sees
 * spent — so we push that work behind the first idle slot instead.
 *
 * Nothing visible changes: the panes are hidden either way, and idle fires
 * within a frame of first paint, so the pane is warm long before it can be
 * toggled. That keeps the "toggling back is instant" contract intact while
 * shrinking cold-start app-mount.
 *
 * Where `requestIdleCallback` is missing (jsdom, older webviews) there is
 * nothing to schedule against, so the children render immediately — a single
 * code path, no behavioural fork to reason about in tests.
 */
const canScheduleIdle = () => typeof requestIdleCallback === 'function'

export function IdleMount({ children, timeout = 2000 }: { children: ReactNode; timeout?: number }) {
  // Seeded lazily on purpose: in an environment without the idle API we must be
  // "done" on the very first render, before any effect could run.
  const [isMounted, setIsMounted] = useState(() => !canScheduleIdle())

  useEffect(() => {
    if (isMounted) {
      return undefined
    }

    const idleHandle = requestIdleCallback(() => setIsMounted(true), { timeout })

    // Unmounting before idle must release the pending slot, otherwise the
    // callback would later poke a component that no longer exists.
    return () => cancelIdleCallback(idleHandle)
  }, [isMounted, timeout])

  return isMounted ? <>{children}</> : null
}
