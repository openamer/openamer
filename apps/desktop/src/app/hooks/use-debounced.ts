import { useEffect, useState } from 'react'

/**
 * Debounce a fast-changing value (a search box, a slider) so work keyed on it
 * runs once the value settles instead of on every keystroke.
 *
 * Each new value restarts the timer, and the cleanup is what makes that true:
 * without clearing the previous handle, a burst of changes would fire one update
 * per change, one delay later.
 */
export function useDebounced<T>(value: T, delayMs: number): T {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const handle = setTimeout(() => setSettled(value), delayMs)

    return () => clearTimeout(handle)
  }, [value, delayMs])

  return settled
}
