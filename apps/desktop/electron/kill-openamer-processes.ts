/**
 * kill-openamer-processes.ts
 *
 * On Windows, closing the desktop app (the X button) must also tear down every
 * OTHER OpenAmer process that holds the install tree / venv shim locked — the
 * detached `session_to_brain.py --watch` watcher, the `openamer.exe` launcher
 * shim, and any stray `openamer serve` backend. The `before-quit` handler only
 * knows about the backend child it spawned; these siblings are spawned
 * detached (`proc.unref()`) or by other entry points, so they survive quit and
 * keep `openamer update` from replacing the venv (WinError 32 / access-denied).
 *
 * We enumerate processes whose command line references the OpenAmer INSTALL
 * ROOT (the `openamer-agent` tree that `openamer update` replaces — NOT the
 * whole OPENAMER_HOME, which also contains the CDP Chrome profile and the
 * uv-based helper scripts that don't lock the venv shim) and tree-kill them,
 * excluding the current process and its ancestor chain.
 *
 * The ancestor chain matters: the Electron app is a descendant of the
 * `openamer.exe` launcher shim (openamer.exe -> venv python -> uv python ->
 * OpenAmer.exe). A `taskkill /T` on the shim would reap the app itself
 * mid-`before-quit`. The ancestors exit on their own once the app quits (each
 * parent waits on its child), so we leave them alone and only tree-kill the
 * detached siblings that would otherwise survive.
 *
 * Extracted into its own dependency-free module (no electron import) so the
 * PID-filtering and kill orchestration can be unit-tested with injected deps,
 * matching the backend-child.ts / windows-child-options.ts pattern.
 */

import { execFileSync } from 'node:child_process'

export interface OpenAmerProcessInfo {
  pid: number
  parentPid: number
  /** Full command line, when the enumerator can supply one. */
  commandLine?: string
}

/**
 * Processes a desktop quit must never reap.
 *
 * Measured 2026-12-24 20:43 local: closing the app froze the cron ticker (102
 * active jobs stopped firing) and killed a running interactive agent session,
 * because the purge reaps every process whose command line contains the install
 * root and both carry that path. They are USERS of the install, not leftovers
 * that lock it — the updater stops them itself when it needs the tree.
 */
const PROTECTED_COMMAND_MARKERS = ['gateway run', 'openamer_cli.main gateway']

export function isProtectedOpenAmerProcess(info: OpenAmerProcessInfo): boolean {
  const cmd = (info.commandLine || '').trim()

  if (!cmd) {
    return false
  }

  const lower = cmd.toLowerCase()

  if (PROTECTED_COMMAND_MARKERS.some(marker => lower.includes(marker))) {
    return true
  }

  // A bare launcher with no arguments is an interactive CLI agent session a
  // human started. Measured shape on this install (2026-12-24):
  //   "…\venv\Scripts\python.exe" "…\venv\Scripts\openamer.exe"
  // i.e. the venv shim wrapping the console entry point, no args after it. A
  // leftover shim always has the app as its child and cannot linger alone.
  return /openamer\.exe"?$/i.test(cmd) && !/\s--?\w/.test(cmd.slice(cmd.toLowerCase().lastIndexOf('openamer.exe')))
}

export interface KillOpenAmerProcessesDeps {
  /** Defaults to the real platform check; injectable for tests. */
  isWindows?: boolean
  /** The current process pid (defaults to process.pid); injectable for tests. */
  selfPid?: number
  /** Enumerate processes whose command line references `installRoot`, excluding `selfPid`. */
  listOpenAmerProcesses: (installRoot: string, selfPid: number) => OpenAmerProcessInfo[]
  /** Tree-kill a pid (taskkill /PID <pid> /T /F). */
  killProcessTree: (pid: number) => void
}

/**
 * Enumerate processes whose command line references `installRoot`. Returns pid
 * + parentPid for every match INCLUDING the current process, so the caller can
 * walk the ancestor chain from selfPid (the app's parent shim also references
 * the install root and must be skipped, not killed). Uses PowerShell
 * `Get-CimInstance Win32_Process` (the modern replacement for the deprecated
 * `wmic`); the root is passed via an environment variable to avoid PowerShell
 * quoting/escaping hazards with backslash paths.
 */
