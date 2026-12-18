// The gateway tags every event -- and therefore every native notification -- with
// the *runtime* session id: the key under which the session lives in the gateway's
// in-memory `_sessions` map.
//
// The chat route is keyed differently, by the *stored* session id. A brand-new chat
// gets a runtime id at once, but its stored id is only assigned when the first turn
// persists. Navigating to a runtime id therefore asks to resume a stored session
// that does not exist yet, the route answers "session not found", and the user
// experiences it as the running session having been destroyed.
//
// The map available here is stored -> runtime; navigation needs the reverse, which
// is what this resolves.

/** Stored session id -> runtime session id, as the session store keeps it. */
export type RuntimeIdByStoredSessionId = ReadonlyMap<string, string>

/**
 * The stored session id that a notification's runtime id belongs to.
 *
 * The id is returned unchanged when no mapping is known: it may already be a stored
 * id (a notification for a session this window never opened), and the normal
 * resume/REST lookup handles that case.
 */
export function storedSessionIdForNotification(
  id: string,
  runtimeIdByStoredSessionId: RuntimeIdByStoredSessionId
): string {
  for (const [storedId, runtimeId] of runtimeIdByStoredSessionId) {
    if (runtimeId === id) {
      return storedId
    }
  }

  return id
}
