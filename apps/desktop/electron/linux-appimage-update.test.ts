import { describe, expect, it } from 'vitest'

import {
  appImageAssetName,
  appImageDownloadUrl,
  canSelfUpdateAppImage,
  releaseTagForVersion
} from './linux-appimage-update'

describe('releaseTagForVersion', () => {
  it('maps a calendar version to the daily release tag', () => {
    expect(releaseTagForVersion('2026.12.29')).toBe('v261229')
    expect(releaseTagForVersion('2027.01.05')).toBe('v270105')
  })

  it('refuses anything that is not a YYYY.MM.DD version', () => {
    expect(releaseTagForVersion('')).toBe('')
    expect(releaseTagForVersion('0.0.2')).toBe('')
    expect(releaseTagForVersion('nonsense')).toBe('')
  })
})

describe('appImageDownloadUrl', () => {
  it('points at the release asset of that version', () => {
    expect(appImageAssetName('2026.12.29')).toBe('OpenAmer-2026.12.29-linux-x86_64.AppImage')
    expect(appImageDownloadUrl('2026.12.29')).toBe(
      'https://github.com/openamer/openamer/releases/download/v261229/OpenAmer-2026.12.29-linux-x86_64.AppImage'
    )
  })

  it('is empty when the version cannot be mapped', () => {
    expect(appImageDownloadUrl('nonsense')).toBe('')
  })
})

describe('canSelfUpdateAppImage', () => {
  it('is true only for a Linux AppImage (APPIMAGE path set)', () => {
    expect(canSelfUpdateAppImage({ platform: 'linux', appImagePath: '/home/u/OpenAmer.AppImage' })).toBe(true)
    expect(canSelfUpdateAppImage({ platform: 'linux', appImagePath: '' })).toBe(false)
    expect(canSelfUpdateAppImage({ platform: 'darwin', appImagePath: '/x/OpenAmer.AppImage' })).toBe(false)
    expect(canSelfUpdateAppImage({ platform: 'win32', appImagePath: '/x/OpenAmer.AppImage' })).toBe(false)
  })
})
