import * as React from 'react'

/**
 * The node a popover should portal into when it lives inside a dialog.
 *
 * Radix portals popovers to `document.body` by default, which puts them outside
 * the dialog's subtree. Two things break when that happens: clicking elsewhere
 * in the dialog counts as an outside interaction and closes the whole dialog,
 * and z-index stops being predictable because the popover and the dialog sit in
 * different stacking contexts.
 *
 * A dialog therefore publishes its content node through this context, and any
 * popover inside it portals there instead of to the body: it stays a real
 * descendant, focus never leaves, and the stacking order is deterministic.
 * Outside a dialog the value is null and popovers use the usual body portal.
 */
export const DialogPortalContainerContext = React.createContext<HTMLElement | null>(null)

/** Resolve the portal target: an explicit container wins over the dialog, and
 * undefined lets Radix fall back to `document.body`. */
export function usePopoverPortalContainer(explicit?: HTMLElement | null): HTMLElement | undefined {
  const fromDialog = React.useContext(DialogPortalContainerContext)

  return explicit ?? fromDialog ?? undefined
}
