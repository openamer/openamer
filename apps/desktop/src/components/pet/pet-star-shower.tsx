import { useEffect, useRef } from 'react'

/**
 * Canvas hatch celebration layered over a freshly revealed pet: a one-shot sunburst
 * of spinning god-rays, a fast radial star burst with confetti physics (velocity +
 * decay + gravity + spin), and a slow trickle of rising twinkle motes. Everything is
 * drawn additively (`lighter`) so the sparkles bloom into each other; there is
 * deliberately no glow-halo flash behind the pet.
 *
 * Sized to its container (`absolute inset-0`, `pointer-events: none`) and skipped
 * entirely under `prefers-reduced-motion`.
 */

const GOLD = '#ffd76a'
const BURST = 15
const VELOCITY = 500
const DECAY = 0.9
const GRAVITY = 90
const RAY_COUNT = 24
const GOLD_MIX = 0.6
const MOTE_MS = 333 // ~3 / sec

// Motes are buoyant: a small upward push that outlives the initial kick so they
// drift instead of falling back into the crowd.
const MOTE_BUOYANCY = 7

// Additive blending saturates fast, so the mote trickle is capped rather than
// unbounded — beyond this the canvas reads as solid white.
const MAX_STARS = 40

/** One twinkling sprite: burst shards fall, rising motes drift and pulse. */
interface Star {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  vrot: number
  phase: number
  twinkle: number
  life: number
  ttl: number
  color: string
  rise: boolean
}

/** Canvas-space origin and size, remeasured on every container resize. */
interface Stage {
  cx: number
  cy: number
  h: number
  w: number
}

/** The rotating ray fan, in the same life/ttl units as a star. */
interface RayFan {
  life: number
  rot: number
  ttl: number
}

type ColorPicker = () => string

function accentColor(el: HTMLElement): string {
  return getComputedStyle(el).getPropertyValue('--ui-accent').trim() || '#9aa0ff'
}

function sparkle(ctx: CanvasRenderingContext2D, size: number, rot: number, color: string): void {
  ctx.rotate(rot)
  ctx.fillStyle = color

  // Two crossed four-point lozenges; the second is squashed across the first, which
  // is what turns a plus sign into a twinkle.
  const axes: Array<[number, number]> = [
    [size, size * 0.26],
    [size * 0.26, size]
  ]

  for (const [rx, ry] of axes) {
    ctx.beginPath()
    ctx.moveTo(0, -ry)
    ctx.lineTo(rx, 0)
    ctx.lineTo(0, ry)
    ctx.lineTo(-rx, 0)
    ctx.closePath()
    ctx.fill()
  }

  // A tiny white core, never smaller than a pixel, keeps the sprite legible when a
  // mote shrinks late in life.
  const core = Math.max(1, Math.round(size * 0.4))

  ctx.fillStyle = '#fff'
  ctx.fillRect(-core / 2, -core / 2, core, core)
}

/** A shard of the initial radial burst: launched outward, then handed to gravity. */
function burstStar(stage: Stage, pickColor: ColorPicker): Star {
  const angle = Math.random() * Math.PI * 2
  const speed = VELOCITY * (0.4 + Math.random() * 0.7)

  return {
    x: stage.cx,
    y: stage.cy,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    size: 3.5 + Math.random() * 5.5,
    rot: Math.random() * 6.28,
    vrot: (Math.random() - 0.5) * 8,
    phase: 0,
    twinkle: 0,
    life: 0,
    ttl: 0.8 + Math.random() * 0.7,
    color: pickColor(),
    rise: false
  }
}

/** A rising mote, spawned in the upper half so it is visible where the eye already is. */
function moteStar(stage: Stage, pickColor: ColorPicker): Star {
  return {
    x: stage.cx + (Math.random() - 0.5) * stage.w * 0.85,
    y: stage.cy + Math.random() * stage.h * 0.25,
    vx: (Math.random() - 0.5) * 14,
    vy: -(14 + Math.random() * 26),
    size: 2.5 + Math.random() * 3.5,
    rot: Math.random() * 6.28,
    vrot: (Math.random() - 0.5) * 2,
    phase: Math.random() * 6.28,
    twinkle: 5 + Math.random() * 4,
    life: 0,
    ttl: 1.2 + Math.random(),
    color: pickColor(),
    rise: true
  }
}

/** Integrate one star over `dt`; burst shards drag and fall, motes float and pulse. */
function advance(star: Star, dt: number, decay: number): void {
  star.life += dt

  if (star.rise) {
    star.vy += MOTE_BUOYANCY * dt
    star.phase += star.twinkle * dt
  } else {
    star.vx *= decay
    star.vy = star.vy * decay + GRAVITY * dt
  }

  star.x += star.vx * dt
  star.y += star.vy * dt
  star.rot += star.vrot * dt
}

