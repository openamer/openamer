type SshConnectionDraft = {
  sshHost: string
  sshUser: string
  sshPort: number | null
  sshKeyPath: string
  sshRemoteOpenAmerPath: string
}

type SshConfigDefaults = {
  identityFile?: string | null
  port?: number | null
  user?: string | null
}

// ssh-config states the port only when it is not the default, and the draft
// stores the default as "unset" so the UI can show a placeholder instead of a
// literal 22.
const IMPLICIT_SSH_PORT = 22

// Everything except the host name is host-specific, so switching hosts resets
// the dependent fields rather than carrying one machine's user/key/path over to
// another. Re-picking the current host returns the same object, which keeps
// memoized selectors downstream from re-rendering for nothing.
function selectSshHost<T extends SshConnectionDraft>(state: T, host: string): T {
  if (host === state.sshHost) {
    return state
  }

  return {
    ...state,
    sshHost: host,
    sshUser: '',
    sshPort: null,
    sshKeyPath: '',
    sshRemoteOpenAmerPath: ''
  }
}

// ssh-config resolution is asynchronous and may answer after the user has
// selected a different host; those stale answers must not fill in fields for the
// host that is no longer active. Anything the user typed wins over the resolved
// default, and a resolved port of 22 collapses back to null to match the draft's
// "unset" convention.
function enrichSelectedSshHost<T extends SshConnectionDraft>(
  state: T,
  host: string,
  resolved: SshConfigDefaults
): T {
  if (state.sshHost !== host) {
    return state
  }

  return {
    ...state,
    sshUser: state.sshUser || resolved.user || '',
    sshPort: state.sshPort ?? (resolved.port === IMPLICIT_SSH_PORT ? null : (resolved.port ?? null)),
    sshKeyPath: state.sshKeyPath || resolved.identityFile || ''
  }
}

export { enrichSelectedSshHost, selectSshHost }
