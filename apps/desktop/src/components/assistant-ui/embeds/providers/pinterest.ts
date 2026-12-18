import { bareHost, type EmbedMatcher } from './types'

/** A pin id is digits only. */
const isPinId = (value: string) => /^\d+$/.test(value)

/** Pinterest's small pin size -- the default card dominates a message inline. */
const SMALL_PIN = { height: 380, maxWidth: 236 } as const

/**
 * Pinterest serves a locale TLD per market (pinterest.co.uk, fr.pinterest.com), so
 * only the host family can be matched, never one exact hostname.
 */
const isPinterestHost = (hostname: string) => bareHost(hostname).includes('pinterest.')

export const pinterest: EmbedMatcher = url => {
  if (!isPinterestHost(url.hostname)) {
    return null
  }

  const [section, pinId] = url.pathname.split('/').filter(Boolean)

  if (section !== 'pin' || !pinId || !isPinId(pinId)) {
    return null
  }

  return {
    embedUrl: `https://assets.pinterest.com/ext/embed.html?id=${pinId}`,
    height: SMALL_PIN.height,
    id: `pinterest:${pinId}`,
    label: 'Pinterest',
    maxWidth: SMALL_PIN.maxWidth,
    provider: 'pinterest',
    renderer: 'frame',
    sourceUrl: url.toString()
  }
}
