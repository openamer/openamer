import { useStore } from '@nanostores/react'
import clsx from 'clsx'
import {
  ArrowDownToLine,
  BadgeCheck,
  Boxes,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Download,
  FileText,
  GitBranch,
  Hammer,
  Hash,
  Hexagon,
  Layers,
  Package,
  Radio,
  Route,
  Search,
  SlidersHorizontal,
  WrapText,
  X
} from 'lucide-react'
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'

import { BrandMark } from '../components/brand-mark'
import { BrandSpinner } from '../components/brand-spinner'
import { Button } from '../components/button'
import { ProgressRing } from '../components/illustrations'
import { Stepper } from '../components/stepper'
import { fmt, useStrings } from '../i18n'
import {
  $logPath,
  $mode,
  $openamerHome,
  $progress,
  type BootstrapStateModel,
  cancelInstall,
  openLogFile,
  type StageState
} from '../store'

interface ProgressProps {
  bootstrap: BootstrapStateModel
}

interface LogEntry {
  stage?: string
  line: string
  stream?: 'stdout' | 'stderr'
}

/*
 * Progress — step 2 of 3.
 *
 * Left: the number, the ring, the segmented per-step bar and the step list —
 * everything that answers "how far along, how long". Right: the details panel
 * with the live output, the run facts and the controls a professional installer
 * is expected to have (filter, follow, wrap, copy, show the log file).
 *
 * Two deliberate behaviours:
 *
 * 1. In UPDATE mode the details panel starts OPEN. An update replaces a working
 *    install, so the person is entitled to see what it is doing without hunting
 *    for a toggle — the old default (collapsed) hid the only evidence that the
 *    update was making progress.
 * 2. Only the running step is opaque, a running step shows a live elapsed clock,
 *    and terminal markers stay neutral (a muted check, no celebratory green:
 *    finishing a step is not the finish).
 */
