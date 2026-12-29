import { describe, expect, it } from 'vitest'

import {
  detectLinuxPackageKind,
  linuxPackageAssetName,
  linuxPackageDownloadUrl,
  linuxPackageInstallArgs
} from './linux-package-update'

describe('linuxPackageAssetName', () => {
  it('uses the release asset names of the deb and rpm targets', () => {
    expect(linuxPackageAssetName('2026.12.29', 'deb')).toBe('OpenAmer-2026.12.29-linux-amd64.deb')
    expect(linuxPackageAssetName('2026.12.29', 'rpm')).toBe('OpenAmer-2026.12.29-linux-x86_64.rpm')
  })
})

describe('linuxPackageDownloadUrl', () => {
  it('points at the daily release tag of that version', () => {
    expect(linuxPackageDownloadUrl('2026.12.29', 'deb')).toBe(
      'https://github.com/openamer/openamer/releases/download/v261229/OpenAmer-2026.12.29-linux-amd64.deb'
    )
  })

  it('is empty for a version that is not YYYY.MM.DD', () => {
    expect(linuxPackageDownloadUrl('nonsense', 'deb')).toBe('')
  })
})

describe('linuxPackageInstallArgs', () => {
  it('reinstalls a deb with dpkg -i and an rpm with rpm -U', () => {
    expect(linuxPackageInstallArgs('deb', '/tmp/x.deb')).toEqual(['dpkg', '-i', '/tmp/x.deb'])
    expect(linuxPackageInstallArgs('rpm', '/tmp/x.rpm')).toEqual([
      'rpm',
      '-U',
      '--replacepkgs',
      '/tmp/x.rpm'
    ])
  })
})

describe('detectLinuxPackageKind', () => {
  it('asks dpkg-query first and falls back to rpm', () => {
    const calls: string[] = []
    const run = (command: string) => {
      calls.push(command)

      return command === 'rpm'
    }

    expect(detectLinuxPackageKind('/opt/OpenAmer/openamer', run)).toBe('rpm')
    expect(calls).toEqual(['dpkg-query', 'rpm'])
  })

  it('returns deb when dpkg-query owns the path', () => {
    expect(detectLinuxPackageKind('/opt/OpenAmer/openamer', () => true)).toBe('deb')
  })

  it('returns null when no package manager owns the executable', () => {
    expect(detectLinuxPackageKind('/home/u/OpenAmer/openamer', () => false)).toBe(null)
  })
})
