// Deprecated in the renderer: no OpenAmer surface paints these curves any more —
// `BrandLoader` (components/ui/brand-loader.tsx) is the single loading mark. The
// component survives, and stays exported from src/sdk/index.ts, so a third-party
// plugin that imported it keeps working.
import { type ComponentProps, useEffect, useRef } from 'react'

import { cn } from '@/lib/utils'

export const LOADER_TYPES = [
  'original-thinking',
  'thinking-five',
  'thinking-nine',
  'rose-orbit',
  'rose-curve',
  'rose-two',
  'rose-three',
  'rose-four',
  'lissajous-drift',
  'lemniscate-bloom',
  'hypotrochoid-loop',
  'three-petal-spiral',
  'four-petal-spiral',
  'five-petal-spiral',
  'six-petal-spiral',
  'butterfly-phase',
  'cardioid-glow',
  'cardioid-heart',
  'heart-wave',
  'spiral-search',
  'fourier-flow'
] as const

export type LoaderType = (typeof LOADER_TYPES)[number]

interface Point {
  x: number
  y: number
}

/**
 * A curve is deliberately two separate things, not one: its geometry is pure math
 * over (progress, detailScale), its pacing is plain data. Keeping them apart means
 * the animation loop never has to know how a shape is drawn or how fast it moves.
 */
type PointAt = (progress: number, detailScale: number) => Point

interface CurveTiming {
  durationMs: number
  particleCount: number
  pulseDurationMs: number
  rotate: boolean
  rotationDurationMs: number
  strokeWidth: number
  trailSpan: number
}

interface LoaderProps extends Omit<ComponentProps<'div'>, 'children'> {
  label?: string
  pathSteps?: number
  strokeScale?: number
  type?: LoaderType
}

const TWO_PI = Math.PI * 2

// The artboard is 100x100 with its origin in the middle, so every curve is mapped
// around the centre point.
const CENTER = 50

// ---- geometry --------------------------------------------------------------

// A closed ring carrying `petals` evenly spaced lobes, each lobe bowed outward by
// the current detail scale.
function petalRing(petals: number): PointAt {
  return (progress, detailScale) => {
    const t = progress * TWO_PI
    const lobeX = 7 * Math.cos(t) - 3 * detailScale * Math.cos(petals * t)
    const lobeY = 7 * Math.sin(t) - 3 * detailScale * Math.sin(petals * t)

    return { x: CENTER + lobeX * 3.9, y: CENTER + lobeY * 3.9 }
  }
}

// The same ring, but the radius itself is modulated: seven soft scallops riding on
// a circle.
function scallopRing(progress: number, detailScale: number): Point {
  const t = progress * TWO_PI
  const radius = 7 - 2.7 * detailScale * Math.cos(7 * t)

  return { x: CENTER + Math.cos(t) * radius * 3.9, y: CENTER + Math.sin(t) * radius * 3.9 }
}

// A rose: `lobes` petals of a cosine rose, scaled so the tips reach the edge of the
// artboard at full detail.
function roseRing(lobes: number): PointAt {
  return (progress, detailScale) => {
    const t = progress * TWO_PI
    const reach = 9.2 + detailScale * 0.6
    const radius = reach * (0.72 + detailScale * 0.28) * Math.cos(lobes * t)

    return { x: CENTER + Math.cos(t) * radius * 3.25, y: CENTER + Math.sin(t) * radius * 3.25 }
  }
}

// Two frequencies three and four apart: the classic drifting figure-eight grid.
function lissajousDrift(progress: number, detailScale: number): Point {
  const t = progress * TWO_PI
  const amplitude = 24 + detailScale * 6

  return {
    x: CENTER + Math.sin(3 * t + 1.57) * amplitude,
    y: CENTER + Math.sin(4 * t) * (amplitude * 0.92)
  }
}

// Bernoulli's lemniscate, widened by the detail scale.
function lemniscateBloom(progress: number, detailScale: number): Point {
  const t = progress * TWO_PI
  const scale = 20 + detailScale * 7
  const denominator = 1 + Math.sin(t) ** 2

  return {
    x: CENTER + (scale * Math.cos(t)) / denominator,
    y: CENTER + (scale * Math.sin(t) * Math.cos(t)) / denominator
  }
}

// A hypotrochoid: one circle rolling inside another, which is what gives the loop
// its cusps.
function hypotrochoidLoop(progress: number, detailScale: number): Point {
  const t = progress * TWO_PI
  const roller = 2.7 + detailScale * 0.45
  const offset = 4.8 + detailScale * 1.2
  const x = (8.2 - roller) * Math.cos(t) + offset * Math.cos(((8.2 - roller) / roller) * t)
  const y = (8.2 - roller) * Math.sin(t) - offset * Math.sin(((8.2 - roller) / roller) * t)

  return { x: CENTER + x * 3.05, y: CENTER + y * 3.05 }
}

