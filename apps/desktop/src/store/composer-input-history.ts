import { atom } from 'nanostores'

/**
 * How far back the user is browsing the input history of one session.
 *
 * The history ring itself is never stored: it is re-derived from the session's
 * live messages on each keypress (see `deriveUserHistory`). That keeps exactly
 * one source of truth. A mirrored ring would have to be kept in step with every
 * submit, queue drain and voice path, and the first path someone forgets would
 * leave duplicate or phantom entries behind.
 *
 * So only two things are state: where the cursor is, and the draft that was in
 * the composer when browsing started.
 */
export interface SessionBrowseState {
  /** Index into the derived ring, 0 = newest, growing towards older entries. */
  cursor: number
  /** Composer text captured at browse start; restored on the way back. */
  draftSnapshot: string
}

/** Sentinel cursor value meaning "the user is not browsing". */
const NOT_BROWSING = -1

export const $perSessionBrowse = atom<Record<string, SessionBrowseState>>({})

function stateFor(sessionId: string): SessionBrowseState {
  const all = { ...$perSessionBrowse.get() }
  const existing = all[sessionId]

  if (existing) {
    return existing
  }

  const fresh: SessionBrowseState = { cursor: NOT_BROWSING, draftSnapshot: '' }
  all[sessionId] = fresh
  $perSessionBrowse.set(all)

  return fresh
}

// Browsing mutates the per-session record in place (the cursor is a single
// number, not worth copying around), so each step republishes to notify
// subscribers.
function publish(): void {
  $perSessionBrowse.set({ ...$perSessionBrowse.get() })
}

function isSessionId(candidate: string | null | undefined): candidate is string {
  return typeof candidate === 'string' && candidate.length > 0
}

/**
 * Build the user-text ring, newest first, from session messages.
 * The caller must already have scoped `messages` to one session.
 */
export function deriveUserHistory<T extends { role: string }>(
  messages: readonly T[],
  getText: (m: T) => string
): string[] {
  const ring: string[] = []

  for (let index = messages.length - 1; index >= 0; index--) {
    const message = messages[index]!

    if (message.role === 'user') {
      const text = getText(message).trim()

      if (text) {
        ring.push(text)
      }
    }
  }

  return ring
}

/**
 * Step one entry back in time, starting to browse if needed.
 * Returns the text to put in the composer, or null when there is nothing older
 * (already at the oldest entry, or the ring is empty).
 */
export function browseBackward(
  sessionId: string | null | undefined,
  currentDraft: string,
  history: readonly string[]
): string | null {
  if (!isSessionId(sessionId) || history.length === 0) {
    return null
  }

  const browse = stateFor(sessionId)

  if (browse.cursor === NOT_BROWSING) {
    // First step: remember the draft so the way back can restore it.
    browse.draftSnapshot = currentDraft
    browse.cursor = 0
  } else if (browse.cursor < history.length - 1) {
    browse.cursor += 1
  } else {
    return null
  }

  publish()

  return history[browse.cursor]!
}

/**
 * Step forward towards the present. Stepping past the newest entry restores the
 * saved draft and clears the cursor.
 */
export function browseForward(
  sessionId: string | null | undefined,
  history: readonly string[]
): { text: string; returnedToPresent: boolean } | null {
  if (!isSessionId(sessionId)) {
    return null
  }

  const browse = stateFor(sessionId)

  if (browse.cursor === NOT_BROWSING) {
    return null
  }

  if (browse.cursor > 0) {
    browse.cursor -= 1
    publish()

    return { text: history[browse.cursor]!, returnedToPresent: false }
  }

  const draft = browse.draftSnapshot
  browse.cursor = NOT_BROWSING
  browse.draftSnapshot = ''
  publish()

  return { text: draft, returnedToPresent: true }
}

/** Drop the browse state of one session (on session switch, or after submit). */
export function resetBrowseState(sessionId: string | null | undefined) {
  if (!isSessionId(sessionId)) {
    return
  }

  const all = { ...$perSessionBrowse.get() }

  if (!all[sessionId]) {
    return
  }

  all[sessionId] = { cursor: NOT_BROWSING, draftSnapshot: '' }
  $perSessionBrowse.set(all)
}

/** True while the user is browsing this session's history. */
export function isBrowsingHistory(sessionId: string | null | undefined): boolean {
  if (!isSessionId(sessionId)) {
    return false
  }

  const browse = $perSessionBrowse.get()[sessionId]

  return browse ? browse.cursor >= 0 : false
}
