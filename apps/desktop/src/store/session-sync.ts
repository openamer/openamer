// Cross-window session-list sync.
//
// Every desktop window is its own renderer process, with its own gateway socket and
// its own session store, so a mutation in one window -- a chat started in the compact
// pop-out, a retitle -- never reaches another. The data already lives in the backend;
// the other window simply does not know to look. This bus tells it.

const CHANNEL_NAME = 'openamer:sessions'

/** Null where BroadcastChannel is unavailable (older Electron, some test setups). */
const channel =
  typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(CHANNEL_NAME)

/**
 * Tell the other windows that the session list changed.
 *
 * A BroadcastChannel never delivers to its own poster, so the caller refreshes
 * locally as before -- this is only the "someone else did it" signal.
 */
export function broadcastSessionsChanged(): void {
  channel?.postMessage(1)
}

/**
 * Call `handler` when another window reports a session-list change.
 *
 * Always returns an unsubscribe function, a no-op one when there is no channel, so
 * a caller can wire it straight into an effect cleanup without a null check.
 */
export function onSessionsChanged(handler: () => void): () => void {
  if (!channel) {
    return () => {}
  }

  channel.addEventListener('message', handler)

  return () => channel.removeEventListener('message', handler)
}