// The hypotrochoid again, tuned to `arms` points instead of a single loop, with a
// gentler roll so the petals stay readable.
function spiralRing(arms: number): PointAt {
  return (progress, detailScale) => {
    const t = progress * TWO_PI
    const rolling = 1
    const offset = 3 + detailScale * 0.25
    const baseX = (arms - rolling) * Math.cos(t) + offset * Math.cos(((arms - rolling) / rolling) * t)
    const baseY = (arms - rolling) * Math.sin(t) - offset * Math.sin(((arms - rolling) / rolling) * t)
    const scale = 2.2 + detailScale * 0.45

    return { x: CENTER + baseX * scale, y: CENTER + baseY * scale }
  }
}

// Temple Fay's butterfly curve, swept over twelve turns.
function butterflyPhase(progress: number, detailScale: number): Point {
  const t = progress * Math.PI * 12
  const wing = Math.exp(Math.cos(t)) - 2 * Math.cos(4 * t) - Math.sin(t / 12) ** 5
  const scale = 4.6 + detailScale * 0.45

  return { x: CENTER + Math.sin(t) * wing * scale, y: CENTER + Math.cos(t) * wing * scale }
}

// The cardioid with its cusp pointing away from the viewer.
function cardioidGlow(size: number): PointAt {
  return (progress, detailScale) => {
    const t = progress * TWO_PI
    const radius = (size + detailScale * 0.8) * (1 - Math.cos(t))

    return { x: CENTER + Math.cos(t) * radius * 2.15, y: CENTER + Math.sin(t) * radius * 2.15 }
  }
}

// The inverted cardioid, then read through a quarter turn so the cusp becomes the
// bottom of a heart.
function cardioidHeart(size: number): PointAt {
  return (progress, detailScale) => {
    const t = progress * TWO_PI
    const radius = (size + detailScale * 0.8) * (1 + Math.cos(t))
    const across = Math.cos(t) * radius
    const down = Math.sin(t) * radius

    return { x: CENTER - down * 2.15, y: CENTER - across * 2.15 }
  }
}

// The implicit heart curve |x|^(2/3) + sqrt(1 - x^2/3.3) ... solved for y, with a
// sine ripple layered on the upper half so the sweep stays visible.
function heartWave(progress: number, detailScale: number): Point {
  const root = 3.3
  const limit = Math.sqrt(root)
  const x = -limit + progress * limit * 2
  const remaining = Math.max(0, root - x * x)
  const ripple = 0.9 * Math.sqrt(remaining) * Math.sin(6.4 * Math.PI * x)
  const body = Math.abs(x) ** (2 / 3)
  const y = body + ripple

  return { x: CENTER + x * 23.2, y: 18 + (1.75 - y) * (24.5 + detailScale * 1.5) }
}

// A four-turn spiral whose radius breathes once per turn: an inward search.
function spiralSearch(progress: number, detailScale: number): Point {
  const t = progress * TWO_PI
  const angle = t * 4
  const radius = 8 + (1 - Math.cos(t)) * (8.5 + detailScale * 2.4)

  return { x: CENTER + Math.cos(angle) * radius, y: CENTER + Math.sin(angle) * radius }
}

// Three harmonics on each axis — the loop a Fourier series draws when only a few
// terms are kept.
function fourierFlow(progress: number, detailScale: number): Point {
  const t = progress * TWO_PI
  const mix = 1 + detailScale * 0.16
  const x = 17 * Math.cos(t) + 7.5 * Math.cos(3 * t + 0.6 * mix) + 3.2 * Math.sin(5 * t - 0.4)
  const y = 15 * Math.sin(t) + 8.2 * Math.sin(2 * t + 0.25) - 4.2 * Math.cos(4 * t - 0.5 * mix)

  return { x: CENTER + x, y: CENTER + y }
}

// ---- tables ----------------------------------------------------------------

const CURVE_GEOMETRY: Record<LoaderType, PointAt> = {
  'original-thinking': petalRing(7),
  'thinking-five': petalRing(5),
  'thinking-nine': petalRing(9),
  'rose-orbit': scallopRing,
  'rose-curve': roseRing(5),
  'rose-two': roseRing(2),
  'rose-three': roseRing(3),
  'rose-four': roseRing(4),
  'lissajous-drift': lissajousDrift,
  'lemniscate-bloom': lemniscateBloom,
  'hypotrochoid-loop': hypotrochoidLoop,
  'three-petal-spiral': spiralRing(3),
  'four-petal-spiral': spiralRing(4),
  'five-petal-spiral': spiralRing(5),
  'six-petal-spiral': spiralRing(6),
  'butterfly-phase': butterflyPhase,
  'cardioid-glow': cardioidGlow(8.4),
  'cardioid-heart': cardioidHeart(8.8),
  'heart-wave': heartWave,
  'spiral-search': spiralSearch,
  'fourier-flow': fourierFlow
}

