import { afterEach, describe, expect, it } from 'vitest'

import { ownViewport } from './timeline'

/**
 * One window can host several chat surfaces at once: two side by side in a
 * split, plus kept-alive inactive tabs stacked behind them. A timeline must
 * scroll the thread of the surface it belongs to, never the first one it finds.
 */

const viewportFor = (surfaceId: string) => `viewport-${surfaceId}`
const timelineFor = (surfaceId: string) => `timeline-${surfaceId}`

/** Markup for one chat surface: an anchor owning a viewport and a timeline slot. */
const surface = (surfaceId: string, { hidden = false } = {}) => `
  <div ${hidden ? 'data-pane-hidden' : ''}>
    <div data-session-anchor="${surfaceId}">
      <div data-slot="aui_thread-viewport" id="${viewportFor(surfaceId)}"></div>
      <div data-slot="thread-timeline" id="${timelineFor(surfaceId)}"></div>
    </div>
  </div>
`

/** Resolve the viewport that the given surface's timeline should scroll. */
const viewportOf = (surfaceId: string) => ownViewport(document.getElementById(timelineFor(surfaceId)))?.id

afterEach(() => {
  document.body.innerHTML = ''
})

describe('ownViewport', () => {
  it('resolves the viewport of the surface the timeline lives in', () => {
    document.body.innerHTML = surface('workspace') + surface('session-tile:b')

    // The neighbouring surface is asked about first on purpose: a document-wide
    // lookup would hand the tile the workspace's viewport.
    expect(viewportOf('session-tile:b')).toBe(viewportFor('session-tile:b'))
    expect(viewportOf('workspace')).toBe(viewportFor('workspace'))
  })

  it('ignores a kept-alive tab that matches first', () => {
    document.body.innerHTML = surface('workspace', { hidden: true }) + surface('session-tile:b')

    expect(viewportOf('session-tile:b')).toBe(viewportFor('session-tile:b'))
  })

  it('falls back to the document when there is no surface around it', () => {
    document.body.innerHTML = '<div data-slot="aui_thread-viewport" id="viewport-lone"></div>'

    expect(ownViewport(null)?.id).toBe('viewport-lone')
  })
})
