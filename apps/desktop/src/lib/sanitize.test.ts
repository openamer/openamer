import { describe, expect, it } from 'vitest'

import { gitRef, slug } from './sanitize'

describe('gitRef', () => {
  it('replaces spaces with hyphens and leaves slashes alone', () => {
    expect(gitRef('beach vibes')).toBe('beach-vibes')
    expect(gitRef('feat/cool thing')).toBe('feat/cool-thing')
  })

  it('removes characters git refuses in refs and folds runs of separators', () => {
    expect(gitRef('wip~^:?*[]')).toBe('wip')
    expect(gitRef('a   b///c..d')).toBe('a-b/c.d')
  })

  it('drops a leading separator while keeping a trailing one the user is typing', () => {
    expect(gitRef('/foo')).toBe('foo')
    expect(gitRef('feat/')).toBe('feat/')
  })
})

describe('slug', () => {
  it('lowercases and kebab-cases runs of non-alphanumerics', () => {
    expect(slug('My Profile')).toBe('my-profile')
    expect(slug('a__b  c')).toBe('a-b-c')
  })

  it('drops a leading separator while keeping a trailing one the user is typing', () => {
    expect(slug('--x')).toBe('x')
    expect(slug('work ')).toBe('work-')
  })
})
