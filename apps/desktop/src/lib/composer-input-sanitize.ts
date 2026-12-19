/**
 * Last-line cleanup for composer text, applied before it is rendered and again
 * before it is submitted or saved as a draft.
 *
 * Two unrelated kinds of damage are repaired: bracketed-paste wrapper markers
 * that survive a copy out of a terminal, and a long repeated tail of the desktop
 * paste corruption described in #62557.
 *
 * Behaviour mirrors openamer_cli/input_sanitize.py — the CLI/TUI gateway's own
 * defensive path. The two are meant to strip exactly the same bytes.
 */

// A wrapper marker is only recognized when it sits next to a boundary character,
// so text somebody actually typed (a bare "[200~") is never eaten. The "degraded"
// pair covers the case where the ESC byte was lost on the way in, leaving "00~"
// and "01~" behind.
const PASTE_OPEN_AT_BOUNDARY = /(^|[\s\n>:\])])\[200~/g
const PASTE_CLOSE_AT_BOUNDARY = /\[201~(?=$|[\s\n<[():;.,!?])/g
const PASTE_OPEN_AT_BOUNDARY_DEGRADED = /(^|[\s\n>:\])])00~/g
const PASTE_CLOSE_AT_BOUNDARY_DEGRADED = /01~(?=$|[\s\n<[():;.,!?])/g

// The desktop corruption signature: a label fragment that repeats many times.
const REPEATED_INPUT_TAIL = '~[[e'

/** Remove leaked bracketed-paste wrapper markers from user-visible text. */
export function stripLeakedBracketedPasteWrappers(text: string): string {
  if (!text) {
    return text
  }

  // Escaped and caret-notation forms carry no boundary requirement, so they go
  // first. Whatever they leave behind is caught by the anchored patterns below.
  let cleaned = text
    // eslint-disable-next-line no-control-regex -- terminal data may contain control chars
    .replace(/\x1b\[200~/g, '')
    // eslint-disable-next-line no-control-regex -- terminal data may contain control chars
    .replace(/\x1b\[201~/g, '')
    .replace(/\^\[\[200~/g, '')
    .replace(/\^\[\[201~/g, '')

  cleaned = cleaned.replace(PASTE_OPEN_AT_BOUNDARY, '$1')
  cleaned = cleaned.replace(PASTE_CLOSE_AT_BOUNDARY, '')
  cleaned = cleaned.replace(PASTE_OPEN_AT_BOUNDARY_DEGRADED, '$1')
  cleaned = cleaned.replace(PASTE_CLOSE_AT_BOUNDARY_DEGRADED, '')

  return cleaned
}

/** Drop a trailing run of the desktop ~[[e corruption signature (#62557). */
export function collapseRepeatedInputArtifacts(text: string, minRepeats = 4): string {
  if (!text) {
    return text
  }

  const tail = REPEATED_INPUT_TAIL
  let cursor = text.length
  let repeats = 0

  // Walk backwards over the tail: no regex, no backtracking risk on a long
  // corrupted run, and the count comes out exact.
  while (cursor >= tail.length && text.slice(cursor - tail.length, cursor) === tail) {
    repeats += 1
    cursor -= tail.length
  }

  if (repeats < minRepeats) {
    return text
  }

  // The final repetition was cut off mid-wrapper; swallow the leftover "[e" or
  // "[" so no dangling bracket is left at the end of the draft.
  let cut = cursor

  if (cut >= 2 && text.slice(cut - 2, cut) === '[e') {
    cut -= 2
  } else if (cut >= 1 && text[cut - 1] === '[') {
    cut -= 1
  }

  return text.slice(0, cut)
}

/** Normalize composer text before submit or draft persistence. */
export function sanitizeComposerInput(text: string): string {
  if (!text) {
    return text
  }

  return collapseRepeatedInputArtifacts(stripLeakedBracketedPasteWrappers(text))
}
