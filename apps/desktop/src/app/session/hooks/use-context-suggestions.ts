import { type MutableRefObject, useCallback, useEffect } from 'react'

import { $currentCwd, setContextSuggestions } from '@/store/session'

import type { ContextSuggestion } from '../../types'

interface ContextSuggestionsOptions {
  activeSessionId: string | null
  activeSessionIdRef: MutableRefObject<string | null>
  currentCwd: string
  gatewayState: string | undefined
  requestGateway: <T = unknown>(method: string, params?: Record<string, unknown>) => Promise<T>
}

/**
 * Keeps the `@file:` path completions for the active session in the session
 * store. The list is (re)built when the session or the gateway connection
 * changes; with no session there is nothing to complete against, so the list is
 * emptied instead of left to go stale.
 */
export function useContextSuggestions({
  activeSessionId,
  activeSessionIdRef,
  currentCwd,
  gatewayState,
  requestGateway
}: ContextSuggestionsOptions) {
  const refresh = useCallback(async () => {
    if (!activeSessionId) {
      setContextSuggestions([])

      return
    }

    const sessionId = activeSessionId
    const cwd = currentCwd || ''

    // The reply can land after the user switched session or folder. A result is
    // only committed while the session+cwd it was asked for still hold; anything
    // else is an answer for a screen nobody is looking at any more.
    const stillWanted = () => activeSessionIdRef.current === sessionId && $currentCwd.get() === cwd

    try {
      const { items } = await requestGateway<{ items?: ContextSuggestion[] }>('complete.path', {
        cwd: cwd || undefined,
        session_id: sessionId,
        word: '@file:'
      })

      if (stillWanted()) {
        // Text-less rows would render as blank hits in the popover.
        setContextSuggestions((items || []).filter(item => item.text))
      }
    } catch {
      // A failed completion stays quiet: clearing beats offering paths the
      // backend just refused to confirm.
      if (stillWanted()) {
        setContextSuggestions([])
      }
    }
  }, [activeSessionId, activeSessionIdRef, currentCwd, requestGateway])

  useEffect(() => {
    if (gatewayState === 'open' && activeSessionId) {
      void refresh()
    }
  }, [activeSessionId, gatewayState, refresh])
}
