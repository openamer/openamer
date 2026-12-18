import { bareHost, type EmbedMatcher } from './types'

/** One service behind two hostnames: the site and the player. */
const VIMEO_HOSTS = new Set(['vimeo.com', 'player.vimeo.com'])

/**
 * Vimeo puts the clip id last whatever the route is -- /123, /channels/x/123,
 * /groups/x/videos/123, /player/video/123 -- so the last all-digit segment is it.
 */
function lastNumericSegment(pathname: string): string | undefined {
  return pathname
    .split('/')
    .filter(Boolean)
    .reverse()
    .find(segment => /^\d+$/.test(segment))
}

const WIDESCREEN = 16 / 9

export const vimeo: EmbedMatcher = url => {
  if (!VIMEO_HOSTS.has(bareHost(url.hostname))) {
    return null
  }

  const id = lastNumericSegment(url.pathname)

  if (!id) {
    return null
  }

  return {
    aspectRatio: WIDESCREEN,
    embedUrl: `https://player.vimeo.com/video/${id}`,
    id: `vimeo:${id}`,
    label: 'Vimeo',
    maxWidth: 640,
    provider: 'vimeo',
    renderer: 'frame',
    sourceUrl: url.toString()
  }
}
