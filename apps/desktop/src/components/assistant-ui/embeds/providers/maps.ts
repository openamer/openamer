// Map embeds — Google Maps and OpenStreetMap.
//
// Both providers publish a keyless iframe endpoint, so this matcher only has to
// read the location out of a shared link and re-address it to that endpoint.
// Nothing here contacts either provider; the frame renders lazily.

import { bareHost, type EmbedMatcher, type FrameEmbed } from './types'

/** Both map frames share one box, so it lives in a single constant. */
const MAP_FRAME = { aspectRatio: 16 / 10, maxWidth: 640 } as const

/** Shortest exact decimal form of a coordinate (`-74.0060` becomes `-74.006`). */
function coordinate(value: number): string {
  return String(Number(value.toFixed(7)))
}

/**
 * Google fronts Maps under many domains: `google.com`, `google.de`, but also
 * `maps.google.co.uk`. Accept the apex `google.<tld>` form and any subdomain of
 * it; anything else falls through to no match.
 */
function isGoogleHost(host: string): boolean {
  return host.startsWith('google.') || host.includes('.google.')
}

/** `@<lat>,<lng>[,<zoom>z]` — the viewport Google writes into a Maps path. */
function readViewport(path: string): { lat: number; lng: number; zoom: number | null } | null {
  const at = path.indexOf('@')

  if (at === -1) {
    return null
  }

  const [latRaw = '', lngRaw = '', zoomRaw = ''] = path.slice(at + 1).split('/')[0].split(',')
  const lat = Number(latRaw)
  const lng = Number(lngRaw)

  if (latRaw === '' || lngRaw === '' || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null
  }

  const zoom = Number(zoomRaw.replace(/z$/i, ''))

  return { lat, lng, zoom: zoomRaw !== '' && Number.isFinite(zoom) ? Math.round(zoom) : null }
}

/** The `<name>` of a `/maps/place/<name>/` link, in plain text. */
function readPlace(path: string): string | null {
  const segments = path.split('/').filter(Boolean)
  const index = segments.indexOf('place')
  const raw = index === -1 ? '' : segments[index + 1] || ''

  if (raw === '') {
    return null
  }

  const spaced = raw.replace(/\+/g, ' ')

  try {
    return decodeURIComponent(spaced)
  } catch {
    return spaced
  }
}

function googleMapsEmbed(url: URL): FrameEmbed | null {
  const host = bareHost(url.hostname)

  if (!isGoogleHost(host)) {
    return null
  }

  // Either the `maps.` subdomain or a `/maps/...` path marks a Maps link; a
  // plain `google.com/search` link is not one and matches no provider.
  if (!host.startsWith('maps.') && !url.pathname.startsWith('/maps')) {
    return null
  }

  const viewport = readViewport(url.pathname)
  const named = url.searchParams.get('q') || url.searchParams.get('query') || readPlace(url.pathname)

  // A viewport pins an exact point; `q=` and `/place/` only name one, which the
  // embed still resolves server-side.
  const target = viewport ? `${coordinate(viewport.lat)},${coordinate(viewport.lng)}` : named

  if (target === null || target === '') {
    return null
  }

  const params = new URLSearchParams({ output: 'embed', q: target })
  const zoom = viewport?.zoom ?? null

  if (zoom !== null) {
    params.set('z', String(zoom))
  }

  return {
    ...MAP_FRAME,
    embedUrl: `https://maps.google.com/maps?${params.toString()}`,
    id: `googlemaps:${target}${zoom === null ? '' : `@${zoom}`}`,
    label: 'Google Maps',
    provider: 'googlemaps',
    renderer: 'frame',
    sourceUrl: url.toString()
  }
}

function openStreetMapEmbed(url: URL): FrameEmbed | null {
  if (bareHost(url.hostname) !== 'openstreetmap.org') {
    return null
  }

  // OSM keeps its whole viewport in the fragment: `#map=<zoom>/<lat>/<lng>`.
  // Read it as query parameters so extra fragment keys (`layers`, ...) are
  // harmless instead of breaking the parse.
  const fragment = new URLSearchParams(url.hash.replace(/^#/, ''))
  const [zoomRaw = '', latRaw = '', lngRaw = ''] = (fragment.get('map') || '').split('/')
  const zoom = Number(zoomRaw)
  const lat = Number(latRaw)
  const lng = Number(lngRaw)

  if (zoomRaw === '' || latRaw === '' || lngRaw === '') {
    return null
  }

  if (!Number.isFinite(zoom) || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null
  }

  // Span the frame covers, derived from the tile grid: 2^zoom tiles of 256 px
  // across 360 degrees, scaled to the frame box. Deriving it from the frame
  // instead of guessing an offset keeps the bbox consistent with the requested
  // zoom, so the marker sits where the link said it would.
  const worldPx = 256 * 2 ** zoom
  const lonSpan = (MAP_FRAME.maxWidth / worldPx) * 360
  const latSpan = lonSpan / MAP_FRAME.aspectRatio
  const position = { lat: coordinate(lat), lng: coordinate(lng) }

  const bbox = [
    lng - lonSpan / 2,
    lat - latSpan / 2,
    lng + lonSpan / 2,
    lat + latSpan / 2
  ]
    .map(edge => edge.toFixed(5))
    .join(',')

  const params = new URLSearchParams({
    bbox,
    layer: 'mapnik',
    marker: `${position.lat},${position.lng}`
  })

  return {
    ...MAP_FRAME,
    embedUrl: `https://www.openstreetmap.org/export/embed.html?${params.toString()}`,
    id: `openstreetmap:${position.lat},${position.lng}@${zoom}`,
    label: 'OpenStreetMap',
    provider: 'openstreetmap',
    renderer: 'frame',
    sourceUrl: url.toString()
  }
}

export const maps: EmbedMatcher = url => googleMapsEmbed(url) ?? openStreetMapEmbed(url)
