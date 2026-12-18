import { beforeEach, describe, expect, it } from 'vitest'

import { persistStringArray, storedStringArray } from './storage'

const KEY = 'test.order'

describe('string array storage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('drops the key instead of storing an empty array', () => {
    window.localStorage.setItem(KEY, JSON.stringify(['a']))

    persistStringArray(KEY, [])

    expect(window.localStorage.getItem(KEY)).toBeNull()
    expect(storedStringArray(KEY)).toEqual([])
  })

  it('round-trips a non-empty array as JSON', () => {
    persistStringArray(KEY, ['a', 'b'])

    expect(window.localStorage.getItem(KEY)).toBe(JSON.stringify(['a', 'b']))
    expect(storedStringArray(KEY)).toEqual(['a', 'b'])
  })
})
