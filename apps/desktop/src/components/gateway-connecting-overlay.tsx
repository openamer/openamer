import { useStore } from '@nanostores/react'
import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'
import { $desktopBoot } from '@/store/boot'
import { $gatewaySwitching } from '@/store/gateway-switch'
import { $gatewayState } from '@/store/session'

// Exit choreography (ms): overlay fades out.
const OVERLAY_OUT_MS = 520
// Preview-only: how long to "connect" for, and the pause before replaying.
const PREVIEW_CONNECT_MS = 3000
const PREVIEW_REPLAY_MS = 1100

type Phase = 'live' | 'overlay-out' | 'gone'

type Vec3 = [number, number, number]

// Node count of the core shell. Enough to read as a dense structure, few
// enough that the O(n^2) neighbourhood pass at module load stays instant.
const NODE_COUNT = 186
const DUST_COUNT = 340
// Chord distance on the unit sphere below which two nodes are linked.
const LINK_RADIUS = 0.62
const MAX_LINKS = 880

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))

/**
 * Deterministic Fibonacci sphere plus its fixed neighbour graph. Built once at
 * module load so every frame only transforms and paints — never allocates
 * adjacency.
 */
function buildCore(): { nodes: Vec3[]; links: [number, number][] } {
  const nodes: Vec3[] = []

  for (let i = 0; i < NODE_COUNT; i += 1) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2
    const ring = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = GOLDEN_ANGLE * i

    nodes.push([Math.cos(theta) * ring, y, Math.sin(theta) * ring])
  }

  const links: [number, number][] = []

  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const dx = nodes[i][0] - nodes[j][0]
      const dy = nodes[i][1] - nodes[j][1]
      const dz = nodes[i][2] - nodes[j][2]

      if (Math.sqrt(dx * dx + dy * dy + dz * dz) <= LINK_RADIUS) {
        links.push([i, j])
      }
    }
  }

  return { links: links.slice(0, MAX_LINKS), nodes }
}

const CORE = buildCore()

interface Projected {
  s: number
  x: number
  y: number
  z: number
}

/** Rotate around Y then X, then project with a weak perspective divide. */
function project(p: Vec3, rotY: number, rotX: number, radius: number, cx: number, cy: number): Projected {
  const cy1 = Math.cos(rotY)
  const sy1 = Math.sin(rotY)
  const x1 = p[0] * cy1 - p[2] * sy1
  const z1 = p[0] * sy1 + p[2] * cy1
  const cx1 = Math.cos(rotX)
  const sx1 = Math.sin(rotX)
  const y1 = p[1] * cx1 - z1 * sx1
  const z2 = p[1] * sx1 + z1 * cx1
  const persp = 1 / (1.58 - z2 * 0.52)

  return {
    s: persp,
    x: cx + x1 * radius * persp,
    y: cy + y1 * radius * persp,
    z: z2
  }
}

interface Rgb {
  b: number
  g: number
  r: number
}

function parseColor(raw: string, fallback: Rgb): Rgb {
  const value = raw.trim()

  if (/^#[0-9a-f]{3}$/i.test(value)) {
    return {
      b: parseInt(value[3] + value[3], 16),
      g: parseInt(value[2] + value[2], 16),
      r: parseInt(value[1] + value[1], 16)
    }
  }

  if (/^#[0-9a-f]{6}$/i.test(value)) {
    return {
      b: parseInt(value.slice(5, 7), 16),
      g: parseInt(value.slice(3, 5), 16),
      r: parseInt(value.slice(1, 3), 16)
    }
  }

  const rgb = value.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i)

  if (rgb) {
    return { b: Number(rgb[3]), g: Number(rgb[2]), r: Number(rgb[1]) }
  }

  return fallback
}

const FALLBACK_ACCENT: Rgb = { b: 228, g: 202, r: 72 }

