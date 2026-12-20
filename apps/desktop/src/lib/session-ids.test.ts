import { describe, expect, it } from 'vitest'

import { storedSessionIdForNotification } from './session-ids'

// The mapping is always stored id -> runtime id.
const storedToRuntime = (pairs: Array<[string, string]>) => new Map(pairs)

describe('storedSessionIdForNotification', () => {
  it('maps a runtime id back onto the stored id that owns the route', () => {
    // Routes are keyed by stored id, while notifications arrive carrying the
    // runtime id. Without this translation a notification click resumes a
    // stored session that does not exist ("session not found").
    const map = storedToRuntime([['stored-abc', 'runtime-123']])

    expect(storedSessionIdForNotification('runtime-123', map)).toBe('stored-abc')
  })

  it('passes the id through when the mapping knows nothing about it', () => {
    // A notification for a session this window never opened may already carry a
    // stored id; hand it to the resume/REST lookup untouched.
    const map = storedToRuntime([['stored-abc', 'runtime-123']])

    expect(storedSessionIdForNotification('stored-xyz', map)).toBe('stored-xyz')
  })

  it('passes the id through against an empty mapping', () => {
    expect(storedSessionIdForNotification('runtime-123', new Map())).toBe('runtime-123')
  })

  it('picks the right stored id when several sessions are mapped', () => {
    const map = storedToRuntime([
      ['stored-1', 'runtime-1'],
      ['stored-2', 'runtime-2'],
      ['stored-3', 'runtime-3']
    ])

    expect(storedSessionIdForNotification('runtime-2', map)).toBe('stored-2')
  })

  it('never mistakes a stored id for a runtime id', () => {
    // Only values are runtime ids. An id that appears solely as a key must come
    // back unchanged, otherwise an already-stored id would get mangled.
    const map = storedToRuntime([['stored-1', 'runtime-1']])

    expect(storedSessionIdForNotification('stored-1', map)).toBe('stored-1')
  })
})
