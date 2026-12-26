import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Intro } from './intro'

afterEach(cleanup)

// The copy lookup is irrelevant here — an empty intro block exercises the
// WORDMARK fallback that the heading always renders.
vi.mock('@/i18n', () => ({
  useI18n: () => ({
    t: { intro: { personas: {}, personaMode: { headlines: [], bodies: [] } } }
  })
}))

describe('Intro wordmark', () => {
  it('renders the single-word OPENAMER mark, not the two-word lockup', () => {
    render(<Intro />)

    const mark = screen.getByLabelText('OPENAMER')

    expect(mark.textContent).toContain('OPENAMER')
    expect(mark.textContent).not.toContain('AGENT')
  })

  it('sets the mark in the bundled Inter face at medium weight, openly tracked', () => {
    render(<Intro />)

    const mark = screen.getByLabelText('OPENAMER')

    expect(mark.className).toContain("font-['Inter_Variable']")
    expect(mark.className).toContain('font-medium')
    expect(mark.className).toContain('tracking-[0.14em]')
  })
})
