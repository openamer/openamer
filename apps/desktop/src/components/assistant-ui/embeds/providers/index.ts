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

/**
 * Every provider, in no meaningful order: their hosts are disjoint, so at most one
 * of them can ever return a descriptor for a given URL.
 */
const MATCHERS: EmbedMatcher[] = [
  youtube,
  vimeo,
  instagram,
  pinterest,
  tiktok,
  twitter,
  spotify,
  maps
]

/** An embeddable URL is an absolute http(s) one, and nothing else. */
function parseHttpUrl(raw: string): URL | null {
  try {
    const url = new URL(raw)

    return url.protocol === 'http:' || url.protocol === 'https:' ? url : null
  } catch {
    return null
  }
}

/**
 * Resolve a URL to a rich-embed descriptor, or null when no provider claims it.
 *
 * Pure and synchronous, so it is safe to call during render -- no effect and no
 * memoisation needed. The reduce stops calling matchers as soon as one answers.
 */
export function detectEmbed(rawUrl: string | null | undefined): EmbedDescriptor | null {
  const url = rawUrl ? parseHttpUrl(rawUrl) : null

  if (!url) {
    return null
  }

  return MATCHERS.reduce<EmbedDescriptor | null>((found, match) => found ?? match(url), null)
}

/** Whether any provider can render this URL as an embed. */
export function isEmbeddableUrl(rawUrl: string | null | undefined): boolean {
  return detectEmbed(rawUrl) !== null
}
