'use client'

import { type CSSProperties } from 'react'

import type { FrameEmbed } from './providers/types'
import { ScrollGate } from './scroll-gate'
import { useIsDark } from './use-is-dark'

const ALLOW = 'autoplay; encrypted-media; picture-in-picture; clipboard-write; fullscreen'

/** Every frame shares these; only the box and the scrolling behaviour differ. */
const FRAME_ATTRS = {
  allow: ALLOW,
  loading: 'lazy',
  referrerPolicy: 'strict-origin-when-cross-origin'
} as const

/** Providers whose frame is meant to be dragged and zoomed. */
const INTERACTIVE_PROVIDERS = ['googlemaps', 'openstreetmap']

// Plain iframes rather than webviews: a cross-origin, non-scrollable frame lets
// the wheel chain to the transcript instead of swallowing it. Maps are the one
// exception — they are interactive on purpose, so a ScrollGate holds them until
// ⌘/Ctrl is held down.
export default function FrameEmbedRenderer({ descriptor }: { descriptor: FrameEmbed }) {
  // colorScheme keeps the frame's unpainted backdrop on the app theme, so it
  // does not flash white while loading.
  const colorScheme = useIsDark() ? 'dark' : 'light'

  const style: CSSProperties = descriptor.aspectRatio
    ? { aspectRatio: descriptor.aspectRatio, colorScheme }
    : { colorScheme, height: descriptor.height }

  const title = `${descriptor.label} embed`

  if (INTERACTIVE_PROVIDERS.includes(descriptor.provider)) {
    return (
      <div className="relative w-full overflow-hidden" style={style}>
        <iframe
          {...FRAME_ATTRS}
          className="absolute inset-0 size-full border-0 bg-transparent"
          src={descriptor.embedUrl}
          style={{ colorScheme }}
          title={title}
        />
        <ScrollGate />
      </div>
    )
  }

  return (
    <iframe
      {...FRAME_ATTRS}
      allowFullScreen
      className="block w-full border-0 bg-transparent"
      scrolling="no"
      src={descriptor.embedUrl}
      style={style}
      title={title}
    />
  )
}
