import { describe, expect, it } from 'vitest'

import { ESCAPE_PRIORITY, isTopEscapeLayer, pushEscapeLayer } from './escape-layers'

describe('escape-layers', () => {
  it('treats any layer as top while nothing is registered', () => {
    expect(isTopEscapeLayer(ESCAPE_PRIORITY.narrowOverlay)).toBe(true)
  })

  it('makes a lower layer yield to an open higher one, and hand top back when it closes', () => {
    const closeOverlay = pushEscapeLayer(ESCAPE_PRIORITY.overlay)

    // A narrow overlay sitting under a full-page overlay must stay passive.
    expect(isTopEscapeLayer(ESCAPE_PRIORITY.narrowOverlay)).toBe(false)
    // The overlay itself is what Escape belongs to.
    expect(isTopEscapeLayer(ESCAPE_PRIORITY.overlay)).toBe(true)

    closeOverlay()
    expect(isTopEscapeLayer(ESCAPE_PRIORITY.narrowOverlay)).toBe(true)
  })

  it('counts equal priority as top, so ties all act', () => {
    const close = pushEscapeLayer(ESCAPE_PRIORITY.zoneEditor)

    expect(isTopEscapeLayer(ESCAPE_PRIORITY.zoneEditor)).toBe(true)
    expect(isTopEscapeLayer(ESCAPE_PRIORITY.layoutEdit)).toBe(false)
    close()
  })

  it('tracks the highest of several simultaneously open layers', () => {
    const closers = [
      pushEscapeLayer(ESCAPE_PRIORITY.narrowOverlay),
      pushEscapeLayer(ESCAPE_PRIORITY.layoutEdit),
      pushEscapeLayer(ESCAPE_PRIORITY.zoneEditor)
    ]

    expect(isTopEscapeLayer(ESCAPE_PRIORITY.zoneEditor)).toBe(true)
    expect(isTopEscapeLayer(ESCAPE_PRIORITY.layoutEdit)).toBe(false)

    // Zone editor closes — layout edit becomes the owner of Escape.
    closers[2]()
    expect(isTopEscapeLayer(ESCAPE_PRIORITY.layoutEdit)).toBe(true)

    closers.forEach(close => close())
    expect(isTopEscapeLayer(ESCAPE_PRIORITY.narrowOverlay)).toBe(true)
  })
})