function alpha({ b, g, r }: Rgb, a: number): string {
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${a < 0 ? 0 : a > 1 ? 1 : a})`
}

function tint({ b, g, r }: Rgb, amount: number): Rgb {
  const mix = (c: number) => c + (255 - c) * amount

  return { b: mix(b), g: mix(g), r: mix(r) }
}

interface Pulse {
  link: number
  speed: number
  t: number
}

/**
 * The boot core: a rotating node shell, drifting dust and the OA monogram lit
 * at the centre. Canvas rather than SVG so the depth-sorted shell and its
 * ~900 links stay at one cheap paint per frame instead of ~1000 React nodes.
 */
function SovereignCore({ progress, reduce }: { progress: number; reduce: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  // Read by the animation frame; a ref keeps the loop independent of renders.
  const progressRef = useRef(progress)

  progressRef.current = progress

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) {
      return
    }

    const ctx = canvas.getContext('2d')

    if (!ctx) {
      return
    }

    const accent = parseColor(window.getComputedStyle(canvas).getPropertyValue('--theme-primary'), FALLBACK_ACCENT)
    const bright = tint(accent, 0.5)

    let width = 0
    let height = 0
    let raf = 0
    let ro: ResizeObserver | null = null
    const pulses: Pulse[] = []

    const dust = Array.from({ length: DUST_COUNT }, (_, i) => ({
      angle: (i / DUST_COUNT) * Math.PI * 2 + Math.random() * 0.6,
      phase: Math.random(),
      size: 0.5 + Math.random() * 1.5,
      speed: 0.000_035 + Math.random() * 0.000_08,
      z: Math.random() * 2 - 1
    }))

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const paint = (now: number) => {
      const time = reduce ? 4200 : now
      const radius = Math.min(width, height) * 0.295
      const rotY = time * 0.000_19
      const rotX = 0.24 + Math.sin(time * 0.000_11) * 0.3
      const cx = width / 2
      const cy = height * 0.455

      ctx.clearRect(0, 0, width, height)

      // Drifting dust: falls inward, brightens mid-flight, dies at the core.
      for (const mote of dust) {
        const life = (mote.phase + time * mote.speed) % 1
        const dist = radius * (1.75 - life * 1.15)
        const ang = mote.angle + time * 0.000_05 * (1 + mote.z)
        const px = cx + Math.cos(ang) * dist
        const py = cy + Math.sin(ang) * dist * 0.62
        const fade = Math.sin(life * Math.PI)

        ctx.fillStyle = alpha(mote.z > 0 ? bright : accent, fade * 0.5)
        ctx.beginPath()
        ctx.arc(px, py, mote.size * (0.6 + fade * 0.7), 0, Math.PI * 2)
        ctx.fill()
      }

      const projected: Projected[] = CORE.nodes.map(node => project(node, rotY, rotX, radius, cx, cy))

      // Bucket links by depth so the whole graph costs three strokes.
      const buckets: Path2D[] = [new Path2D(), new Path2D(), new Path2D()]

      for (const [from, to] of CORE.links) {
        const a = projected[from]
        const b = projected[to]
        const depth = (a.z + b.z) * 0.5
        const bucket = buckets[depth > 0.42 ? 2 : depth > -0.18 ? 1 : 0]

        bucket.moveTo(a.x, a.y)
        bucket.lineTo(b.x, b.y)
      }

      for (const [i, bucket] of buckets.entries()) {
        ctx.strokeStyle = alpha(accent, [0.07, 0.15, 0.3][i])
        ctx.lineWidth = [0.7, 0.95, 1.25][i]
        ctx.stroke(bucket)
      }

      // Nodes: size and brightness follow depth, near ones get a soft halo.
      for (const [i, p] of projected.entries()) {
        const depth = (p.z + 1) / 2
        const r = 0.85 + depth * 2.1
        const breathe = 0.72 + 0.28 * Math.sin(time * 0.0016 + i * 0.7)

        if (depth > 0.58) {
          ctx.fillStyle = alpha(bright, 0.1 * breathe)
          ctx.beginPath()
          ctx.arc(p.x, p.y, r * 3.4, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = alpha(depth > 0.5 ? bright : accent, (0.22 + depth * 0.7) * breathe)
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Travelling pulses along a live link.
      if (!reduce) {
        if (pulses.length < 5 && Math.random() < 0.09) {
          pulses.push({
            link: Math.floor(Math.random() * CORE.links.length),
            speed: 0.004 + Math.random() * 0.006,
            t: 0
          })
        }

        for (let i = pulses.length - 1; i >= 0; i -= 1) {
          const pulse = pulses[i]

          pulse.t += pulse.speed

          if (pulse.t > 1) {
            pulses.splice(i, 1)

            continue
          }

          const [from, to] = CORE.links[pulse.link]
          const a = projected[from]
          const b = projected[to]
          const px = a.x + (b.x - a.x) * pulse.t
          const py = a.y + (b.y - a.y) * pulse.t
          const glow = Math.sin(pulse.t * Math.PI)

          ctx.fillStyle = alpha(bright, glow * 0.22)
          ctx.beginPath()
          ctx.arc(px, py, 4.5, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = alpha(bright, glow * 0.95)
          ctx.beginPath()
          ctx.arc(px, py, 1.5, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      drawMonogram(ctx, cx, cy, radius, time, accent, bright, reduce, progressRef.current)
    }

    const loop = (now: number) => {
      paint(now)
      raf = window.requestAnimationFrame(loop)
    }

    resize()

    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize)
      ro.observe(canvas)
    }

    window.addEventListener('resize', resize)

    if (reduce) {
      paint(4200)
    } else {
      raf = window.requestAnimationFrame(loop)
    }

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      ro?.disconnect()
    }
  }, [reduce])

  return <canvas aria-hidden="true" className="absolute inset-0 h-full w-full" ref={canvasRef} />
}

/**
 * The mark the centre has to carry: a large O with an A inside it, plus the
 * rotating containment rings that give the core its reactor read.
 */
function drawMonogram(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  time: number,
  accent: Rgb,
  bright: Rgb,
  reduce: boolean,
  progress: number
) {
  const pulse = reduce ? 0.7 : 0.62 + 0.38 * Math.sin(time * 0.0013)
  const ring = radius * 0.4

  // Punch the shell out behind the mark so the monogram sits in its own
  // aperture instead of competing with the nodes it is drawn over.
  ctx.save()
  ctx.globalCompositeOperation = 'destination-out'
  const aperture = ctx.createRadialGradient(cx, cy, ring * 0.35, cx, cy, ring * 1.26)
  aperture.addColorStop(0, 'rgba(0, 0, 0, 0.92)')
  aperture.addColorStop(0.66, 'rgba(0, 0, 0, 0.6)')
  aperture.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = aperture
  ctx.beginPath()
  ctx.arc(cx, cy, ring * 1.26, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Accent bloom around the aperture.
  const glow = ctx.createRadialGradient(cx, cy, ring * 0.4, cx, cy, radius * 0.86)
  glow.addColorStop(0, alpha(accent, 0.22 * pulse))
  glow.addColorStop(0.55, alpha(accent, 0.06 * pulse))
  glow.addColorStop(1, alpha(accent, 0))
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(cx, cy, radius * 0.86, 0, Math.PI * 2)
  ctx.fill()

  // Core singularity, drawn UNDER the strokes so it never eats the glyph.
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, ring * 0.95)
  core.addColorStop(0, alpha(tint(bright, 0.55), 0.3 * pulse))
  core.addColorStop(1, alpha(accent, 0))
  ctx.fillStyle = core
  ctx.beginPath()
  ctx.arc(cx, cy, ring * 0.95, 0, Math.PI * 2)
  ctx.fill()

  // Containment rings, counter-rotating.
  for (const [index, spec] of [
    { dash: [2, 7], ratio: 1.34, squash: 0.3, speed: 0.000_42, width: 1.1 },
    { dash: [26, 14], ratio: 1.12, squash: 0.62, speed: -0.000_62, width: 0.9 }
  ].entries()) {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(time * spec.speed)
    ctx.beginPath()
    ctx.ellipse(0, 0, ring * spec.ratio, ring * spec.ratio * spec.squash, 0, 0, Math.PI * 2)
    ctx.setLineDash(spec.dash)
    ctx.lineWidth = spec.width
    ctx.strokeStyle = alpha(bright, index === 0 ? 0.3 : 0.42)
    ctx.stroke()
    ctx.restore()
  }

  // O
  ctx.beginPath()
  ctx.arc(cx, cy, ring, 0, Math.PI * 2)
  ctx.lineWidth = 3.6
  ctx.strokeStyle = alpha(bright, 0.72 + 0.28 * pulse)
  ctx.stroke()

  // The ring IS the meter: boot progress wraps the mark instead of sitting in a
  // separate bar. Clamped so a stalled boot can never overshoot the circle.
  const done = Math.max(0, Math.min(1, progress / 100))

  ctx.beginPath()
  ctx.arc(cx, cy, ring * 1.3, 0, Math.PI * 2)
  ctx.lineWidth = 1
  ctx.strokeStyle = alpha(accent, 0.16)
  ctx.stroke()

  if (done > 0.001) {
    const sweep = Math.PI * 2 * done
    const start = -Math.PI / 2

    ctx.beginPath()
    ctx.arc(cx, cy, ring * 1.3, start, start + sweep)
    ctx.lineWidth = 2.2
    ctx.lineCap = 'round'
    ctx.strokeStyle = alpha(accent, 0.85)
    ctx.stroke()
    ctx.lineCap = 'butt'

    // A bright head riding the end of the meter.
    const hx = cx + Math.cos(start + sweep) * ring * 1.3
    const hy = cy + Math.sin(start + sweep) * ring * 1.3
    ctx.fillStyle = alpha(tint(bright, 0.4), 0.28)
    ctx.beginPath()
    ctx.arc(hx, hy, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = alpha(tint(bright, 0.6), 0.95)
    ctx.beginPath()
    ctx.arc(hx, hy, 2.2, 0, Math.PI * 2)
    ctx.fill()
  }

  // Sweeping arc on the O: the "alive" tell.
  ctx.beginPath()
  ctx.arc(cx, cy, ring, -Math.PI / 2, -Math.PI / 2 + Math.PI * 0.42)
  ctx.lineWidth = 3.4
  ctx.lineCap = 'round'
  ctx.strokeStyle = alpha(tint(bright, 0.3), 0.95)
  ctx.stroke()
  ctx.lineCap = 'butt'

  // A
  const a = ring * 0.44

  ctx.beginPath()
  ctx.moveTo(cx - a * 0.68, cy + a * 0.62)
  ctx.lineTo(cx, cy - a * 0.66)
  ctx.lineTo(cx + a * 0.68, cy + a * 0.62)
  ctx.strokeStyle = alpha(bright, 0.55 + 0.4 * pulse)
  ctx.lineWidth = 2.6
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(cx - a * 0.34, cy + a * 0.18)
  ctx.lineTo(cx + a * 0.34, cy + a * 0.18)
  ctx.lineWidth = 2.3
  ctx.stroke()
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
}

// Dev affordance: load with `?connecting=1` to force a looping preview.
function forcedPreview(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') {
    return false
  }

  try {
    return new URLSearchParams(window.location.search).get('connecting') === '1'
  } catch {
    return false
  }
}

/** Boot progress as a real figure — never a decorative looping bar. */
function BootMeter({ progress, message, reduce }: { progress: number; message: string; reduce: boolean }) {
  const clamped = Math.max(0, Math.min(100, progress))

  return (
    <div className="w-[min(64vw,26rem)]">
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <span className="truncate font-mono text-[10px] tracking-[0.18em] text-(--boot-ink) uppercase opacity-70">
          {message}
        </span>
        <span className="shrink-0 font-mono text-[10px] tracking-[0.1em] text-(--boot-ink) opacity-90 tabular-nums">
          {String(clamped).padStart(3, '0')}%
        </span>
      </div>

      <div className="relative h-px w-full overflow-visible bg-(--boot-ink)/20">
        <div
          className="absolute inset-y-0 left-0 bg-(--boot-ink)"
          style={{
            boxShadow: '0 0 12px color-mix(in srgb, var(--theme-primary) 70%, transparent)',
            transition: reduce ? 'none' : 'width 600ms cubic-bezier(0.22, 1, 0.36, 1)',
            width: `${clamped}%`
          }}
        />

        <div
          className="absolute top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--boot-ink)"
          style={{
            animation: reduce ? 'none' : 'oa-core-beacon 1.8s ease-in-out infinite',
            boxShadow: '0 0 14px 2px color-mix(in srgb, var(--theme-primary) 65%, transparent)',
            left: `${clamped}%`,
            transition: reduce ? 'none' : 'left 600ms cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        />
      </div>
    </div>
  )
}

export function GatewayConnectingOverlay() {
  const gatewayState = useStore($gatewayState)
  const boot = useStore($desktopBoot)
  const gatewaySwitching = useStore($gatewaySwitching)
  const [previewing] = useState(forcedPreview)
  const reduce = prefersReducedMotion()
  const [phase, setPhase] = useState<Phase>('live')
  const [elapsed, setElapsed] = useState(0)
  const coldBootDoneRef = useRef(false)
  const [startedAt, setStartedAt] = useState(() => Date.now())

  if (!boot.running && boot.progress >= 100 && !boot.error) {
    coldBootDoneRef.current = true
  }

  const initialBootActive = boot.visible || boot.running || boot.progress < 100

  const connecting =
    !coldBootDoneRef.current && !gatewaySwitching && gatewayState !== 'open' && !boot.error && initialBootActive

  const shownRef = useRef(false)

  if (previewing || connecting) {
    shownRef.current = true
  }

  useEffect(() => {
    if (phase !== 'live') {
      return
    }

    if (previewing) {
      const id = window.setTimeout(() => setPhase('overlay-out'), PREVIEW_CONNECT_MS)

      return () => window.clearTimeout(id)
    }

    if (gatewayState === 'open' && shownRef.current) {
      setPhase(reduce ? 'gone' : 'overlay-out')
    }
  }, [phase, previewing, gatewayState, reduce])

  useEffect(() => {
    if (phase === 'overlay-out') {
      const id = window.setTimeout(() => setPhase('gone'), OVERLAY_OUT_MS)

      return () => window.clearTimeout(id)
    }

    if (phase === 'gone' && previewing) {
      const id = window.setTimeout(() => {
        setStartedAt(Date.now())
        setPhase('live')
      }, PREVIEW_REPLAY_MS)

      return () => window.clearTimeout(id)
    }
  }, [phase, previewing])

  useEffect(() => {
    if (phase !== 'live') {
      return
    }

    const id = window.setInterval(() => setElapsed(Date.now() - startedAt), 250)

    return () => window.clearInterval(id)
  }, [phase, startedAt])

  if (boot.error && !previewing) {
    return null
  }

  if (phase === 'gone' && !previewing) {
    return null
  }

  if (!previewing && !connecting && !shownRef.current) {
    return null
  }

  const overlayHidden = phase === 'overlay-out' || phase === 'gone'
  const stage = boot.phase || 'renderer.init'

  return (
    <div
      aria-busy={!overlayHidden}
      className={cn(
        'fixed inset-0 z-[1200] overflow-hidden transition-opacity duration-500 ease-out',
        overlayHidden ? 'pointer-events-none opacity-0' : 'opacity-100'
      )}
      style={{
        backgroundColor: 'color-mix(in srgb, var(--theme-primary) 7%, #04060b)',
        // HUD ink: a dark theme primary would disappear on this stage, so every
        // label leans on white instead of the raw theme colour.
        ['--boot-ink' as string]: 'color-mix(in srgb, var(--theme-primary) 40%, #ffffff)'
      }}
    >
      {/* Depth field: the camera flies through it on the way out. */}
      <div
        className="absolute inset-0"
        style={{
          filter: overlayHidden ? 'blur(9px)' : 'blur(0px)',
          transform: overlayHidden ? 'scale(1.3)' : 'scale(1)',
          transition: `transform ${OVERLAY_OUT_MS}ms cubic-bezier(0.4, 0, 0.2, 1), filter ${OVERLAY_OUT_MS}ms ease-out`
        }}
      >
        <SovereignCore progress={boot.progress} reduce={reduce} />

        {/* Horizon grid + vignette, cheap CSS instead of more canvas work. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, color-mix(in srgb, var(--theme-primary) 14%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--theme-primary) 14%, transparent) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(circle at 50% 50%, transparent 26%, black 78%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, transparent 26%, black 78%)'
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, transparent 18%, color-mix(in srgb, #04060b 88%, transparent) 76%)'
          }}
        />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-7 sm:p-9">
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="grid h-8 w-8 place-items-center rounded-full border font-mono text-[10px] font-bold tracking-[0.02em] text-(--boot-ink)"
              style={{
                animation: reduce ? 'none' : 'oa-core-beacon 3.2s ease-in-out infinite',
                borderColor: 'color-mix(in srgb, var(--theme-primary) 55%, transparent)'
              }}
            >
              OA
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-mono text-[10px] tracking-[0.34em] text-(--boot-ink) uppercase">
                Sovereign Core
              </span>
              <span className="font-mono text-[9px] tracking-[0.24em] text-(--boot-ink) uppercase opacity-45">
                Boot Sequence
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1 leading-tight">
            <span className="font-mono text-[9px] tracking-[0.22em] text-(--boot-ink) uppercase opacity-60">
              {stage}
            </span>
            <span className="font-mono text-[9px] tracking-[0.18em] text-(--boot-ink) opacity-40 tabular-nums">
              {(elapsed / 1000).toFixed(1)}s
            </span>
          </div>
        </header>

        {/* The core stays optically centred; the identity and the real boot
            state sit beneath it. */}
        <div className="flex flex-col items-center gap-6 pb-2">
          <div
            className="flex flex-col items-center gap-2"
            style={{ animation: reduce ? 'none' : 'oa-boot-rise 900ms cubic-bezier(0.22, 1, 0.36, 1) both' }}
          >
            <span className="font-mono text-[9px] tracking-[0.62em] text-(--boot-ink) uppercase opacity-60">
              Ignition
            </span>
            <h1 className="text-[22px] font-semibold tracking-[0.44em] text-(--boot-ink) uppercase sm:text-[26px]">
              Openamer
            </h1>
          </div>

          <BootMeter message={boot.message} progress={boot.progress} reduce={reduce} />

          <div
            aria-live="polite"
            className="font-mono text-[9px] tracking-[0.3em] text-(--boot-ink) uppercase opacity-35"
            role="status"
          >
            {overlayHidden ? '' : 'Establishing link'}
          </div>
        </div>
      </div>
    </div>
  )
}
