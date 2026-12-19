// Provider registry and the single entry point the renderer calls. Detection is
// pure and synchronous, so it can run on every render without side effects.

import { instagram } from './instagram'
import { maps } from './maps'
import { pinterest } from './pinterest'
import { spotify } from './spotify'
import { tiktok } from './tiktok'
import { twitter } from './twitter'
import type { EmbedDescriptor, EmbedMatcher } from './types'
import { vimeo } from './vimeo'
import { youtube } from './youtube'

export type { EmbedDescriptor, EmbedProvider, EmbedRenderer, FrameEmbed, TweetEmbed } from './types'

/** No two providers claim the same host, so the first match is the only match. */
const MATCHERS: readonly EmbedMatcher[] = [youtube, vimeo, instagram, pinterest, tiktok, twitter, spotify, maps]

/** Parse a candidate link, keeping only the two schemes a frame may load. */
function toUrl(raw: string): URL | null {
  try {
    const url = new URL(raw)

    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null
  } catch {
    return null
  }
}

/**
 * Resolve a link to its rich-embed descriptor, or null when nothing claims it.
 * Pure and synchronous — safe to call during render.
 */
export function detectEmbed(rawUrl: string | null | undefined): EmbedDescriptor | null {
  const url = rawUrl ? toUrl(rawUrl) : null

  if (!url) {
    return null
  }

  for (const matcher of MATCHERS) {
    const descriptor = matcher(url)

    if (descriptor) {
      return descriptor
    }
  }

  return null
}

/** Whether a link renders as a rich embed rather than as a plain link. */
export function isEmbeddableUrl(rawUrl: string | null | undefined): boolean {
  return detectEmbed(rawUrl) !== null
}
