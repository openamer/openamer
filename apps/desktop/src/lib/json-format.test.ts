import { describe, expect, it } from 'vitest'

import { tryFormatJson } from './json-format'

describe('tryFormatJson', () => {
  it('pretty-prints compact JSON with a two-space indent', () => {
    expect(tryFormatJson('{"a":1,"b":[2,3]}')).toEqual({
      ok: true,
      text: '{\n  "a": 1,\n  "b": [\n    2,\n    3\n  ]\n}'
    })
  })

  it('returns whitespace-only input untouched instead of calling it an error', () => {
    expect(tryFormatJson('   ')).toEqual({ ok: true, text: '   ' })
  })

  it('reports a non-empty reason when the input will not parse', () => {
    const result = tryFormatJson('{bad')

    expect(result.ok).toBe(false)

    if (!result.ok) {
      expect(result.error.length).toBeGreaterThan(0)
    }
  })
})
