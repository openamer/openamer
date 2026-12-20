import { useStore } from '@nanostores/react'

import { TerminalSlot } from './persistent'
import { TerminalRail } from './rail'
import { $terminals } from './terminals'

/** The column that fills the pane and may shrink on both axes. */
const FILL_COLUMN = 'relative flex min-h-0 min-w-0 flex-1 flex-col'

/**
 * Pane-side terminal chrome: the body slot the persistent overlay chases, plus
 * the always-on tab rail.
 *
 * It lives in the real pane DOM, not in the z-4 terminal overlay, so the rail can
 * sit above the collapsed sidebars' z-30 hover-reveal triggers (z-40, like the
 * thread timeline) and suppress them while it is hovered.
 *
 * The rail shows whenever a terminal exists, even a single one, so every tab keeps
 * its close affordance. Closing the last tab hides the pane; reopening creates a
 * new one.
 */
export function TerminalPaneChrome() {
  const terminals = useStore($terminals)

  return (
    <div className="flex min-h-0 min-w-0 flex-1">
      <div className={FILL_COLUMN}>
        <TerminalSlot />
      </div>
      {terminals.length > 0 && <TerminalRail />}
    </div>
  )
}
