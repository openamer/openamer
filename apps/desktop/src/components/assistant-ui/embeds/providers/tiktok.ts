import { bareHost, type EmbedMatcher } from './types'

/** A TikTok video id is digits only. */
const isVideoId = (value: string) => /^\d+$/.test(value)

/**
 * The official player is a clean dark video iframe with none of the white
 * blockquote chrome, so it goes through the plain-iframe frame path -- sized at the
 * platform's 9:16 shape.
 */
const PORTRAIT = 9 / 16

export const tiktok: EmbedMatcher = url => {
  if (bareHost(url.hostname) !== 'tiktok.com') {
    return null
  }

  const segments = url.pathname.split('/').filter(Boolean)
  const videoIndex = segments.indexOf('video')
  const id = videoIndex >= 0 ? (segments[videoIndex + 1] ?? '') : ''

  if (!isVideoId(id)) {
    return null
  }

  return {
    aspectRatio: PORTRAIT,
    embedUrl: `https://www.tiktok.com/player/v1/${id}`,
    id: `tiktok:${id}`,
    label: 'TikTok',
    maxWidth: 365,
    provider: 'tiktok',
    renderer: 'frame',
    sourceUrl: url.toString()
  }
}
