import { invoke } from '@tauri-apps/api/core'
import { listen, type UnlistenFn } from '@tauri-apps/api/event'
import { atom, computed } from 'nanostores'

import { $lang } from './i18n'
import {
  countDone,
  mergeManifest,
  shouldResetBeforeStart,
  type StageInfo,
  type StageRecord,
  type StageState
} from './update-progress-state'

/*
 * Bootstrap state store — single source of truth for installer screens.
 *
 * Lives in nanostores per the project's TypeScript guidelines (apps/desktop
 * AGENTS.md): "Prefer small nanostores over component state when state is
 * shared, reused, or read by distant UI."
 *
 * One channel from Rust ('bootstrap' event), discriminated by payload.type.
 * We translate those events into typed atom updates here so the rest of
 * the app only deals with React-friendly state.
 */

// ---------------------------------------------------------------------------
// Types — mirror src-tauri/src/events.rs
// ---------------------------------------------------------------------------

// StageInfo / StageState / StageRecord live in ./update-progress-state so the
// pure progress rules and the store share ONE definition (a duplicate type
// drifted once already: the module's StageInfo lacked `category`).
export type { StageInfo, StageRecord, StageState }

export interface BootstrapStateModel {
  status: 'idle' | 'running' | 'completed' | 'failed'
  protocolVersion: number | null
  stages: Record<string, StageRecord>
  stageOrder: string[]
  currentStage: string | null
  installRoot: string | null
  error: string | null
  logs: Array<{ stage?: string; line: string; stream?: 'stdout' | 'stderr' }>
}

const INITIAL: BootstrapStateModel = {
  status: 'idle',
  protocolVersion: null,
  stages: {},
  stageOrder: [],
  currentStage: null,
  installRoot: null,
  error: null,
  logs: []
}

// ---------------------------------------------------------------------------
// Atoms
// ---------------------------------------------------------------------------

export type Route = 'language' | 'welcome' | 'progress' | 'success' | 'failure'

/// How the installer was launched, mirrored from src-tauri AppMode.
/// 'install' = first-run onboarding (bare launch). 'update' = driven by the
/// desktop app handing off via `OpenAmer-Setup.exe --update`.
export type AppMode = 'install' | 'update'

// The installer opens on the language question, the way an OS installer does.
// Update mode skips it: the desktop already handed off a known locale.
export const $route = atom<Route>('language')
export const $mode = atom<AppMode>('install')
export const $bootstrap = atom<BootstrapStateModel>(INITIAL)
export const $logPath = atom<string | null>(null)
export const $openamerHome = atom<string | null>(null)

export const $progress = computed($bootstrap, (b) =>
  countDone(b.stageOrder, b.stages)
)

/** Apply a stage transition: stamp `startedAt` on the running edge, track the
 * active stage. Shared by the live Rust handler and the fake-boot preview so the
 * two behave identically. */
function withStageState(
  cur: BootstrapStateModel,
  name: string,
  state: StageState,
  durationMs?: number,
  error?: string
): BootstrapStateModel {
  const existing = cur.stages[name]

  if (!existing) {return cur}

  return {
    ...cur,
    stages: {
      ...cur.stages,
      [name]: {
        ...existing,
        state,
        startedAt: state === 'running' ? (existing.startedAt ?? Date.now()) : existing.startedAt,
        durationMs,
        error
      }
    },
    currentStage: state === 'running' ? name : cur.currentStage
  }
}

// ---------------------------------------------------------------------------
// Tauri event subscription
// ---------------------------------------------------------------------------

interface BootstrapManifestEvent {
  type: 'manifest'
  stages: StageInfo[]
  protocolVersion: number | null
}

interface BootstrapStageEvent {
  type: 'stage'
  name: string
  state: StageState
  durationMs?: number
  error?: string
}

interface BootstrapLogEvent {
  type: 'log'
  stage?: string
  line: string
  stream?: 'stdout' | 'stderr'
}

interface BootstrapCompleteEvent {
  type: 'complete'
  installRoot: string
  marker: unknown
}

interface BootstrapFailedEvent {
  type: 'failed'
  stage?: string
  error: string
}

type BootstrapEvent =
  | BootstrapManifestEvent
  | BootstrapStageEvent
  | BootstrapLogEvent
  | BootstrapCompleteEvent
  | BootstrapFailedEvent

let unlisten: UnlistenFn | null = null

