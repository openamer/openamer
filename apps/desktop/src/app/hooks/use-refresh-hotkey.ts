import { useEffect, useRef } from 'react'

// A bare "r" is a character, not a shortcut, when focus sits in something the
// user can type into. Textareas/selects are not all contentEditable, so each
// case is checked explicitly.
function editsText(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  return (
    target.isContentEditable ||
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement
  )
}

/**
 * Binds the bare `r` key to a refresh action for as long as the calling view is
 * mounted. It deliberately stays out of the way of the user: a held modifier, an
 * auto-repeat, or focus inside an editable field all suppress it, so typing "r"
 * into a search box never reloads the list under the cursor.
 */
export function useRefreshHotkey(onRefresh: () => void, enabled = true) {
  // The ref carries the newest callback so the listener can be bound once per
  // `enabled` change instead of once per render — a keypress landing between
  // renders would otherwise hit a stale closure.
  const latestRefresh = useRef(onRefresh)
  latestRefresh.current = onRefresh

  useEffect(() => {
    if (!enabled) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'r' && event.key !== 'R') {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.repeat) {
        return
      }

      if (editsText(event.target)) {
        return
      }

      event.preventDefault()
      latestRefresh.current()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [enabled])
}
