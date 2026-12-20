import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Backdrop } from '@/components/Backdrop'

describe('Backdrop', () => {
  it('renders the prisma field in both themes behind the transcript', () => {
    const { container } = render(<Backdrop />)
    const images = Array.from(container.querySelectorAll('img'))

    expect(images).toHaveLength(2)

    const dark = images.find(img => img.className.includes('dark:block'))
    const light = images.find(img => img.className.includes('dark:hidden'))

    expect(dark, 'dark field image').toBeDefined()
    expect(light, 'light field image').toBeDefined()
    expect(dark?.getAttribute('src')).toContain('prisma-field')
    expect(light?.getAttribute('src')).toContain('prisma-field-light')

    // The grid must never swallow pointer events or sit above the transcript.
    for (const img of images) {
      expect(img.className).toContain('pointer-events-none')
      expect(img.getAttribute('alt')).toBe('')
      expect(img.getAttribute('aria-hidden')).toBeNull()
    }
  })

  it('keeps the field layers out of the accessibility tree', () => {
    const { container } = render(<Backdrop />)
    const layer = container.querySelector('[aria-hidden="true"]')

    expect(layer).not.toBeNull()
    expect(layer?.querySelectorAll('img')).toHaveLength(2)
  })
})