export async function initialize(): Promise<void> {
  if (unlisten) {return}

  // Dev-only isolated preview (see runFakeBoot): drive the screens in a plain
  // browser, no Tauri backend, no real install.
  const fake = fakeMode()

  if (fake) {
    unlisten = () => {}
    $logPath.set('~/.openamer/logs/bootstrap-installer.log')
    $openamerHome.set('~/.openamer')
    $mode.set(fake === 'update' ? 'update' : 'install')

    // Update auto-runs (it's a hand-off); install/failure wait for the welcome click.
    if (fake === 'update') {void runFakeBoot('update')}

    return
  }

  // Pull static info on mount for the diagnostics footer.
  try {
    const [logPath, openamerHome, mode] = await Promise.all([
      invoke<string>('get_log_path'),
      invoke<string>('get_openamer_home'),
      invoke<AppMode>('get_mode')
    ])

    $logPath.set(logPath)
    $openamerHome.set(openamerHome)
    $mode.set(mode)

    if (mode === 'update' && $route.get() === 'language') {
      $route.set('welcome')
    }
  } catch (err) {
    console.warn('failed to fetch installer paths', err)
  }

  unlisten = await listen<BootstrapEvent>('bootstrap', (event) => {
    const payload = event.payload
    const cur = $bootstrap.get()

    switch (payload.type) {
      case 'manifest': {
        // A manifest can arrive more than once: Rust re-emits it when a
        // duplicate `start_update` call finds an update already running.
        // Rebuilding the stage map with `state: null` for every stage threw
        // away the progress that had already been reported, which is what made
        // the dialog read "0 of 3 steps complete" for the whole run
        // (measured 2026-11-02). Merge instead: a stage we already know keeps
        // its state, only a genuinely new stage starts out unknown.
        const merged = mergeManifest(
          { stageOrder: cur.stageOrder, stages: cur.stages },
          payload.stages
        )

        $bootstrap.set({
          ...cur,
          status: 'running',
          protocolVersion: payload.protocolVersion,
          stages: merged.stages,
          stageOrder: merged.stageOrder,
          currentStage: cur.currentStage && merged.stages[cur.currentStage]?.state === 'running'
            ? cur.currentStage : null,
          installRoot: cur.installRoot,
          error: cur.error,
          logs: cur.logs
        })
        $route.set('progress')

        break
      }

      case 'stage': {
        if (!cur.stages[payload.name]) {
          console.warn('stage event for unknown stage', payload.name)

          break
        }

        $bootstrap.set(
          withStageState(cur, payload.name, payload.state, payload.durationMs, payload.error)
        )

        break
      }

      case 'log': {
        const logs = [...cur.logs, { stage: payload.stage, line: payload.line, stream: payload.stream }]
        // Keep the rolling buffer bounded so the UI doesn't get OOM'd
        // during a long install (playwright chromium download is ~10k lines).
        const trimmed = logs.length > 2000 ? logs.slice(-2000) : logs
        $bootstrap.set({ ...cur, logs: trimmed })

        break
      }

      case 'complete':
        $bootstrap.set({
          ...cur,
          status: 'completed',
          installRoot: payload.installRoot,
          currentStage: null
        })

        // Install: show the "launch OpenAmer" success screen. Update: this is a
        // hand-off — the installer relaunches the desktop and exits within a
        // few hundred ms, so routing to success just flashes that screen
        // before the window closes. Stay on progress until we exit.
        if ($mode.get() !== 'update') {
          $route.set('success')
        }

        break

      case 'failed':
        $bootstrap.set({
          ...cur,
          status: 'failed',
          error: payload.error,
          currentStage: null
        })
        $route.set('failure')

        break
    }
  })

  // Update mode is a hand-off, not a user-initiated flow: the desktop already
  // exited and re-launched us as `--update`. Kick the update immediately so
  // the user lands on progress, not a redundant "click to update" screen.
  if ($mode.get() === 'update') {
    void startUpdate()
  }
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

export async function startInstall(opts?: { branch?: string; language?: string }): Promise<void> {
  const fake = fakeMode()

  if (fake) {
    void runFakeBoot(fake === 'failure' ? 'failure' : 'install')

    return
  }

  // Reset before kicking off so a retry from the failure screen clears
  // the previous run's state.
  $bootstrap.set(INITIAL)
  $route.set('progress')
  await invoke('start_bootstrap', {
    args: {
      commit: null,
      branch: opts?.branch ?? null,
      include_desktop: true,
      language: opts?.language ?? $lang.get(),
      openamer_home: null
    }
  })
}

export async function startUpdate(): Promise<void> {
  if (fakeMode()) {
    void runFakeBoot('update')

    return
  }

  // Update is driven by the desktop handing off (OpenAmer-Setup.exe --update);
  // there's no welcome click. Reset + jump straight to progress, then let the
  // Rust side stream the synthetic update manifest.
  //
  // The reset is conditional: Rust auto-starts the update from `.setup()`, so
  // by the time the WebView mounts, the update is ALREADY running and its
  // stage events have arrived. Resetting unconditionally wiped that progress
  // and made the dialog read "0 of 3 steps complete" for the whole run
  // (measured 2026-11-02).
  if (shouldResetBeforeStart($bootstrap.get().status)) {
    $bootstrap.set(INITIAL)
  }

  $route.set('progress')
  await invoke('start_update')
}

export async function cancelInstall(): Promise<void> {
  if (fakeMode()) {
    fakeCancelled = true

    return
  }

  await invoke('cancel_bootstrap')
}

export async function launchOpenAmerDesktop(): Promise<void> {
  if (fakeMode()) {throw new Error('Preview mode — launching is disabled.')}
  const installRoot = $bootstrap.get().installRoot

  if (!installRoot) {throw new Error('no install root')}
  await invoke('launch_openamer_desktop', { installRoot })
}

export async function openLogDir(): Promise<void> {
  if (fakeMode()) {return}
  await invoke('open_log_dir')
}

/**
 * Open the installer's own log file in whatever the OS uses for text files.
 *
 * The live-output panel is a scrollback that dies with the window; the log file
 * is the durable copy of the same lines (with timestamps and stage tags), which
 * is what you attach when the update did not do what you expected. Falls back to
 * the folder when the binary predates `open_log_file` (an update that started
 * before the window itself was updated), so the button never dead-ends.
 */
export async function openLogFile(): Promise<void> {
  if (fakeMode()) {return}

  try {
    await invoke('open_log_file')
  } catch {
    await invoke('open_log_dir')
  }
}

// ---------------------------------------------------------------------------
// Dev-only isolated preview ("fake boot")
//
// Synthesises the manifest + stage/log events Rust normally streams, so the
// whole reskin can be reviewed in a plain browser (`npm run dev`):
//   ?fake=install   welcome → [ INSTALL ] → success
//   ?fake=update    auto-runs the granular update flow
//   ?fake=failure   install that fails partway
// Gated on import.meta.env.DEV → stripped from the shipped Tauri bundle.
// ---------------------------------------------------------------------------

type FakeMode = 'install' | 'update' | 'failure'

function fakeMode(): FakeMode | null {
  if (!import.meta.env.DEV || typeof window === 'undefined') {return null}
  const v = new URLSearchParams(window.location.search).get('fake')

  return v === 'install' || v === 'update' || v === 'failure' ? v : null
}

interface FakeStage {
  name: string
  title: string
}

const FAKE_INSTALL_STAGES: FakeStage[] = [
  { name: 'system-packages', title: 'System packages' },
  { name: 'uv', title: 'uv' },
  { name: 'python', title: 'Python environment' },
  { name: 'repo', title: 'OpenAmer repository' },
  { name: 'dependencies', title: 'Python dependencies' },
  { name: 'node', title: 'Node runtime' },
  { name: 'desktop', title: 'Desktop app' }
]

const FAKE_UPDATE_STAGES: FakeStage[] = [
  { name: 'handoff', title: 'Preparing to update' },
  { name: 'update', title: 'Downloading the latest version' },
  { name: 'rebuild', title: 'Rebuilding the desktop app' },
  { name: 'install', title: 'Installing the update' }
]

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

let fakeRunning = false
let fakeCancelled = false

const fakeStage = (name: string, state: StageState, durationMs?: number, error?: string) =>
  $bootstrap.set(withStageState($bootstrap.get(), name, state, durationMs, error))

const fakeLog = (stage: string, line: string, stream: 'stdout' | 'stderr' = 'stdout') =>
  $bootstrap.set({ ...$bootstrap.get(), logs: [...$bootstrap.get().logs, { stage, line, stream }] })

const fakeFail = (error: string) =>
  $bootstrap.set({ ...$bootstrap.get(), error, status: 'failed', currentStage: null })

/*
 * Preview output shaped like the real `openamer update` stream (same prefixes,
 * same long git/pip lines, one stderr line) so the details panel is reviewed
 * against realistic material: line numbers, wrapping, filtering and stderr
 * styling are only meaningful if the preview is not six tidy sentences.
 */
const FAKE_LOG_SCRIPT: Record<string, Array<[string, 'stdout' | 'stderr']>> = {
  handoff: [
    ['[handoff] force-killed 2 process(es) still running from this install’s venv: [18172, 23664]', 'stdout'],
    ['  ✓ stopped PID 4692', 'stdout'],
    ['  ✓ stopped PID 25352', 'stdout'],
    ['→ Fetching updates…', 'stdout']
  ],
  update: [
    ['  ⚠ Currently on branch ‘fix/recall-archive-marking’ — switching to main for update…', 'stdout'],
    ['→ Local changes detected — stashing before update…', 'stdout'],
    ['Saved working directory and index state On fix/recall-archive-marking: openamer-update-autostash-20261201-015735', 'stdout'],
    ['→ Found 5 new commit(s)', 'stdout'],
    ['→ Pulling updates…', 'stdout'],
    ['  ⚠ Snapshot: skipping state.db (1.6 GB exceeds 1.0 GB limit)', 'stderr'],
    ['  ◆ Pre-update snapshot: 20261201-015728-pre-update', 'stdout'],
    ['→ Restoring local changes…', 'stdout'],
    ['  ✓ Cleared 108 stale __pycache__ directories', 'stdout'],
    ['  ✓ Dependency spec unchanged and venv imports clean — skipping the reinstall', 'stdout']
  ],
  rebuild: [
    ['→ Checking if desktop app needs rebuilding…', 'stdout'],
    ['→ Building the desktop app (electron-vite build && electron-builder --dir)…', 'stdout'],
    ['    rendering chunks … dist/assets/index-Ck2e9QpF.js 2,184.31 kB │ gzip: 612.44 kB', 'stdout'],
    ['    electron-main.mjs 405.58 kB │ built in 8.42s', 'stdout'],
    ['  ✓ Desktop app rebuilt', 'stdout']
  ],
  install: [
    ['→ Replacing the previous installation…', 'stdout'],
    ['  ✓ Wrote .openamer-installed marker', 'stdout'],
    ['→ Relaunching OpenAmer…', 'stdout']
  ]
}

async function runFakeBoot(kind: FakeMode): Promise<void> {
  if (fakeRunning) {return}
  fakeRunning = true
  fakeCancelled = false

  try {
    const stages = kind === 'update' ? FAKE_UPDATE_STAGES : FAKE_INSTALL_STAGES

    const cancelled = () => {
      if (!fakeCancelled) {return false}
      fakeFail(kind === 'update' ? 'Update cancelled.' : 'Install cancelled.')
      $route.set('failure')

      return true
    }

    $bootstrap.set({
      ...INITIAL,
      status: 'running',
      installRoot: 'C:\\Users\\damir\\AppData\\Local\\openamer-laptop',
      stageOrder: stages.map((s) => s.name),
      stages: Object.fromEntries(
        stages.map((s): [string, StageRecord] => [
          s.name,
          { info: { ...s, category: kind, needs_user_input: false }, state: null }
        ])
      )
    })
    $route.set('progress')

    // Blow up midway in the failure preview so the failure screen shows.
    const failAt = kind === 'failure' ? stages[Math.floor(stages.length / 2)]?.name : null

    for (const s of stages) {
      if (cancelled()) {return}
      fakeStage(s.name, 'running')

      const durationMs = 1400 + Math.floor(Math.random() * 2200)

      const script = FAKE_LOG_SCRIPT[s.name] ?? [
        [`[${s.name}] ${s.title.toLowerCase()} — working…`, 'stdout' as const]
      ]

      for (const [line, stream] of script) {
        await sleep(durationMs / Math.max(1, script.length))

        if (cancelled()) {return}
        fakeLog(s.name, line, stream)
      }

      if (s.name === failAt) {
        fakeStage(s.name, 'failed', durationMs, 'Simulated failure for preview.')
        fakeFail('Simulated failure for preview (fake boot).')
        $route.set('failure')

        return
      }

      fakeStage(s.name, 'succeeded', durationMs)
    }

    $bootstrap.set({ ...$bootstrap.get(), status: 'completed', currentStage: null })

    // Install lands on success; update stays on progress (the real updater
    // relaunches the desktop and exits from there).
    if (kind !== 'update') {$route.set('success')}
  } finally {
    fakeRunning = false
  }
}
