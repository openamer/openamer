import { describe, expect, it } from 'vitest'

import {
  contentHasVisibleText,
  messageAttachmentRefs,
  messageContentText,
  partText,
  pickPrimaryPreviewTarget
} from './content'

describe('partText', () => {
  it.each([
    { expected: 'hello', input: 'hello', label: 'a plain string' },
    { expected: 'a', input: { text: 'a' }, label: 'an untyped part' },
    { expected: 'b', input: { type: 'text', text: 'b' }, label: 'a text part' }
  ])('reads the text of $label', ({ expected, input }) => {
    expect(partText(input)).toBe(expected)
  })

  it.each([
    { input: { type: 'tool', text: 'x' }, label: 'a non-text part' },
    { input: { text: 42 }, label: 'a part whose text is not a string' },
    { input: null, label: 'null' },
    { input: undefined, label: 'undefined' }
  ])('returns an empty string for $label', ({ input }) => {
    expect(partText(input)).toBe('')
  })
})

describe('messageContentText', () => {
  it('trims string content', () => {
    expect(messageContentText('  hi  ')).toBe('hi')
  })

  it('concatenates the text of array parts, then trims the result', () => {
    expect(messageContentText([{ text: ' a' }, { type: 'text', text: 'b ' }])).toBe('ab')
  })

  it('returns an empty string for content that is neither a string nor an array', () => {
    expect(messageContentText(null)).toBe('')
    // A bare object is not array content, so its text must not leak through.
    expect(messageContentText({ text: 'x' })).toBe('')
  })
})

describe('contentHasVisibleText', () => {
  it('detects visible text in a string and in an array of parts', () => {
    expect(contentHasVisibleText('hi')).toBe(true)
    // Whitespace-only parts are skipped; one real part is enough.
    expect(contentHasVisibleText([{ text: '   ' }, { text: 'x' }])).toBe(true)
  })

  it('is false when no visible text is left', () => {
    expect(contentHasVisibleText('   ')).toBe(false)
    expect(contentHasVisibleText([{ text: '  ' }, { type: 'tool', text: 'y' }])).toBe(false)
    expect(contentHasVisibleText(null)).toBe(false)
  })
})

describe('messageAttachmentRefs', () => {
  it('returns a string array untouched', () => {
    const refs = ['@file:a', '@file:b']

    // Identity, not just deep equality: callers memoise on the returned array.
    expect(messageAttachmentRefs(refs)).toBe(refs)
  })

  it('returns one stable empty array for invalid input', () => {
    const fromNull = messageAttachmentRefs(null)
    const fromNumbers = messageAttachmentRefs([1, 2])

    expect(fromNull).toEqual([])
    // The same constant every time, so an empty result never re-renders a consumer.
    expect(fromNull).toBe(fromNumbers)
  })
})

describe('pickPrimaryPreviewTarget', () => {
  it('returns the input when there is one target or none', () => {
    expect(pickPrimaryPreviewTarget([])).toEqual([])
    expect(pickPrimaryPreviewTarget(['https://x.dev'])).toEqual(['https://x.dev'])
  })

  it('prefers a localhost URL when one is present', () => {
    expect(pickPrimaryPreviewTarget(['https://example.com', 'http://localhost:3000'])).toEqual([
      'http://localhost:3000'
    ])
  })

  it('falls back to the last target when no localhost URL is present', () => {
    expect(pickPrimaryPreviewTarget(['https://a.dev', 'https://b.dev'])).toEqual(['https://b.dev'])
  })
})
