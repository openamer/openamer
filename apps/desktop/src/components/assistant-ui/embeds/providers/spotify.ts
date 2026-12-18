import { bareHost, type EmbedMatcher } from './types'

/**
 * Spotify's embed has exactly two layouts: compact (<= 152) and full (352). An
 * in-between height renders the compact player and pads the rest with grey, so every
 * type snaps to the compact height -- tight, no dead space.
 */
const COMPACT_HEIGHT = 152

/** The content types that have their own embed route. */
const EMBED_TYPES = new Set(['album', 'artist', 'episode', 'playlist', 'show', 'track'])

/** A Spotify id is alphanumeric. */
const isSpotifyId = (value: string) => /^[A-Za-z0-9]+$/.test(value)

/** `/intl-de/track/...` carries a locale prefix that the embed route does not take. */
function withoutLocalePrefix(segments: string[]): string[] {
  return segments[0]?.startsWith('intl-') ? segments.slice(1) : segments
}

export const spotify: EmbedMatcher = url => {
  if (bareHost(url.hostname) !== 'open.spotify.com') {
    return null
  }

  const [type = '', id = ''] = withoutLocalePrefix(url.pathname.split('/').filter(Boolean))

  if (!EMBED_TYPES.has(type) || !isSpotifyId(id)) {
    return null
  }

  return {
    embedUrl: `https://open.spotify.com/embed/${type}/${id}`,
    height: COMPACT_HEIGHT,
    id: `spotify:${type}:${id}`,
    label: 'Spotify',
    maxWidth: 480,
    provider: 'spotify',
    renderer: 'frame',
    sourceUrl: url.toString()
  }
}
