import { useStore } from '@nanostores/react'
import { Leva, useControls } from 'leva'
import { type CSSProperties, useEffect, useState } from 'react'

import prismaFieldLight from '@/assets/prisma-field-light.jpg'
import prismaFieldDark from '@/assets/prisma-field.jpg'
import { BrandWatermark } from '@/components/ui/brand-watermark'
import { $backdrop } from '@/store/backdrop'

// One backdrop in the tree; the flag only distinguishes mount from a real drag.
let radiusSliderArmed = false

const BLEND_MODES = [
  'normal',
  'multiply',
  'screen',
  'overlay',
  'darken',
  'lighten',
  'color-dodge',
  'color-burn',
  'hard-light',
  'soft-light',
  'difference',
  'exclusion',
  'hue',
  'saturation',
  'color',
  'luminosity'
] as const

type BlendMode = (typeof BLEND_MODES)[number]
const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

export function Backdrop() {
  const [controlsOpen, setControlsOpen] = useState(false)
  const on = useStore($backdrop)

  useEffect(() => {
    if (!import.meta.env.DEV) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null

      const editing =
        target?.isContentEditable ||
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement

      if (editing || event.repeat || event.altKey || event.ctrlKey || event.metaKey) {
        return
      }

      if (event.shiftKey && event.code === 'KeyY') {
        setControlsOpen(open => !open)
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const shape = useControls(
    'UI / Shape',
    // 0.85 is the styles.css `:root` default and what every theme inherits.
    // This used to default to 0.2, which overwrote the theme on every mount and
    // flattened the whole app (a 57px composer rendered at a 4.8px radius).
    { radiusScalar: { value: 0.85, min: 0, max: 2, step: 0.1, label: 'radius scalar' } },
    { collapsed: true }
  )

  useEffect(() => {
    // The theme owns `--radius-scalar` (themes/context.tsx). This slider is a
    // debug override, so the mount run only arms it — writing on mount is what
    // flattened the whole app to 0.2 before.
    if (!radiusSliderArmed) {
      radiusSliderArmed = true

      return
    }

    document.documentElement.style.setProperty('--radius-scalar', String(shape.radiusScalar))
  }, [shape.radiusScalar])

  const statue = useControls(
    'Backdrop / Statue',
    {
      // Off by default: the monogram watermark below is the resting backdrop.
      // The photograph stays available for anyone who wants it (dev slider).
      enabled: { value: false, label: 'photo on' },
      opacity: { value: 0.025, min: 0, max: 1, step: 0.005 },
      blendMode: { value: 'difference' as BlendMode, options: BLEND_MODES, label: 'blend' },
      invert: { value: true, label: 'invert color' },
      saturate: { value: 1, min: 0, max: 3, step: 0.05, label: 'saturate' },
      brightness: { value: 1, min: 0, max: 2, step: 0.05, label: 'brightness' },
      objectPosition: {
        value: 'top left',
        options: ['top left', 'top right', 'bottom left', 'bottom right', 'center', 'top', 'bottom', 'left', 'right'],
        label: 'position'
      },
      scale: { value: 160, min: 100, max: 300, step: 5, label: 'height (dvh)' }
    },
    { collapsed: true }
  )

  return (
    <>
      <Leva collapsed hidden={!import.meta.env.DEV || !controlsOpen} titleBar={{ title: 'backdrop', drag: true }} />

      {on && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-2 overflow-hidden">
          {/* The field: a low horizon grid that grounds the composition. Two
              files, one per theme; the mask fades the top out so the transcript
              stays on clean ground and the grid only carries the bottom. */}
          <img
            alt=""
            className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover opacity-[0.22] [mask-image:linear-gradient(to_bottom,transparent_30%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_30%,black_100%)] dark:block"
            fetchPriority="low"
            src={prismaFieldDark}
          />
          <img
            alt=""
            className="pointer-events-none absolute inset-0 block h-full w-full object-cover opacity-[0.28] [mask-image:linear-gradient(to_bottom,transparent_30%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_30%,black_100%)] dark:hidden"
            fetchPriority="low"
            src={prismaFieldLight}
          />
          {/* The signature: the O/A monogram at ~2.8% in the theme's own
              foreground, bled off the bottom-right so it reads as a field,
              not as a logo stuck in a corner. Sized so the ring never sits
              under the first line of a heading. */}
          <BrandWatermark className="absolute -bottom-[24vh] -right-[10vh] h-[62vh] w-[62vh] text-foreground opacity-[0.028]" />
        </div>
      )}

      {on && statue.enabled && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-2"
          style={{
            mixBlendMode: statue.blendMode as CSSProperties['mixBlendMode'],
            opacity: statue.opacity
          }}
        >
          <img
            alt=""
            className="w-auto min-w-dvw object-cover"
            fetchPriority="low"
            src={assetPath('ds-assets/filler-bg0.jpg')}
            style={{
              height: `${statue.scale}dvh`,
              objectPosition: statue.objectPosition,
              filter: `invert(calc(${statue.invert ? 1 : 0} * var(--backdrop-invert-mul, 1))) saturate(${statue.saturate}) brightness(${statue.brightness})`
            }}
          />
        </div>
      )}
    </>
  )
}
