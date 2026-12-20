import { describe, expect, it } from 'vitest'

import { enrichSelectedSshHost, selectSshHost } from './ssh-host-selection'

// A draft that already carries values for one host, so switching hosts has
// something to clear.
const linuxDraft = {
  mode: 'ssh',
  sshHost: 'linux-box',
  sshUser: 'operator',
  sshPort: 2222,
  sshKeyPath: '/keys/linux',
  sshRemoteOpenAmerPath: '/opt/openamer'
}

describe('selectSshHost', () => {
  it('wipes the host-specific fields when a different host is picked', () => {
    expect(selectSshHost(linuxDraft, 'mac-box')).toEqual({
      mode: 'ssh',
      sshHost: 'mac-box',
      sshUser: '',
      sshPort: null,
      sshKeyPath: '',
      sshRemoteOpenAmerPath: ''
    })
  })

  it('returns the very same object when the host is unchanged', () => {
    expect(selectSshHost(linuxDraft, linuxDraft.sshHost)).toBe(linuxDraft)
  })

  it('applies resolved ssh defaults only to the host that produced them', () => {
    const macDraft = selectSshHost(linuxDraft, 'mac-box')

    expect(
      enrichSelectedSshHost(macDraft, 'mac-box', {
        identityFile: '~/.ssh/id_ed25519',
        port: 22,
        user: 'openamer'
      })
    ).toMatchObject({
      sshHost: 'mac-box',
      sshUser: 'openamer',
      sshPort: null,
      sshKeyPath: '~/.ssh/id_ed25519'
    })

    // A result that arrives after the user switched back to linux-box is dropped.
    expect(enrichSelectedSshHost(linuxDraft, 'mac-box', { user: 'wrong' })).toBe(linuxDraft)
  })
})
