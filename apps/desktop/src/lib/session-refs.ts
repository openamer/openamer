/**
 * Value parsing for `@session:<profile>/<id>` references.
 *
 * Deliberately free of React, store and API imports: `preprocessMarkdown` calls
 * this on every flush of an assistant stream, so it has to stay a pure string
 * transform. Anything stateful (resolving a ref to a live session title) lives
 * in `session-link-title.ts`.
 */

/** The three fence characters a value may be wrapped in so that a value with
 *  spaces in it survives being typed or pasted into the composer. */
const FENCES = ['`', '"', "'"] as const

/** One fenced value, e.g. `` `my session` `` or `"my session"`. Each fence
 *  refuses its own terminator and a newline, so a value can never span lines. */
const FENCED_VALUE = FENCES.map(fence => `${fence}[^${fence}\\n]+${fence}`).join('|')

/**
 * A reference inside prose: `@session:` followed by either a fenced value or a
 * bare run of non-space characters.
 *
 * Both lookbehinds exist to leave foreign text alone. `[\w/]` keeps an
 * email-like `me@session:x` and a path-like `a/@session:x` from matching (the
 * `@` there belongs to something else), and `]\(` skips a ref a model already
 * wrapped in a markdown link — re-linking that would nest one link inside
 * another and render as literal brackets.
 */
export const SESSION_REF_RE = new RegExp(`(?<![\\w/])(?<!]\\()@session:(${FENCED_VALUE}|\\S+)`, 'g')

/** Prose punctuation that a greedy `\S+` value swallows along with the id. */
const PROSE_TAIL_RE = /[,.;:!?)\]}]+$/

/** Fragment prefix for the chip href, shared with `preview-targets.ts`'s
 *  `#preview/` convention: a fragment survives markdown sanitization where a
 *  custom URL scheme would be stripped. */
const HREF_PREFIX = '#session/'

/** Escapes the characters that would otherwise end the link label early. */
const LABEL_SPECIALS_RE = /[[\]\\]/g

/** Ids longer than this are shortened for display; shorter ones are shown whole. */
const ID_DISPLAY_MAX = 10

/** Characters kept when an id is shortened. */
const ID_HEAD_CHARS = 8

const ELLIPSIS = '…'

/**
 * The value inside a fully fenced token, or null when the token is not fenced
 * (or is too short to hold a fence on both sides).
 */
function unfence(raw: string): null | string {
  if (raw.length < 2) {
    return null
  }

  const first = raw[0]!
  const last = raw[raw.length - 1]!

  if (first !== last || !FENCES.includes(first as (typeof FENCES)[number])) {
    return null
  }

  return raw.slice(1, -1)
}

/**
 * Splits a match into the reference and whatever prose punctuation trailed it.
 * A fenced value is already delimited, so nothing can trail it.
 */
export function splitSessionRefValue(raw: string): { trailing: string; value: string } {
  const fenced = unfence(raw)

  if (fenced !== null) {
    return { trailing: '', value: fenced }
  }

  const value = raw.replace(PROSE_TAIL_RE, '')

  return { trailing: raw.slice(value.length), value }
}

/**
 * Reads `<profile>/<id>` and `<id>` forms. Session ids never contain a slash,
 * so the first slash is an unambiguous profile separator — the same split
 * `tools/session_search_tool.py` performs on the agent side.
 *
 * A trailing slash with nothing behind it identifies no session, so that input
 * is read as a bare id instead of a profile with an empty id.
 */
export function parseSessionRefValue(value: string): { profile?: string; sessionId: string } {
  const whole = value.trim()
  const cut = whole.indexOf('/')

  if (cut === -1) {
    return { sessionId: whole }
  }

  const profile = whole.slice(0, cut).trim()
  const sessionId = whole.slice(cut + 1).trim()

  return sessionId ? { profile: profile || undefined, sessionId } : { sessionId: whole }
}

/** Cache identity of a ref: the id alone is not unique across profiles. */
export function sessionRefCacheKey(value: string): string {
  const { profile, sessionId } = parseSessionRefValue(value)

  if (!sessionId) {
    return ''
  }

  return `${profile ?? ''}/${sessionId}`
}

/** Chip label used before a title resolves (and whenever none ever will) — a
 *  shortened id, still long enough to tell two sessions apart. */
export function sessionRefFallbackLabel(value: string): string {
  const { sessionId } = parseSessionRefValue(value)

  if (!sessionId) {
    return value
  }

  if (sessionId.length <= ID_DISPLAY_MAX) {
    return sessionId
  }

  return `${sessionId.slice(0, ID_HEAD_CHARS)}${ELLIPSIS}`
}

export function sessionMarkdownHref(value: string): string {
  return `${HREF_PREFIX}${encodeURIComponent(value)}`
}

export function sessionRefFromMarkdownHref(href?: string): null | string {
  if (!href?.startsWith(HREF_PREFIX)) {
    return null
  }

  try {
    return decodeURIComponent(href.slice(HREF_PREFIX.length)) || null
  } catch {
    return null
  }
}

/** Escapes a label so brackets/backslashes in an id cannot break the link. */
function escapeLabel(label: string): string {
  return label.replace(LABEL_SPECIALS_RE, '\\$&')
}

/**
 * Turns every bare `@session:<profile>/<id>` in prose into a markdown link, so
 * an agent-authored reference reaches `MarkdownLink` and renders as a chip.
 *
 * The caller owns code awareness: `preprocessMarkdown` splits code spans and
 * fences out before calling this, because a ref inside code is being discussed,
 * not referenced. A token that parses to no session id is left exactly as
 * written, as is one that is already inside a link (see `SESSION_REF_RE`).
 */
export function linkifySessionRefs(text: string): string {
  if (!text.includes('@session:')) {
    return text
  }

  return text.replace(SESSION_REF_RE, (match, raw: string) => {
    const { trailing, value } = splitSessionRefValue(raw)

    if (!parseSessionRefValue(value).sessionId) {
      return match
    }

    return `[${escapeLabel(sessionRefFallbackLabel(value))}](${sessionMarkdownHref(value)})${trailing}`
  })
}
