import { bareHost, type EmbedMatcher } from './types'

/** One product behind two hostnames. */
const TWEET_HOSTS = new Set(['twitter.com', 'x.com'])

/** A tweet id is digits only. A profile, a search or a hashtag is not embeddable. */
const isTweetId = (value: string) => /^\d+$/.test(value)

export const twitter: EmbedMatcher = url => {
  if (!TWEET_HOSTS.has(bareHost(url.hostname))) {
    return null
  }

  const segments = url.pathname.split('/').filter(Boolean)
  const statusIndex = segments.indexOf('status')
  const id = statusIndex >= 0 ? (segments[statusIndex + 1] ?? '') : ''

  if (!isTweetId(id)) {
    return null
  }

  return {
    id: `twitter:${id}`,
    label: 'X',
    maxWidth: 480,
    provider: 'twitter',
    renderer: 'tweet',
    sourceUrl: url.toString(),
    tweetId: id
  }
}
