'use client'

import { type CSSProperties, useMemo } from 'react'

import type { FrameEmbed } from './providers/types'
import { useIsDark } from './use-is-dark'

const ALLOW = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'

/** Spotify paints a white card behind the player, so the wrapper clips its corners. */
function playerSource(embedUrl: string, dark: boolean): string {
  const url = new URL(embedUrl)

  url.searchParams.set('utm_source', 'generator')

  // theme=0 is the dark player; without it Spotify ignores the app theme.
  if (dark) {
    url.searchParams.set('theme', '0')
  }

  return url.toString()
}

export default function SpotifyEmbedRenderer({ descriptor }: { descriptor: FrameEmbed }) {
  const dark = useIsDark()
  const src = useMemo(() => playerSource(descriptor.embedUrl, dark), [descriptor.embedUrl, dark])

  // colorScheme stays `light` on purpose: the frame paints an opaque backdrop
  // when the two disagree, which shows as a white rectangle behind the card.
  const style: CSSProperties = { colorScheme: 'light', height: descriptor.height }

  return (
    <iframe
      allow={ALLOW}
      className="block w-full border-0 bg-transparent"
      loading="lazy"
      src={src}
      style={style}
      title="Spotify embed"
    />
  )
}
