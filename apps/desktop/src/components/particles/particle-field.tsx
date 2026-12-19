import './particle-field.css'

import { type CSSProperties, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * Reusable float-up particle emitter. It owns the whole animation — rise, organic
 * sway, springy pop — plus the lifecycle (staggered burst, lifetime, cleanup), so a
 * caller only supplies a `glyph` (any element painted with `currentColor`), the
 * `colors` to cycle through, and where to put it (`className` / `style`). See
 * {@link VibeHearts} for the chat-hearts use.
 */

/** An inclusive span a random value is drawn from. */
type Span = readonly [min: number, max: number]

const randomIn = ([min, max]: Span) => min + Math.random() * (max - min)

/** Sample a span at `t` (0 → min, 1 → max). Used to couple travel and duration to `life`. */
const mixAtLife = ([min, max]: Span, t: number) => min + (max - min) * t

export interface ParticleFieldConfig {
  /** Particles per burst when `burst()` is called without a count. */
  count: number
  /** Window (ms) over which a burst releases its particles — small = one poof. */
  spawnWindowMs: number
  /** Glyph edge size (px), uniform. */
  size: Span
  /** Vertical travel before fade-out (% of field height), `life`-biased. */
  rise: Span
  /** Rise duration (ms), `life`-biased so short-lived particles also rise less. */
  duration: Span
  /** Sway amplitude each side of center (px), uniform. */
  swayAmp: Span
  /** Peak tilt into the sway (deg), uniform. */
  bank: Span
  /** Sway period (ms), uniform — independent of the rise so paths never repeat. */
  swayDuration: Span
  /** Cap on simultaneously-alive particles. */
  maxAlive: number
}

export const DEFAULT_PARTICLE_CONFIG: ParticleFieldConfig = {
  count: 12,
  spawnWindowMs: 550,
  size: [6, 13],
  rise: [6.75, 15.75],
  duration: [320, 700],
  swayAmp: [9, 24],
  bank: [7, 16],
  swayDuration: [1300, 2800],
  maxAlive: 200
}

export interface ParticleEmitter {
  /** Fire a burst (defaults to the field's configured `count`). */
  burst: (count?: number) => void
  /** Internal: field subscription. */
  subscribe: (fn: (count?: number) => void) => () => void
}

/** Create an emitter handle. `burst()` is safe to call from anywhere. */
export function createParticleEmitter(): ParticleEmitter {
  const listeners = new Set<(count?: number) => void>()

  return {
    burst: count => listeners.forEach(fn => fn(count)),
    subscribe: fn => {
      listeners.add(fn)

      return () => void listeners.delete(fn)
    }
  }
}

interface Particle {
  id: number
  leftPct: number
  size: number
  color: string
  delayMs: number
  durationMs: number
  rise: number
  swayAmp: number
  bank: number
  swayDurationMs: number
  swayDelayMs: number
}

type TimerHandle = ReturnType<typeof setTimeout>

// Module-scoped so keys stay unique even when several fields mount and unmount.
let nextParticleId = 1

/**
 * Per-particle lifetime bias in [0,1). Skewed toward 0 (`** 1.7`) on purpose: most
 * particles should be short hops, with a long tail of tall slow ones, which is what
 * makes the stream look alive instead of mechanical.
 */
function lifetimeBias(): number {
  return Math.random() ** 1.7
}

function spawnParticle(cfg: ParticleFieldConfig, colors: readonly string[]): Particle {
  const life = lifetimeBias()
  const swayDurationMs = Math.round(randomIn(cfg.swayDuration))

  return {
    id: nextParticleId++,
    // Spread edge to edge across the lane, not clustered near center.
    leftPct: 4 + Math.random() * 92,
    size: randomIn(cfg.size),
    color: colors[Math.floor(Math.random() * colors.length)]!,
    delayMs: Math.round(Math.random() * 120),
    durationMs: Math.round(mixAtLife(cfg.duration, life)),
    rise: mixAtLife(cfg.rise, life),
    swayAmp: randomIn(cfg.swayAmp),
    bank: randomIn(cfg.bank),
    swayDurationMs,
    // Negative delay drops each particle in mid-swing, so neighbours never share a
    // phase and the column never pulses in unison.
    swayDelayMs: -Math.round(Math.random() * swayDurationMs)
  }
}

/**
 * Release `count` particles across `windowMs`, each with its own birth time, so the
 * burst reads as one expanding poof. Handles go into `pool` so unmount can cancel
 * whatever is still pending.
 */
function staggerBurst(pool: Set<TimerHandle>, count: number, windowMs: number, release: () => void): void {
  for (let i = 0; i < count; i++) {
    const timer = setTimeout(() => {
      pool.delete(timer)
      release()
    }, Math.random() * windowMs)

    pool.add(timer)
  }
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

/** Map one particle onto the CSS custom properties the stylesheet animates from. */
function styleFor(p: Particle): CSSProperties {
  return {
    '--particle-left': `${p.leftPct}%`,
    '--particle-size': `${p.size}px`,
    '--particle-color': p.color,
    '--particle-delay': `${p.delayMs}ms`,
    '--particle-duration': `${p.durationMs}ms`,
    '--particle-rise': p.rise,
    '--particle-sway': `${p.swayAmp}px`,
    '--particle-bank': `${p.bank}deg`,
    '--particle-sway-duration': `${p.swayDurationMs}ms`,
    '--particle-sway-delay': `${p.swayDelayMs}ms`
  } as CSSProperties
}

export interface ParticleFieldProps {
  emitter: ParticleEmitter
  /** Any element that paints with `currentColor` (SVG, glyph, …). */
  glyph: ReactNode
  colors: readonly string[]
  config?: Partial<ParticleFieldConfig>
  className?: string
  style?: CSSProperties
}

export function ParticleField({ emitter, glyph, colors, config, className, style }: ParticleFieldProps) {
  const cfg = useMemo(() => ({ ...DEFAULT_PARTICLE_CONFIG, ...config }), [config])
  const [particles, setParticles] = useState<Particle[]>([])
  const timers = useRef<Set<TimerHandle>>(new Set())

  useEffect(() => {
    const pool = timers.current
    // Trim from the front: the cap is a budget for what is on screen, so the oldest
    // particle is the one that has to go.
    const release = () => setParticles(prev => [...prev, spawnParticle(cfg, colors)].slice(-cfg.maxAlive))

    const onBurst = (count?: number) => {
      const n = Math.max(1, Math.min(cfg.maxAlive, Math.round(count ?? cfg.count)))

      // Reduced motion gets the same particle count collapsed into a single frame:
      // the flash still fires, the travel does not.
      if (prefersReducedMotion()) {
        release()

        return
      }

      staggerBurst(pool, n, cfg.spawnWindowMs, release)
    }

    const unsubscribe = emitter.subscribe(onBurst)

    return () => {
      unsubscribe()
      pool.forEach(clearTimeout)
      pool.clear()
    }
  }, [cfg, colors, emitter])

  const retire = (id: number) => setParticles(prev => prev.filter(p => p.id !== id))

  // Nothing to paint: stay out of the tree entirely rather than render an empty layer
  // that would still create a stacking context.
  if (particles.length === 0) {
    return null
  }

  return (
    <div aria-hidden className={cn('particle-field', className)} style={style}>
      {particles.map(p => (
        <span
          className="particle"
          key={p.id}
          // Retire on the RISE track only (sway is infinite, pop is shorter).
          onAnimationEnd={e => {
            if (e.animationName === 'particle-rise' || e.animationName === 'particle-flash') {
              retire(p.id)
            }
          }}
          style={styleFor(p)}
        >
          <span className="particle__sway">
            <span className="particle__glyph">{glyph}</span>
          </span>
        </span>
      ))}
    </div>
  )
}
