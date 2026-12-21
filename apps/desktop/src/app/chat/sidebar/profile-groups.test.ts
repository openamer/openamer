import { describe, expect, it } from 'vitest'

import { profileGroupSeeds } from './profile-groups'

describe('profileGroupSeeds', () => {
  it('returns a profile that has a total but no loaded row', () => {
    // Measured gap on 20.12.26: ling (10) and work (12) were missing from the
    // ALL-profiles rail while their sessions counted toward the header total.
    const seeds = profileGroupSeeds({ default: 1048, ling: 10, work: 12 }, ['default'])

    expect(seeds).toEqual([
      { id: 'ling', total: 10 },
      { id: 'work', total: 12 }
    ])
  })

  it('never duplicates a profile that already has a group', () => {
    expect(profileGroupSeeds({ dev: 113 }, ['dev', 'dev'])).toEqual([])
  })

  it('ignores zero totals and keeps the profile key as named', () => {
    const seeds = profileGroupSeeds({ Ling: 10, work: 0 }, [])

    expect(seeds).toEqual([{ id: 'Ling', total: 10 }])
  })
})
