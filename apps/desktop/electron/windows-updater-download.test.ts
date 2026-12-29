import { describe, expect, it } from 'vitest'

import { windowsUpdaterAssetName, windowsUpdaterDownloadUrl } from './windows-updater-download'

describe('windowsUpdaterAssetName', () => {
  it('matches the release asset name of the setup window', () => {
    expect(windowsUpdaterAssetName('2026.12.29')).toBe('OpenAmer-Setup-261229-win-x64.exe')
  })

  it('is empty for a version that is not YYYY.MM.DD', () => {
    expect(windowsUpdaterAssetName('2026.12')).toBe('')
  })
})

describe('windowsUpdaterDownloadUrl', () => {
  it('points at the vYYMMDD release tag', () => {
    expect(windowsUpdaterDownloadUrl('2026.12.29')).toBe(
      'https://github.com/openamer/openamer/releases/download/v261229/OpenAmer-Setup-261229-win-x64.exe'
    )
  })

  it('is empty when the tag cannot be derived', () => {
    expect(windowsUpdaterDownloadUrl('')).toBe('')
  })
})
