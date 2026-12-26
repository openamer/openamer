import { useEffect, useRef, useState } from 'react'

import { useI18n } from '@/i18n'
import { resetBrowseState } from '@/store/composer-input-history'

import { pickPlaceholder } from '../composer-utils'

interface UseComposerPlaceholderOptions {
  disabled: boolean
  reconnecting: boolean
  sessionId: null | string | undefined
}

/**
 * The composer's placeholder text.
 *
 * The resting line — a starter for a new session, a continuation for an existing
 * one — is drawn once and re-rolled only when the user genuinely lands in a
 * different conversation. The null→id transition of a session that has just been
 * persisted deliberately keeps its starter, so the text does not flip under the
 * user mid-stream. While the transport is down the line is replaced by a
 * starting / reconnecting message instead.
 */
export function useComposerPlaceholder({ disabled, reconnecting, sessionId }: UseComposerPlaceholderOptions): string {
  const { t } = useI18n()
  const starters = t.composer.newSessionPlaceholders
  const continuations = t.composer.followUpPlaceholders

  const [restingPlaceholder, setRestingPlaceholder] = useState(() =>
    pickPlaceholder(sessionId ? continuations : starters)
  )

  const previousSessionId = useRef(sessionId)

  // eslint-disable-next-line no-restricted-syntax -- legitimate non-atom ref write (see eslint rule comment)
  useEffect(() => {
    const previous = previousSessionId.current
    previousSessionId.current = sessionId

    if (previous === sessionId) {
      return
    }

    // Our own new session just got its id. Keep the starter already on screen
    // rather than swapping to a follow-up while the first turn is still running.
    if (previous == null && sessionId) {
      return
    }

    // A different conversation: the old browse history no longer applies.
    resetBrowseState(previous)
    setRestingPlaceholder(pickPlaceholder(sessionId ? continuations : starters))
  }, [continuations, sessionId, starters])

  // `disabled` means the gateway is not open. A cold start and a dropped
  // connection read differently, and during a reconnect the textbox stays
  // editable on purpose — a flaky network must not block drafting; only submit
  // and other backend actions wait for the gateway.
  if (!disabled) {
    return restingPlaceholder
  }

  return reconnecting ? t.composer.placeholderReconnecting : t.composer.placeholderStarting
}
