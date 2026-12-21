import { describe, expect, it } from 'vitest'

import type { CronJob } from '@/types/openamer'

import { sortCronJobs } from './cron-jobs-section'

function job(patch: Partial<CronJob> & { id: string }): CronJob {
  return {
    enabled: true,
    name: patch.id,
    next_run_at: '2026-12-20T19:45:00+01:00',
    ...patch
  } as CronJob
}

describe('sortCronJobs', () => {
  it('puts a live job above a paused one whose next_run_at is older', () => {
    // Regression: the paused September stamp sorted ahead of every live job and
    // filled the 3-row window, so the section looked dead.
    const paused = job({
      id: 'paused',
      enabled: false,
      name: 'SSH Health-Check',
      next_run_at: '2026-09-17T06:21:56+02:00',
      state: 'paused'
    })

    const live = job({ id: 'live', name: 'Self-Hosted Health Check', state: 'scheduled' })

    expect(sortCronJobs([paused, live]).map(entry => entry.id)).toEqual(['live', 'paused'])
  })

  it('orders live jobs by the soonest next run', () => {
    const late = job({ id: 'late', next_run_at: '2026-12-20T21:00:00+01:00' })
    const soon = job({ id: 'soon', next_run_at: '2026-12-20T19:45:00+01:00' })

    expect(sortCronJobs([late, soon]).map(entry => entry.id)).toEqual(['soon', 'late'])
  })

  it('sinks disabled and errored jobs and breaks ties alphabetically', () => {
    const disabled = job({ id: 'a-disabled', enabled: false, name: 'AAA', state: 'disabled' })
    const errored = job({ id: 'b-error', name: 'BBB', state: 'error' })
    const zebra = job({ id: 'zebra', name: 'Zebra' })

    expect(sortCronJobs([zebra, disabled, errored]).map(entry => entry.id)).toEqual([
      'zebra',
      'a-disabled',
      'b-error'
    ])
  })
})