/** Draw opacity: bursts fade out only, motes also breathe at their own twinkle rate. */
function alphaOf(star: Star): number {
  if (!star.rise) {
    return Math.min(1, (star.ttl - star.life) * 3)
  }

  return Math.min(1, star.life * 5, (star.ttl - star.life) * 3) * (0.45 + 0.55 * Math.abs(Math.sin(star.phase)))
}

/**
 * Advance and draw the sunburst. Returns whether it is still on screen — once its
 * life is spent it never comes back, so the caller drops it for good.
 */
function drawRayFan(ctx: CanvasRenderingContext2D, fan: RayFan, stage: Stage, dt: number): boolean {
  fan.life += dt
  fan.rot += dt * 0.6
  const t = fan.life / fan.ttl

  if (t >= 1) {
    return false
  }

  // Ease-out growth: fast off the mark, settling as it reaches 62% of the canvas.
  const len = Math.max(stage.w, stage.h) * 0.62 * (1 - (1 - t) ** 2)

  ctx.save()
  ctx.translate(stage.cx, stage.cy)
  ctx.rotate(fan.rot)

  for (let i = 0; i < RAY_COUNT; i++) {
    ctx.rotate((Math.PI * 2) / RAY_COUNT)
    // Every other spoke is dimmed so the fan reads as depth rather than a flat disc.
    const alpha = (1 - t) * 0.3 * (i % 2 ? 0.65 : 1)
    const halfWidth = len * 0.05
    const gradient = ctx.createLinearGradient(0, 0, 0, -len)

    gradient.addColorStop(0, `rgba(255,255,255,${alpha})`)
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.moveTo(-halfWidth, 0)
    ctx.lineTo(halfWidth, 0)
    ctx.lineTo(0, -len)
    ctx.closePath()
    ctx.fill()
  }

  ctx.restore()

  return true
}

export function PetStarShower() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    const parent = canvas?.parentElement

    if (!canvas || !ctx || !parent) {
      return
    }

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const accent = accentColor(canvas)
    const dpr = Math.min(window.devicePixelRatio || 1, 3)
    const stage: Stage = { cx: 0, cy: 0, h: 0, w: 0 }

    const resize = () => {
      const r = parent.getBoundingClientRect()

      stage.w = r.width
      stage.h = r.height
      stage.cx = stage.w / 2
      // Slightly below centre: the burst should read as coming from the pet, which
      // sits low in the frame.
      stage.cy = stage.h * 0.54
      canvas.width = Math.round(stage.w * dpr)
      canvas.height = Math.round(stage.h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(parent)

    // Gold dominates; the rest splits evenly between the UI accent and plain white.
    const pickColor: ColorPicker = () =>
      Math.random() < GOLD_MIX ? GOLD : Math.random() < 0.5 ? accent : '#ffffff'

    const stars: Star[] = []

    for (let i = 0; i < BURST; i++) {
      stars.push(burstStar(stage, pickColor))
    }

    const fan: RayFan = { life: 0, ttl: 0.9, rot: Math.random() * 6.28 }

    let raf = 0
    let last = performance.now()
    let acc = 0
    let raysAlive = true

    const tick = (now: number) => {
      // Re-arm first so a throw below cannot strand the loop.
      raf = requestAnimationFrame(tick)
      const ms = now - last

      last = now

      // Clamp dt: a backgrounded tab returns a huge delta that would teleport every
      // star off-canvas in one step.
      const dt = Math.min(0.05, ms / 1000)
      const decay = Math.pow(DECAY, dt * 60)

      acc += ms

      if (acc >= MOTE_MS && stars.length < MAX_STARS) {
        acc = 0
        stars.push(moteStar(stage, pickColor))
      }

      ctx.clearRect(0, 0, stage.w, stage.h)
      ctx.globalCompositeOperation = 'lighter'

      if (raysAlive) {
        raysAlive = drawRayFan(ctx, fan, stage, dt)
      }

      // Backwards walk: splicing the current index leaves the next candidate intact.
      for (let i = stars.length - 1; i >= 0; i--) {
        const star = stars[i]

        advance(star, dt, decay)

        if (star.life >= star.ttl || star.y < -12) {
          stars.splice(i, 1)

          continue
        }

        ctx.save()
        ctx.globalAlpha = alphaOf(star)
        // Whole-pixel translation: subpixel positions make the crisp white core crawl
        // and the twinkle reads as a flicker.
        ctx.translate(Math.round(star.x), Math.round(star.y))
        sparkle(ctx, star.size, star.rot, star.color)
        ctx.restore()
      }

      ctx.globalCompositeOperation = 'source-over'
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return <canvas className="pointer-events-none absolute inset-0 z-10 h-full w-full" ref={canvasRef} />
}
