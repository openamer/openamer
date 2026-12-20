import { atom } from 'nanostores'

// A change signal for "the working tree moved", which is what lets the filesystem
// views stop polling. The agent can only touch files by running a tool, so the
// message stream's `tool.complete` — especially one carrying an inline_diff — is
// an exact trigger. The coding rail, the review pane and the file tree listen to
// this tick and re-read; when the agent is idle they do nothing at all.

export const $workspaceChangeTick = atom(0)

// What to re-read on the next consume. The file tree wants narrow answers: a set
// of directories it can re-read as a surgical subtree. Only when we cannot name
// the touched paths — a terminal command, or a path that does not resolve to a
// tree id — does it fall back to a whole-tree rescan via `full`. Coarse listeners
// (rail, review) ignore both fields and just react to the tick.
let pendingDirs = new Set<string>()
let pendingFull = false

/** Take the accumulated change and reset it (the tree is the consumer here). */
export function consumeWorkspaceChange(): { dirs: string[]; full: boolean } {
  const change = { dirs: [...pendingDirs], full: pendingFull }

  pendingDirs = new Set<string>()
  pendingFull = false

  return change
}

// Parent directory of an absolute path, POSIX (`/a/b`) or Windows (`C:/a/b`).
// null means "relative, or nothing we can anchor to the tree", which the caller
// must treat as "rescan everything to stay correct".
function parentDirOf(target: string): null | string {
  const normalized = target.replace(/\\/g, '/').replace(/\/+$/, '')
  const isAbsolute = normalized.startsWith('/') || /^[a-z]:\//i.test(normalized)

  if (!isAbsolute) {
    return null
  }

  const lastSlash = normalized.lastIndexOf('/')

  return lastSlash >= 0 ? normalized.slice(0, lastSlash) : null
}

// Edits arrive in bursts (one turn writes several files), so the tick is
// throttled: fire on the leading edge for immediate feedback, then at most once
// per window, with one trailing fire so the last edit of the burst still counts.
const THROTTLE_MS = 500
let lastEmitAt = 0
let trailingEmit: null | ReturnType<typeof setTimeout> = null

function emitTick(): void {
  lastEmitAt = Date.now()
  $workspaceChangeTick.set($workspaceChangeTick.get() + 1)
}

/** @param changedPath absolute path a tool touched; omit it (or pass something
 *  relative / unknowable) to force a full-tree rescan. */
export function notifyWorkspaceChanged(changedPath?: string): void {
  const dir = changedPath ? parentDirOf(changedPath) : null

  if (dir) {
    pendingDirs.add(dir)
  } else {
    pendingFull = true
  }

  const sinceLastEmit = Date.now() - lastEmitAt

  if (sinceLastEmit >= THROTTLE_MS) {
    if (trailingEmit) {
      // The burst is over sooner than the throttle assumed; a pending trailing
      // fire would only duplicate this one.
      clearTimeout(trailingEmit)
      trailingEmit = null
    }

    emitTick()

    return
  }

  if (trailingEmit) {
    return
  }

  trailingEmit = setTimeout(() => {
    trailingEmit = null
    emitTick()
  }, THROTTLE_MS - sinceLastEmit)
}

// Tool names that can touch the working tree; everything else (reading, search,
// web) never does and must not cost a refresh. Note the absence of a bare `file`
// token: it also matched the read-only read_file / search_files / list_files and
// so fired a git probe on the most common tool of all. Real writers either carry
// a verb (write_file, apply_patch, …) or an inline_diff, which is checked first.
const MUTATING_WORDS = [
  'terminal',
  'shell',
  'exec',
  'bash',
  'command',
  'write',
  'edit',
  'patch',
  'replace',
  'apply',
  'create',
  'delete',
  'remove',
  'move',
  'rename',
  'mkdir',
  'format'
]

const MUTATING_TOOL_RE = new RegExp(MUTATING_WORDS.join('|'), 'i')

/** True when a finished tool may have changed files: it carries a diff, or its
 *  name says filesystem/terminal work. */
export function toolMayMutateFiles(payload: { name?: unknown; tool?: unknown; inline_diff?: unknown }): boolean {
  const diff = payload.inline_diff

  if (typeof diff === 'string' && diff.trim()) {
    return true
  }

  return MUTATING_TOOL_RE.test(String(payload.name ?? payload.tool ?? ''))
}

// Argument keys a single-file writer or mover uses for its target. A hit lets the
// tree re-read just that directory; a miss (terminal, several paths, an unusual
// schema) means a full rescan.
const PATH_ARG_KEYS = ['path', 'file_path', 'filename', 'file', 'target_file', 'new_path', 'dest', 'destination']

/** Best-effort absolute path a finished tool touched, read from its arguments —
 *  undefined (→ full rescan) for terminal, opaque or multi-path mutations. */
export function toolChangedPath(payload: { args?: unknown; arguments?: unknown }): string | undefined {
  const args = payload.args ?? payload.arguments

  if (!args || typeof args !== 'object') {
    return undefined
  }

  const record = args as Record<string, unknown>

  // Key order decides the answer, so iterate the known keys rather than the
  // payload's own property order.
  for (const key of PATH_ARG_KEYS) {
    const value = record[key]

    if (typeof value === 'string' && value.trim()) {
      return value.trim()
    }
  }

  return undefined
}