const CURVE_TIMING: Record<LoaderType, CurveTiming> = {
  'original-thinking': {
    durationMs: 4600,
    particleCount: 64,
    pulseDurationMs: 4200,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 5.5,
    trailSpan: 0.38
  },
  'thinking-five': {
    durationMs: 4600,
    particleCount: 62,
    pulseDurationMs: 4200,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 5.5,
    trailSpan: 0.38
  },
  'thinking-nine': {
    durationMs: 4700,
    particleCount: 68,
    pulseDurationMs: 4200,
    rotate: true,
    rotationDurationMs: 30000,
    strokeWidth: 5.5,
    trailSpan: 0.39
  },
  'rose-orbit': {
    durationMs: 5200,
    particleCount: 72,
    pulseDurationMs: 4600,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 5.2,
    trailSpan: 0.42
  },
  'rose-curve': {
    durationMs: 5400,
    particleCount: 78,
    pulseDurationMs: 4600,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 4.5,
    trailSpan: 0.32
  },
  'rose-two': {
    durationMs: 5200,
    particleCount: 74,
    pulseDurationMs: 4300,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 4.6,
    trailSpan: 0.3
  },
  'rose-three': {
    durationMs: 5300,
    particleCount: 76,
    pulseDurationMs: 4400,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 4.6,
    trailSpan: 0.31
  },
  'rose-four': {
    durationMs: 5400,
    particleCount: 78,
    pulseDurationMs: 4500,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 4.6,
    trailSpan: 0.32
  },
  'lissajous-drift': {
    durationMs: 6000,
    particleCount: 68,
    pulseDurationMs: 5400,
    rotate: false,
    rotationDurationMs: 36000,
    strokeWidth: 4.7,
    trailSpan: 0.34
  },
  'lemniscate-bloom': {
    durationMs: 5600,
    particleCount: 70,
    pulseDurationMs: 5000,
    rotate: false,
    rotationDurationMs: 34000,
    strokeWidth: 4.8,
    trailSpan: 0.4
  },
  'hypotrochoid-loop': {
    durationMs: 7600,
    particleCount: 82,
    pulseDurationMs: 6200,
    rotate: false,
    rotationDurationMs: 42000,
    strokeWidth: 4.6,
    trailSpan: 0.46
  },
  'three-petal-spiral': {
    durationMs: 4600,
    particleCount: 82,
    pulseDurationMs: 4200,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 4.4,
    trailSpan: 0.34
  },
  'four-petal-spiral': {
    durationMs: 4600,
    particleCount: 84,
    pulseDurationMs: 4200,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 4.4,
    trailSpan: 0.34
  },
  'five-petal-spiral': {
    durationMs: 4600,
    particleCount: 85,
    pulseDurationMs: 4200,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 4.4,
    trailSpan: 0.34
  },
  'six-petal-spiral': {
    durationMs: 4600,
    particleCount: 86,
    pulseDurationMs: 4200,
    rotate: true,
    rotationDurationMs: 28000,
    strokeWidth: 4.4,
    trailSpan: 0.34
  },
  'butterfly-phase': {
    durationMs: 9000,
    particleCount: 88,
    pulseDurationMs: 7000,
    rotate: false,
    rotationDurationMs: 50000,
    strokeWidth: 4.4,
    trailSpan: 0.32
  },
  'cardioid-glow': {
    durationMs: 6200,
    particleCount: 72,
    pulseDurationMs: 5200,
    rotate: false,
    rotationDurationMs: 36000,
    strokeWidth: 4.9,
    trailSpan: 0.36
  },
  'cardioid-heart': {
    durationMs: 6200,
    particleCount: 74,
    pulseDurationMs: 5200,
    rotate: false,
    rotationDurationMs: 36000,
    strokeWidth: 4.9,
    trailSpan: 0.36
  },
  'heart-wave': {
    durationMs: 8400,
    particleCount: 104,
    pulseDurationMs: 5600,
    rotate: false,
    rotationDurationMs: 22000,
    strokeWidth: 3.9,
    trailSpan: 0.18
  },
  'spiral-search': {
    durationMs: 7800,
    particleCount: 86,
    pulseDurationMs: 6800,
    rotate: false,
    rotationDurationMs: 44000,
    strokeWidth: 4.3,
    trailSpan: 0.28
  },
  'fourier-flow': {
    durationMs: 2200,
    particleCount: 92,
    pulseDurationMs: 2000,
    rotate: false,
    rotationDurationMs: 15000,
    strokeWidth: 4.2,
    trailSpan: 0.31
  }
}