export default function ProgressScreen({ bootstrap }: ProgressProps) {
  const progress = useStore($progress)
  const mode = useStore($mode)
  const logPath = useStore($logPath)
  const openamerHome = useStore($openamerHome)

  // User's own choice wins once they touch the toggle; until then an update
  // shows its details and a first-run install stays quiet. `null` is "untouched",
  // not "closed" — the mode arrives asynchronously from the Rust side, so a
  // boolean initial state would latch the wrong default on the first frame.
  const [detailsChoice, setDetailsChoice] = useState<boolean | null>(null)
  const [follow, setFollow] = useState(true)
  const [wrap, setWrap] = useState(true)
  const [query, setQuery] = useState('')
  const [stageFilter, setStageFilter] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  const logRef = useRef<HTMLDivElement>(null)

  const s = useStrings()

  const isUpdate = mode === 'update'
  const showLogs = detailsChoice ?? isUpdate
  const pct = Math.round(progress.fraction * 100)
  const running = bootstrap.status === 'running'

  // Tick once a second while the run is in flight so the active step (and the
  // run clock in the facts row) shows real elapsed time — a long single step
  // (e.g. the dependency download) reads as working, not frozen.
  useEffect(() => {
    if (bootstrap.status !== 'running') {
      return
    }

    const id = window.setInterval(() => setNow(Date.now()), 1000)

    return () => window.clearInterval(id)
  }, [bootstrap.status])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return bootstrap.logs
      .map((entry, index) => ({ entry, index }))
      .filter(({ entry }) => {
        if (stageFilter && entry.stage !== stageFilter) {
          return false
        }

        return needle === '' || entry.line.toLowerCase().includes(needle)
      })
  }, [bootstrap.logs, query, stageFilter])

  // Follow the tail while the person has not scrolled away from it. Smooth
  // scrolling per line would stutter once output runs faster than the animation,
  // so the panel jumps — same as a terminal.
  useEffect(() => {
    if (!showLogs || !follow) {
      return
    }

    const el = logRef.current

    if (el) {
      el.scrollTop = el.scrollHeight
    }
  }, [filtered.length, follow, showLogs])

  const currentStageName = bootstrap.currentStage

  // The headline is the biggest text on the screen, so it must be in the chosen
  // language: the manifest ships English stage titles, the catalogue carries the
  // translation. Without this the update window read "Downloading the latest
  // version" in the middle of an otherwise German screen.
  const currentTitle =
    currentStageName != null
      ? (s.stages[currentStageName] ?? bootstrap.stages[currentStageName]?.info.title ?? null)
      : null

  const elapsedMs = runElapsedMs(bootstrap, now)
  const target = bootstrap.installRoot ?? openamerHome

  async function copyLog(): Promise<void> {
    try {
      await navigator.clipboard.writeText(filtered.map(({ entry }) => entry.line).join('\n'))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard blocked (no permission / insecure context): leave the button
      // honest instead of flashing "copied" for something that never happened.
      setCopied(false)
    }
  }

  return (
    <div className="openamer-fade-in flex h-full flex-col">
      <div className={clsx('flex min-h-0 flex-1', !showLogs && 'justify-center')}>
        {/* Left: the number, then the steps. With the log closed this column
            takes the whole window instead of leaving a dead grey panel. */}
        <div
          className={clsx(
            'flex min-w-0 flex-col justify-center px-7 py-6',
            showLogs
              ? 'w-[38%] border-e border-foreground/10'
              : // Closed log: the block sits in the optical middle instead of
                // hanging off the top edge with half the window empty below.
                'w-full max-w-[640px]'
          )}
        >
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-7 rounded" />
            <span className="text-[10.5px] font-semibold tracking-[0.2em] text-foreground/45 uppercase">
              {isUpdate ? s.progress.titleUpdate : s.progress.title}
            </span>
            {running && <BrandSpinner className="ms-auto size-[18px]" label={isUpdate ? s.progress.titleUpdate : s.progress.title} />}
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="relative size-[112px] shrink-0 text-primary">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full bg-primary/[0.07] blur-xl"
              />
              <ProgressRing pct={pct} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[21px] leading-none font-semibold tabular-nums text-foreground">{pct}%</span>
                {bootstrap.status === 'completed' && (
                  <span className="mt-1 text-[9px] tracking-[0.14em] text-foreground/45 uppercase">
                    {s.progress.done}
                  </span>
                )}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className={clsx('truncate text-[13px] font-medium text-foreground', running && 'shimmer')}>
                {currentTitle ?? (isUpdate ? s.progress.titleUpdate : s.progress.title)}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {fmt(s.progress.stepsComplete, { done: progress.done, total: progress.total })}
              </p>
            </div>
          </div>

          {/* One segment per step: the ring answers "how much", this answers
              "which parts are still missing". */}
          <div aria-hidden="true" className="mt-4 flex items-center gap-1">
            {bootstrap.stageOrder.map(name => {
              const state = bootstrap.stages[name]?.state ?? null

              return (
                <span
                  className={clsx(
                    'h-[3px] flex-1 rounded-full transition-colors duration-500',
                    state === 'running' && 'bg-primary/70',
                    state === 'succeeded' && 'bg-primary',
                    state === 'skipped' && 'bg-primary/35',
                    state === 'failed' && 'bg-destructive',
                    state == null && 'bg-foreground/10'
                  )}
                  key={name}
                />
              )
            })}
          </div>

          <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground/80">
            {isUpdate ? s.progress.leadUpdate : s.progress.lead}
          </p>

          <ol className="mt-4 min-h-0 space-y-1 overflow-y-auto pe-1">
            {bootstrap.stageOrder.map(name => {
              const rec = bootstrap.stages[name]

              if (!rec) {
                return null
              }

              // Measured only: a running step counts up from its start stamp, a
              // finished one reports what the install script actually took. A
              // running step under a second shows no clock — "0s" reads as
              // stalled rather than as just-started.
              const runningFor = rec.state === 'running' && rec.startedAt != null ? now - rec.startedAt : null

              const timing =
                runningFor != null
                  ? runningFor >= 1000
                    ? formatElapsed(runningFor)
                    : null
                  : rec.durationMs != null && rec.state !== 'failed'
                    ? formatDuration(rec.durationMs)
                    : null

              const sub = timing
              const StageGlyph = stageIcon(name)
              const selected = stageFilter === name

              return (
                <li key={name}>
                  <button
                    aria-pressed={selected}
                    className={clsx(
                      'group flex w-full cursor-pointer items-center gap-2.5 rounded-lg border px-2 py-1.5 text-start transition-colors',
                      rec.state === 'running'
                        ? 'border-primary/25 bg-primary/[0.06]'
                        : selected
                          ? 'border-primary/25 bg-primary/[0.04]'
                          : 'border-transparent hover:border-foreground/10 hover:bg-foreground/[0.03]',
                      rec.state == null && 'opacity-60'
                    )}
                    onClick={() => setStageFilter(prev => (prev === name ? null : name))}
                    type="button"
                  >
                    <span
                      aria-hidden="true"
                      className={clsx(
                        'grid size-7 shrink-0 place-items-center rounded-md border',
                        rec.state === 'running'
                          ? 'border-primary/25 bg-primary/10 text-primary'
                          : 'border-foreground/10 bg-foreground/[0.03] text-foreground/45'
                      )}
                    >
                      {rec.state === 'running' ? (
                        <BrandSpinner className="size-[20px]" label={s.progress.liveOutput} />
                      ) : (
                        <StageGlyph className="size-3.5" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={clsx(
                          'block truncate text-[12.5px]',
                          rec.state === 'running' ? 'font-medium text-foreground' : 'text-foreground/75'
                        )}
                      >
                        {s.stages[name] ?? rec.info.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[10px] tabular-nums text-foreground/35">{sub}</span>
                    </span>
                    <StateIcon state={rec.state ?? null} />
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        {/* Right: the details panel — live output plus the run's facts. */}
        <div className={clsx('flex min-w-0 flex-1 flex-col px-6 pt-5 pb-5', !showLogs && 'hidden')}>
          <div className="flex items-center gap-2">
            {running ? (
              <BrandSpinner className="size-[18px]" label={s.progress.liveOutput} />
            ) : (
              <span aria-hidden="true" className="size-1.5 rounded-full bg-foreground/25" />
            )}
            <span className="text-[10.5px] font-semibold tracking-[0.18em] text-foreground/40 uppercase">
              {s.progress.liveOutput}
            </span>
            {stageFilter && (
              <button
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-1.5 py-[1px] text-[10px] text-primary transition-colors hover:bg-primary/15"
                onClick={() => setStageFilter(null)}
                title={s.progress.cancel}
                type="button"
              >
                {s.stages[stageFilter] ?? stageFilter}
                <X size={9} />
              </button>
            )}
          </div>

          <div className="mt-2 flex items-center gap-1.5">
            <label className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-foreground/10 bg-foreground/[0.03] px-2 py-1 focus-within:border-primary/40">
              <Search aria-hidden="true" className="shrink-0 text-foreground/30" size={11} />
              <input
                className="min-w-0 flex-1 bg-transparent font-mono text-[10.5px] text-foreground placeholder:text-foreground/30 focus:outline-none"
                onChange={event => setQuery(event.target.value)}
                placeholder={s.progress.search}
                type="text"
                value={query}
              />
              {query !== '' && (
                <button
                  aria-label={s.progress.cancel}
                  className="shrink-0 cursor-pointer text-foreground/30 transition-colors hover:text-foreground"
                  onClick={() => setQuery('')}
                  type="button"
                >
                  <X size={11} />
                </button>
              )}
            </label>

            <PanelToggle active={follow} icon={ArrowDownToLine} label={s.progress.follow} onClick={() => setFollow(v => !v)} />
            <PanelToggle active={wrap} icon={WrapText} label={s.progress.wrap} onClick={() => setWrap(v => !v)} />
            <PanelToggle
              active={copied}
              icon={copied ? Check : Copy}
              label={s.progress.copy}
              onClick={() => void copyLog()}
            />
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <Fact icon={Layers} label={s.progress.steps} value={`${progress.done}/${progress.total}`} />
            <Fact icon={Clock} label={s.progress.elapsed} value={elapsedMs > 0 ? formatElapsed(elapsedMs) : '—'} />
            <Fact icon={Hash} label={s.progress.lines} value={String(bootstrap.logs.length)} />
          </div>

          <div className="mt-1.5 flex items-center gap-1.5 rounded-md border border-foreground/10 bg-foreground/[0.02] px-2 py-1">
            <FileText aria-hidden="true" className="shrink-0 text-foreground/30" size={11} />
            <span aria-hidden="true" className="shrink-0 text-[10px] text-foreground/35">
            </span>
            <span className="min-w-0 flex-1 truncate font-mono text-[10px] text-foreground/45" dir="ltr" title={logPath ?? undefined}>
              {logPath ?? '—'}
            </span>
            <button
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded px-1 py-[1px] text-[10px] text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground disabled:cursor-default disabled:opacity-40"
              disabled={!logPath}
              onClick={() => void openLogFile()}
              type="button"
            >
              <FileText size={10} />
              {s.progress.showFile}
            </button>
          </div>

          <div
            className="installer-log mt-1.5 min-h-0 flex-1 overflow-auto rounded-lg border border-foreground/10 bg-foreground/[0.03]"
            dir="ltr"
            onScroll={event => {
              const el = event.currentTarget
              const distance = el.scrollHeight - el.scrollTop - el.clientHeight

              // Scrolling up means "I am reading something", so stop yanking the
              // view to the tail. Coming back to the bottom re-arms it.
              if (distance > 32 && follow) {
                setFollow(false)
              } else if (distance <= 32 && !follow) {
                setFollow(true)
              }
            }}
            ref={logRef}
          >
            {bootstrap.logs.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-foreground/25">
                <BrandSpinner className="size-6" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-1.5 px-6 text-center text-foreground/25">
                <Search size={16} />
                <span className="text-[11px]">{s.progress.search}</span>
              </div>
            ) : (
              <ol className="py-1 font-mono text-[10.5px] leading-[1.6]">
                {filtered.map(({ entry, index }) => (
                  <LogLine entry={entry} key={index} lineNo={index + 1} query={query} wrap={wrap} />
                ))}
              </ol>
            )}
          </div>

          {target && (
            <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-foreground/30">
              <Package aria-hidden="true" size={10} />
              <span className="min-w-0 truncate font-mono" dir="ltr" title={target}>
                {target}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between border-t border-foreground/10 px-7 py-2.5">
        <Stepper
          current={isUpdate ? 1 : 2}
          steps={
            isUpdate
              ? [s.stepper.update, s.stepper.install, s.stepper.done]
              : [s.stepper.language, s.stepper.welcome, s.stepper.install, s.stepper.done]
          }
        />

        <div className="flex items-center gap-2">
          <Button
            className="gap-1.5"
            onClick={() => void openLogFile()}
            size="sm"
            title={logPath ?? undefined}
            variant="outline"
          >
            <FileText />
            {s.progress.showFile}
          </Button>

          <Button
            aria-pressed={showLogs}
            className="gap-1.5"
            onClick={() => setDetailsChoice(!showLogs)}
            size="sm"
            variant={showLogs ? 'secondary' : 'outline'}
          >
            {showLogs ? s.progress.hideDetails : s.progress.showDetails}
            <ChevronRight className={clsx('transition-transform rtl:-scale-x-100', showLogs && 'rotate-90')} size={11} />
          </Button>

          {running && (
            <Button onClick={() => void cancelInstall()} size="sm" variant="outline">
              {s.progress.cancel}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

/* One log line: gutter number, stream marker, text. stderr is set apart (a
 * warning is not the same thing as progress), stage changes are colour-free —
 * the palette here carries exactly two meanings, neutral and problem. */
function LogLine({
  entry,
  lineNo,
  query,
  wrap
}: {
  entry: LogEntry
  lineNo: number
  query: string
  wrap: boolean
}) {
  const stderr = entry.stream === 'stderr'

  return (
    <li className="group flex items-start gap-2 px-2 hover:bg-foreground/[0.035]">
      <span className="w-8 shrink-0 select-none pt-[1px] text-end text-[9px] tabular-nums text-foreground/20 group-hover:text-foreground/35">
        {lineNo}
      </span>
      <span
        aria-hidden="true"
        className={clsx('mt-[6px] size-1 shrink-0 rounded-full', stderr ? 'bg-destructive/70' : 'bg-foreground/15')}
      />
      <span
        className={clsx(
          'min-w-0 flex-1 [overflow-wrap:anywhere]',
          wrap ? 'whitespace-pre-wrap' : 'whitespace-pre',
          stderr ? 'text-destructive/75' : 'text-foreground/70'
        )}
      >
        <Highlight query={query} text={entry.line} />
      </span>
    </li>
  )
}

/* Search hits inside a line. Nothing is reordered or truncated — the point is to
 * let the eye land on the match, not to rewrite the output. */
function Highlight({ query, text }: { query: string; text: string }) {
  const needle = query.trim().toLowerCase()

  if (needle === '') {
    return <>{text}</>
  }

  const haystack = text.toLowerCase()
  const parts: ReactNode[] = []
  let cursor = 0

  for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, cursor)) {
    if (at > cursor) {
      parts.push(text.slice(cursor, at))
    }

    parts.push(
      <mark className="rounded-[2px] bg-primary/30 px-px text-foreground" key={at}>
        {text.slice(at, at + needle.length)}
      </mark>
    )
    cursor = at + needle.length
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor))
  }

  return <>{parts.length === 0 ? text : parts}</>
}

/* Toolbar control for the log panel: icon + label. Toggles pass `active` so the
 * colour and `aria-pressed` express the same state; a momentary action (copy)
 * leaves it undefined so it never looks like an off switch. */
function PanelToggle({
  active,
  icon: Icon,
  label,
  onClick
}: {
  active?: boolean
  icon: typeof Copy
  label: string
  onClick: () => void
}) {
  return (
    <button
      aria-pressed={active}
      className={clsx(
        'inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border px-1.5 py-1 text-[10px] transition-colors',
        active === true
          ? 'border-primary/30 bg-primary/10 text-primary'
          : active === false
            ? 'border-foreground/10 text-foreground/40 hover:bg-foreground/[0.05] hover:text-foreground/70'
            : 'border-foreground/10 text-foreground/55 hover:border-foreground/20 hover:bg-foreground/[0.05] hover:text-foreground'
      )}
      onClick={onClick}
      title={label}
      type="button"
    >
      <Icon size={11} />
      <span className="hidden lg:inline">{label}</span>
    </button>
  )
}

/* A run fact: icon, what it is, what it currently reads. */
function Fact({ icon: Icon, label, value }: { icon: typeof Copy; label: string; value: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-md border border-foreground/10 bg-foreground/[0.02] px-2 py-1">
      <Icon aria-hidden="true" className="shrink-0 text-foreground/30" size={11} />
      <span className="min-w-0 flex-1 truncate text-[10px] text-foreground/40">{label}</span>
      <span className="shrink-0 text-[10.5px] font-medium tabular-nums text-foreground/70">{value}</span>
    </div>
  )
}

// Terminal-state markers, neutral by design: a muted check for done/skipped
// (no celebratory green), a destructive cross for failure. Running renders its
// spinner on the left; pending stays icon-less.
function StateIcon({ state }: { state: StageState | null }) {
  if (state === 'succeeded') {
    return <Check className="shrink-0 text-muted-foreground" size={13} />
  }

  if (state === 'skipped') {
    return <Check className="shrink-0 text-muted-foreground/50" size={13} />
  }

  if (state === 'failed') {
    return <X className="shrink-0 text-destructive" size={13} />
  }

  return null
}

/* A glyph per step, so the list is scannable without reading it. Keyed on the
 * install-script stage names; an unknown stage (a new one ships before this file
 * learns about it) gets a neutral cog rather than nothing. */
function stageIcon(name: string) {
  switch (name) {
    case 'bootstrap-marker':
      return BadgeCheck

    case 'configure':

    case 'config-templates':
      return SlidersHorizontal

    case 'dependencies':

    case 'node-deps':

    case 'python':

    case 'uv':

    case 'venv':
      return Boxes

    case 'desktop':

    case 'rebuild':
      return Hammer

    case 'gateway':

    case 'platform-sdks':
      return Radio

    case 'git':

    case 'repository':
      return GitBranch

    case 'handoff':

    case 'install':

    case 'update':
      return Download

    case 'node':
      return Hexagon

    case 'path':
      return Route

    case 'system-packages':
      return Package

    default:
      return SlidersHorizontal
  }
}

/* Wall-clock length of the run, measured from the first stage that started to
 * the last one that finished (or now, while it is still running). Derived from
 * reported timestamps only — nothing here is estimated. */
function runElapsedMs(bootstrap: BootstrapStateModel, now: number): number {
  const records = bootstrap.stageOrder.map(name => bootstrap.stages[name]).filter(rec => rec != null)
  const starts = records.map(rec => rec.startedAt).filter((at): at is number => typeof at === 'number')

  if (starts.length === 0) {
    return 0
  }

  const start = Math.min(...starts)

  if (bootstrap.status === 'running') {
    return Math.max(0, now - start)
  }

  const ends = records
    .map(rec => (typeof rec.startedAt === 'number' && typeof rec.durationMs === 'number' ? rec.startedAt + rec.durationMs : null))
    .filter((end): end is number => end != null)

  const end = ends.length > 0 ? Math.max(...ends) : start

  return Math.max(0, end - start)
}

function formatDuration(ms: number): string {
  if (ms < 1000) {
    return `${ms}ms`
  }

  if (ms < 60000) {
    return `${(ms / 1000).toFixed(1)}s`
  }

  const m = Math.floor(ms / 60000)
  const s = Math.round((ms % 60000) / 1000)

  return `${m}m ${s}s`
}

// Live elapsed for a running stage: bare seconds under a minute, then m:ss.
function formatElapsed(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000))

  if (s < 60) {
    return `${s}s`
  }

  const m = Math.floor(s / 60)

  if (m < 60) {
    return `${m}:${String(s - m * 60).padStart(2, '0')}`
  }

  const h = Math.floor(m / 60)

  return `${h}:${String(m - h * 60).padStart(2, '0')}:${String(s - m * 60).padStart(2, '0')}`
}
