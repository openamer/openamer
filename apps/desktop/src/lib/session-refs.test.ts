import { describe, expect, it } from 'vitest'

import { preprocessMarkdown } from './markdown-preprocess'
import {
  linkifySessionRefs,
  parseSessionRefValue,
  sessionMarkdownHref,
  sessionRefCacheKey,
  sessionRefFallbackLabel,
  sessionRefFromMarkdownHref,
  splitSessionRefValue
} from './session-refs'

/** A realistic id: long enough that the display form has to shorten it. */
const LONG_ID = '20260101_abc123'
const LONG_REF = `work/${LONG_ID}`
const LONG_LABEL = '20260101…'

describe('parseSessionRefValue', () => {
  it('reads the part before the first slash as the profile', () => {
    expect(parseSessionRefValue(LONG_REF)).toEqual({ profile: 'work', sessionId: LONG_ID })
  })

  it('reads a slash-free value as a session id with no profile', () => {
    expect(parseSessionRefValue(LONG_ID)).toEqual({ sessionId: LONG_ID })
  })
})

describe('sessionRefFallbackLabel', () => {
  it('shortens an id that is too long for a chip', () => {
    expect(sessionRefFallbackLabel('default/20260610_120000_abcdef')).toBe('20260610…')
  })

  it('shows a short id unchanged', () => {
    expect(sessionRefFallbackLabel('work/abc123')).toBe('abc123')
  })
})

describe('sessionRefCacheKey', () => {
  it('keeps the same id distinct across profiles', () => {
    expect(sessionRefCacheKey('work/abc')).not.toBe(sessionRefCacheKey('home/abc'))
  })

  it('is empty when the ref carries no value', () => {
    expect(sessionRefCacheKey('  ')).toBe('')
  })
})

describe('splitSessionRefValue', () => {
  it('moves a trailing sentence period out of the value', () => {
    expect(splitSessionRefValue('default/abc123.')).toEqual({ trailing: '.', value: 'default/abc123' })
  })

  it('unwraps a fenced value and leaves nothing trailing', () => {
    expect(splitSessionRefValue('`my session`')).toEqual({ trailing: '', value: 'my session' })
  })
})

describe('session markdown hrefs', () => {
  it('survives a round trip through the fragment href', () => {
    const href = sessionMarkdownHref(LONG_REF)

    expect(href).toBe('#session/work%2F20260101_abc123')
    expect(sessionRefFromMarkdownHref(href)).toBe(LONG_REF)
  })

  it('rejects hrefs that are not session fragments', () => {
    expect(sessionRefFromMarkdownHref('#preview/foo')).toBeNull()
    expect(sessionRefFromMarkdownHref('https://example.com')).toBeNull()
    expect(sessionRefFromMarkdownHref(undefined)).toBeNull()
  })
})

describe('linkifySessionRefs', () => {
  it('renders a bare ref as a chip link', () => {
    expect(linkifySessionRefs(`see @session:${LONG_REF} next`)).toBe(
      `see [${LONG_LABEL}](#session/work%2F20260101_abc123) next`
    )
  })

  it('keeps a trailing sentence period outside the link', () => {
    expect(linkifySessionRefs('see @session:default/abc123.')).toBe('see [abc123](#session/default%2Fabc123).')
  })

  it('returns text with no ref byte-for-byte', () => {
    const text = 'no references here'

    expect(linkifySessionRefs(text)).toBe(text)
  })

  it('ignores an @session that belongs to an email address or a path', () => {
    expect(linkifySessionRefs('me@session:abc')).toBe('me@session:abc')
    expect(linkifySessionRefs('a/@session:abc')).toBe('a/@session:abc')
  })

  it('ignores a ref that already sits inside a markdown link', () => {
    const text = '[that chat](@session:work/abc123)'

    expect(linkifySessionRefs(text)).toBe(text)
  })
})

// The agent-authored path: assistant markdown runs through preprocessMarkdown
// before Streamdown. A bare ref there must survive as a link, and a ref inside
// code — where it is being discussed rather than referenced — must not.
describe('preprocessMarkdown session refs', () => {
  it('linkifies a ref that appears in prose', () => {
    expect(preprocessMarkdown(`Context is in @session:${LONG_REF} there.`)).toContain(
      `[${LONG_LABEL}](#session/work%2F20260101_abc123)`
    )
  })

  it('leaves an inline code span untouched', () => {
    const out = preprocessMarkdown(`Type \`@session:${LONG_REF}\` to link a chat.`)

    expect(out).toContain(`\`@session:${LONG_REF}\``)
    expect(out).not.toContain('#session/')
  })

  it('leaves a fenced block untouched', () => {
    const out = preprocessMarkdown(['```text', `@session:${LONG_REF}`, '```'].join('\n'))

    expect(out).toContain(`@session:${LONG_REF}`)
    expect(out).not.toContain('#session/')
  })
})