// ---- drawing ---------------------------------------------------------------

// One polyline through `steps` samples of the shape, rounded to two decimals so the
// `d` attribute stays small enough to rewrite every frame.
function tracePath(pointAt: PointAt, detailScale: number, steps: number) {
  return Array.from({ length: steps + 1 }, (_, index) => {
    const point = pointAt(index / steps, detailScale)

    return `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`
  }).join(' ')
}

// The shapes breathe: two thirds of the amplitude comes from a slow sine so the
// outline is never at rest.
function pulseScale(elapsed: number, timing: CurveTiming, phaseOffset: number) {
  const pulse =
    ((elapsed + phaseOffset * timing.pulseDurationMs) % timing.pulseDurationMs) / timing.pulseDurationMs

  return 0.52 + ((Math.sin(pulse * TWO_PI + 0.55) + 1) / 2) * 0.48
}

// Curves that would read as static are spun one full turn, clockwise, over their own
// rotation period.
function rotationFor(elapsed: number, timing: CurveTiming, phaseOffset: number) {
  if (!timing.rotate) {
    return 0
  }

  const turn =
    ((elapsed + phaseOffset * timing.rotationDurationMs) % timing.rotationDurationMs) / timing.rotationDurationMs

  return -turn * 360
}

// Each particle samples the same shape at an earlier point in the loop, so the trail
// is the shape's own history: the head is bright and full size, the tail fades to
// almost nothing.
function sampleParticle(
  timing: CurveTiming,
  pointAt: PointAt,
  index: number,
  progress: number,
  detailScale: number,
  strokeScale: number
) {
  const age = index / (timing.particleCount - 1)
  const point = pointAt(wrapProgress(progress - age * timing.trailSpan), detailScale)
  const fade = (1 - age) ** 0.56

  return {
    opacity: 0.04 + fade * 0.96,
    radius: (0.9 + fade * 2.7) * strokeScale,
    x: point.x,
    y: point.y
  }
}

// Sampling behind the start of a loop has to land at the end of it, not before it.
function wrapProgress(progress: number) {
  return ((progress % 1) + 1) % 1
}

// ---- component -------------------------------------------------------------

export function Loader({
  className,
  label = 'Loading',
  pathSteps = 240,
  role = 'status',
  strokeScale = 1,
  type = 'rose-curve',
  ...props
}: LoaderProps) {
  const pointAt = CURVE_GEOMETRY[type]
  const timing = CURVE_TIMING[type]
  const groupRef = useRef<SVGGElement | null>(null)
  const particleRefs = useRef<Array<SVGCircleElement | null>>([])
  const pathRef = useRef<SVGPathElement | null>(null)

  useEffect(() => {
    let frame = 0
    const startedAt = performance.now()
    // A random phase per mount keeps two loaders on one screen from marching in step.
    const phaseOffset = Math.random()
    particleRefs.current.length = timing.particleCount

    // Every frame rewrites attributes on nodes React already owns; nothing re-renders.
    const paint = (now: number) => {
      const elapsed = now - startedAt
      const cycle = ((elapsed + phaseOffset * timing.durationMs) % timing.durationMs) / timing.durationMs
      const detailScale = pulseScale(elapsed, timing, phaseOffset)

      groupRef.current?.setAttribute('transform', `rotate(${rotationFor(elapsed, timing, phaseOffset)} 50 50)`)
      pathRef.current?.setAttribute('d', tracePath(pointAt, detailScale, pathSteps))

      particleRefs.current.forEach((node, index) => {
        if (!node) {
          return
        }

        const particle = sampleParticle(timing, pointAt, index, cycle, detailScale, strokeScale)
        node.setAttribute('cx', particle.x.toFixed(2))
        node.setAttribute('cy', particle.y.toFixed(2))
        node.setAttribute('r', particle.radius.toFixed(2))
        node.setAttribute('opacity', particle.opacity.toFixed(3))
      })

      frame = window.requestAnimationFrame(paint)
    }

    paint(performance.now())

    return () => window.cancelAnimationFrame(frame)
  }, [pathSteps, pointAt, strokeScale, timing])

  return (
    <div
      {...props}
      aria-label={props['aria-label'] ?? label}
      className={cn('inline-grid size-10 place-items-center text-primary', className)}
      role={role}
    >
      <svg aria-hidden="true" className="size-full overflow-visible" fill="none" viewBox="0 0 100 100">
        <g ref={groupRef}>
          <path
            opacity="0.1"
            ref={pathRef}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={timing.strokeWidth * strokeScale}
          />
          {Array.from({ length: timing.particleCount }, (_, index) => (
            <circle
              fill="currentColor"
              key={`${type}-${index}`}
              ref={node => {
                particleRefs.current[index] = node
              }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