export function listOpenAmerProcessesViaPowerShell(
  installRoot: string,
  _selfPid: number
): OpenAmerProcessInfo[] {
  const script = [
    '$root = $env:OPENAMER_KILL_ROOT',
    // The command line is emitted base64-encoded: it can contain spaces, quotes
    // and colons, and the caller needs it verbatim to protect live gateway /
    // interactive-session processes from the purge.
    'Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -and $_.CommandLine.Contains($root) } | ForEach-Object { "{0}:{1}:{2}" -f $_.ProcessId, $_.ParentProcessId, [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($_.CommandLine)) }'
  ].join('; ')

  let out = ''

  try {
    out = execFileSync(
      'powershell',
      ['-NoProfile', '-NonInteractive', '-Command', script],
      {
        env: {
          ...process.env,
          OPENAMER_KILL_ROOT: installRoot
        },
        encoding: 'utf8',
        windowsHide: true
      }
    )
  } catch {
    // PowerShell unavailable or the query failed — return empty and let the
    // caller's shim-unlock wait be the real gate.
    return []
  }

  const result: OpenAmerProcessInfo[] = []

  for (const line of out.split(/\r?\n/)) {
    const trimmed = line.trim()
    const match = /^(\d+):(\d+)(?::([A-Za-z0-9+/=]*))?$/.exec(trimmed)

    if (!match) {
      continue
    }

    const info: OpenAmerProcessInfo = { pid: Number(match[1]), parentPid: Number(match[2]) }

    if (match[3]) {
      try {
        info.commandLine = Buffer.from(match[3], 'base64').toString('utf8')
      } catch {
        info.commandLine = ''
      }
    }

    result.push(info)
  }

  return result
}

/**
 * Tree-kill a pid via `taskkill /PID <pid> /T /F`. Best-effort: a process that
 * already exited (or is unkillable) is swallowed — the caller's shim-unlock
 * wait is the real gate.
 */
export function killProcessTreeViaTaskkill(pid: number): void {
  if (!Number.isInteger(pid) || pid <= 0) {
    return
  }

  try {
    execFileSync('taskkill', ['/PID', String(pid), '/T', '/F'], {
      stdio: 'ignore',
      windowsHide: true
    })
  } catch {
    // Already gone, or no permission — best effort.
  }
}

/**
 * Compute the ancestor chain of `pid` (itself excluded) by walking parentPid
 * links through `pidToParent`. Returns the set of ancestor pids.
 */
export function computeAncestorChain(pid: number, processes: OpenAmerProcessInfo[]): Set<number> {
  const pidToParent = new Map<number, number>()

  for (const info of processes) {
    pidToParent.set(info.pid, info.parentPid)
  }

  const ancestors = new Set<number>()
  let cursor = pidToParent.get(pid)

  // Guard against cycles / runaway with a bounded walk.
  let steps = 0

  while (cursor !== undefined && cursor > 0 && steps < 64) {
    if (ancestors.has(cursor)) {
      break
    }

    ancestors.add(cursor)
    cursor = pidToParent.get(cursor)
    steps += 1
  }

  return ancestors
}

/**
 * Kill every OpenAmer process (other than the current one and its ancestors)
 * whose command line references `installRoot`. Returns the list of PIDs that
 * were killed so the caller can log them. No-op off Windows.
 */
export function killOtherOpenAmerProcesses(installRoot: string, deps: KillOpenAmerProcessesDeps): number[] {
  const isWindows = deps.isWindows ?? process.platform === 'win32'

  if (!isWindows) {
    return []
  }

  const selfPid = deps.selfPid ?? process.pid
  const processes = deps.listOpenAmerProcesses(installRoot, selfPid)
  const ancestors = computeAncestorChain(selfPid, processes)

  const killed: number[] = []

  for (const info of processes) {
    // Skip the current process and its ancestor chain — those exit on their own
    // once the app quits, and tree-killing them would reap the app
    // mid-before-quit.
    if (info.pid === selfPid || ancestors.has(info.pid)) {
      continue
    }

    // Skip live gateway / interactive-session processes: they use the install,
    // they do not lock it against the updater. Reaping them on every window
    // close is what froze the cron ticker and killed running sessions
    // (measured 2026-12-24 20:43).
    if (isProtectedOpenAmerProcess(info)) {
      continue
    }

    deps.killProcessTree(info.pid)
    killed.push(info.pid)
  }

  return killed
}
