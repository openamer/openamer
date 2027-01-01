import { describe, expect, it } from 'vitest'

import { decideUpdateChannel, describeUpdateChannel } from './update-channel'

const facts = (over: Partial<Parameters<typeof decideUpdateChannel>[0]> = {}) => ({
  isPackaged: false,
  hasAppUpdateYml: false,
  hasStagedUpdater: false,
  hasGitCheckout: false,
  ...over
})

describe('decideUpdateChannel', () => {
  it('a packaged install with an app-update.yml uses the feed', () => {
    expect(decideUpdateChannel(facts({ isPackaged: true, hasAppUpdateYml: true }))).toBe('gui-feed')
  })

  it('the feed wins over a staged bootstrapper on a packaged install', () => {
    expect(decideUpdateChannel(facts({ isPackaged: true, hasAppUpdateYml: true, hasStagedUpdater: true }))).toBe(
      'gui-feed'
    )
  })

  it('a packaged install with only a staged updater uses that', () => {
    expect(decideUpdateChannel(facts({ isPackaged: true, hasStagedUpdater: true }))).toBe('staged-updater')
  })

  it('a packaged install with neither path is unsupported, never a source checkout', () => {
    expect(decideUpdateChannel(facts({ isPackaged: true, hasGitCheckout: true }))).toBe('unsupported')
  })

  it('an unpackaged run with a git checkout is the source path', () => {
    expect(decideUpdateChannel(facts({ hasGitCheckout: true }))).toBe('source-checkout')
  })

  it('an unpackaged run without a checkout is unsupported', () => {
    expect(decideUpdateChannel(facts())).toBe('unsupported')
  })
})

describe('describeUpdateChannel', () => {
  it('names every channel', () => {
    for (const channel of ['gui-feed', 'staged-updater', 'source-checkout', 'unsupported'] as const) {
      expect(describeUpdateChannel(channel).length).toBeGreaterThan(5)
    }
  })
})
