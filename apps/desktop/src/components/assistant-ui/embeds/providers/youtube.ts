import { bareHost, type EmbedMatcher } from './types'

/** A YouTube video id is exactly eleven URL-safe characters. */
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/

/** The hosts that serve a watchable video (the -nocookie one only proxies it). */
const YOUTUBE_HOSTS = new Set(['youtube.com', 'youtube-nocookie.com'])

/** Routes that carry the id in the second segment. `/watch?v=` is handled apart. */
const ID_IN_SECOND_SEGMENT = new Set(['embed', 'shorts', 'live', 'v'])

/** Seconds per unit of the `1h2m3s` form. */
const UNIT_SECONDS = { h: 3600, m: 60, s: 1 } as const

/**
 * A `t`/`start` offset in seconds.
 *
 * YouTube accepts both raw seconds ("90") and the "1m30s" form, and pasted links
 * carry either, so both shapes are read here instead of at the call site.
 */
function startSeconds(value: string | null): number | undefined {
  if (!value) {
    return undefined
  }

  if (/^\d+$/.test(value)) {
    return Number(value)
  }

  const match = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/)

  if (!match || !match[0]) {
    return undefined
  }

  const seconds =
    Number(match[1] || 0) * UNIT_SECONDS.h +
    Number(match[2] || 0) * UNIT_SECONDS.m +
    Number(match[3] || 0) * UNIT_SECONDS.s

  return seconds > 0 ? seconds : undefined
}

/** The video id a URL points at, or '' when the shape is not a video link. */
function videoId(host: string, url: URL): string {
  const segments = url.pathname.split('/').filter(Boolean)

  if (host === 'youtu.be') {
    return segments[0] || ''
  }

  if (!YOUTUBE_HOSTS.has(host)) {
    return ''
  }

  if (segments[0] === 'watch') {
    return url.searchParams.get('v') || ''
  }

  return ID_IN_SECOND_SEGMENT.has(segments[0] || '') ? segments[1] || '' : ''
}

export const youtube: EmbedMatcher = url => {
  const id = videoId(bareHost(url.hostname), url)

  if (!VIDEO_ID.test(id)) {
    return null
  }

  const params = new URLSearchParams({ modestbranding: '1', rel: '0' })
  const start = startSeconds(url.searchParams.get('t') || url.searchParams.get('start'))

  if (start) {
    params.set('start', String(start))
  }

  return {
    aspectRatio: 16 / 9,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`,
    id: `youtube:${id}`,
    label: 'YouTube',
    maxWidth: 640,
    provider: 'youtube',
    renderer: 'frame',
    sourceUrl: url.toString()
  }
}
