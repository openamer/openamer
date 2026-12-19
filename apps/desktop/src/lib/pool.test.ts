import { describe, expect, it } from 'vitest'

import { mapPool } from './pool'

/** Promise-based pause so the pool's scheduling order is observable. */
const pause = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

describe('mapPool', () => {
  it('reports results in input order, not completion order', async () => {
    // The first task waits longest, so tasks finish in the opposite order they
    // were given. The returned array must still line up with the input.
    const durations = [30, 10, 20]

    const result = await mapPool(durations, 3, async ms => {
      await pause(ms)

      return ms
    })

    expect(result).toEqual(durations)
  })

  it('never lets more than `limit` tasks be in flight at once', async () => {
    let inFlight = 0
    let highWaterMark = 0

    await mapPool(
      Array.from({ length: 10 }, (_, index) => index),
      3,
      async () => {
        inFlight += 1
        highWaterMark = Math.max(highWaterMark, inFlight)
        await pause(5)
        inFlight -= 1
      }
    )

    expect(highWaterMark).toBeLessThanOrEqual(3)
  })
})
