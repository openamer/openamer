// Spotify's player iframe only comes in two heights: compact and full. Anything
// between them pads the card with grey, so every embed type is pinned to the
// compact box — no dead space, one size to reason about.

import { bareHost, type EmbedMatcher } from './types'

const COMPACT = { height: 152, maxWidth: 480 } as const

/** Path segments Spotify serves an embeddable player for. */
const EMBEDDABLE = new Set(['album', 'artist', 'episode', 'playlist', 'show', 'track'])

export const spotify: EmbedMatcher = url => {
  if (bareHost(url.hostname) !== 'open.spotify.com') {
    return null
  }

  // A shared link may carry a market prefix (`/intl-de/track/...`); the player
  // URL never does, so it is dropped here.
  const segments = url.pathname.split('/').filter(Boolean)
  const offset = segments[0]?.startsWith('intl-') ? 1 : 0
  const [type = '', id = ''] = segments.slice(offset)

  if (!EMBEDDABLE.has(type) || !/^[A-Za-z0-9]+$/.test(id)) {
    return null
  }

  return {
    ...COMPACT,
    embedUrl: `https://open.spotify.com/embed/${type}/${id}`,
    id: `spotify:${type}:${id}`,
    label: 'Spotify',
    provider: 'spotify',
    renderer: 'frame',
    sourceUrl: url.toString()
  }
}
