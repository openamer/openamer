/**
 * Contract for the icons module: no export may decorate itself.
 *
 * The legacy stub wrapper used to stamp four corner nodes (circle cx/cy=4,
 * r=1.5) plus a faint frame onto every icon it built. Across 49 icons that is
 * 196 dots, and at the 12px status-bar size the dots were the only part still
 * legible. These tests fail if any export brings that decoration back, and
 * pin the second half of the contract: a stub icon must honour the size the
 * caller passes instead of rendering a fixed 24px box.
 */
import { type ComponentType, createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import * as icons from '@/lib/icons'

type IconComponent = ComponentType<Record<string, unknown>>

const ICONS = Object.entries(icons).filter(([, value]) => typeof value === 'function') as Array<[string, IconComponent]>

function render(Icon: IconComponent, props: Record<string, unknown> = {}): string {
  return renderToStaticMarkup(createElement(Icon, props))
}

describe('icons module', () => {
  it('exports renderable icons', () => {
    expect(ICONS.length).toBeGreaterThan(20)
  })

  it('no export stamps the four corner nodes of the old neural wrapper', () => {
    const offenders: string[] = []

    for (const [name, Icon] of ICONS) {
      const markup = render(Icon)

      if (!markup.includes('<svg')) {
        continue
      }

      // The wrapper's signature: corner circles at (4,4)/(20,4) and the faint frame.
      if (/<circle[^>]*cx="4"[^>]*cy="4"/.test(markup) || /<circle[^>]*cy="4"[^>]*cx="4"/.test(markup)) {
        offenders.push(name)
      }
    }

    expect(offenders).toEqual([])
  })

  it('no export draws the faint frame of the old neural wrapper', () => {
    const offenders: string[] = []

    for (const [name, Icon] of ICONS) {
      const markup = render(Icon)

      if (!markup.includes('<svg')) {
        continue
      }

      if (markup.includes('<line') && markup.includes('opacity="0.3"')) {
        offenders.push(name)
      }
    }

    expect(offenders).toEqual([])
  })

  it('legacy stub icons honour the size prop instead of a fixed 24px box', () => {
    // The stub helper is the icon family the wrapper used to decorate; the Oa
    // set is sized by its caller's class. These four are built by the helper.
    const legacy = ['MonitorPlay', 'RefreshCwIcon', 'ZoomIn', 'ZoomOut']

    for (const name of legacy) {
      const Icon = (icons as unknown as Record<string, IconComponent>)[name]
      expect(Icon, name).toBeDefined()
      const small = render(Icon, { size: 12 })
      expect(small, name).toContain('width="12"')
      expect(small, name).toContain('height="12"')
    }
  })
})
