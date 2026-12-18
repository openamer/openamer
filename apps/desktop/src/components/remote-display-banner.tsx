import { useEffect } from 'react'

import { translateNow } from '@/i18n'
import { notify } from '@/store/notifications'

/** A toast that never expires: the condition lasts the whole session. */
const PERSISTENT_MS = 0

/**
 * Say once per launch that GPU acceleration is off because the session runs over a
 * remote display (RDP/VNC, where acceleration flickers).
 *
 * It goes through the shared notification stack rather than a hand-rolled card. The
 * previous version rendered its own top-centre card at the same fixed coordinates a
 * toast uses, so a real toast could land on top of it.
 */
export function RemoteDisplayBanner() {
  useEffect(() => {
    void window.openamerDesktop?.getRemoteDisplayReason?.().then(reason => {
      if (!reason) {
        return
      }

      notify({
        durationMs: PERSISTENT_MS,
        kind: 'info',
        message: translateNow('remoteDisplayBanner.message', reason),
        placement: 'default'
      })
    })
  }, [])

  return null
}
