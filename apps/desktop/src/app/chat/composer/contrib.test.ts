import { afterEach, describe, expect, it } from 'vitest'

import { registry } from '@/contrib/registry'

import { COMPOSER_AREAS, type ComposerMiddleware, runComposerMiddleware } from './contrib'

// Registrations made by a case are torn down after it, so no handler can leak
// into the next case and silently change the chain it asserts on.
const pendingDisposers: Array<() => void> = []

afterEach(() => {
  // splice(0) empties the list in one step: the disposers themselves touch the
  // registry, so the list must not be iterated while it is being consumed.
  for (const dispose of pendingDisposers.splice(0)) {
    dispose()
  }
})

describe('runComposerMiddleware', () => {
  function addMiddleware(id: string, handler: ComposerMiddleware['handler'], order?: number) {
    const dispose = registry.register({
      area: COMPOSER_AREAS.middleware,
      data: { handler } satisfies ComposerMiddleware,
      id,
      order
    })

    pendingDisposers.push(dispose)
  }

  it('passes the draft through untouched when nothing is registered', async () => {
    const draft = { text: 'hello' }

    // Identity, not equality: an empty chain must not bother allocating a copy.
    expect(await runComposerMiddleware(draft)).toBe(draft)
  })

  it('chains rewrites in registry order', async () => {
    // Registered out of order on purpose — the chain follows `order`, not the
    // sequence of registrations.
    addMiddleware('b', d => ({ ...d, text: `${d.text}b` }), 20)
    addMiddleware('a', d => ({ ...d, text: `${d.text}a` }), 10)

    expect(await runComposerMiddleware({ text: 'x' })).toEqual({ text: 'xab' })
  })

  it('cancels the send when a handler returns null', async () => {
    addMiddleware('gate', () => null)
    addMiddleware('later', d => ({ ...d, text: 'never' }), 99)

    // null ends the walk: whatever runs after the veto must not be reached.
    expect(await runComposerMiddleware({ text: 'x' })).toBeNull()
  })

  it('treats a throwing handler as pass-through', async () => {
    addMiddleware('boom', () => {
      throw new Error('broken plugin')
    })
    addMiddleware('after', d => ({ ...d, text: `${d.text}!` }), 99)

    // A broken plugin must not swallow the message the user typed.
    expect(await runComposerMiddleware({ text: 'x' })).toEqual({ text: 'x!' })
  })

  it('supports async handlers', async () => {
    addMiddleware('async', async d => ({ ...d, text: d.text.toUpperCase() }))

    expect(await runComposerMiddleware({ text: 'quiet' })).toEqual({ text: 'QUIET' })
  })
})
