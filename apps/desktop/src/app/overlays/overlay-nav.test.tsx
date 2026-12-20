import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { Box, Globe, KeyRound } from '@/lib/icons'

import { OverlayNav, type OverlayNavGroup } from './overlay-split-layout'

beforeAll(() => {
  Element.prototype.hasPointerCapture ??= () => false
  Element.prototype.releasePointerCapture ??= () => undefined
  Element.prototype.setPointerCapture ??= () => undefined
  HTMLElement.prototype.scrollIntoView ??= () => undefined
  window.matchMedia ??= (() =>
    ({ addEventListener: () => undefined, matches: false, removeEventListener: () => undefined }) as never)
})

const noop = vi.fn()

function groups(active: string): OverlayNavGroup[] {
  return [
    { active: active === 'model', heading: 'Chat & answers', icon: Box, id: 'model', label: 'Model', onSelect: noop },
    {
      active: active === 'providers',
      children: [
        { active: active === 'accounts', icon: KeyRound, id: 'accounts', label: 'Accounts', onSelect: noop },
        { active: active === 'keys', icon: Globe, id: 'keys', label: 'API keys', onSelect: noop }
      ],
      heading: 'Access & keys',
      icon: KeyRound,
      id: 'providers',
      label: 'Providers',
      onSelect: noop
    }
  ]
}

describe('OverlayNav', () => {
  afterEach(() => {
    cleanup()
  })

  it('prints the group heading above its first row', () => {
    render(<OverlayNav groups={groups('model')} />)

    expect(screen.getByText('Chat & answers')).toBeTruthy()
    expect(screen.getByText('Access & keys')).toBeTruthy()
  })

  it('lists the sub-views even while their parent row is not the active one', () => {
    render(<OverlayNav groups={groups('model')} />)

    const rail = within(document.querySelector('aside') as HTMLElement)

    expect(rail.getByRole('button', { name: 'Accounts' })).toBeTruthy()
    expect(rail.getByRole('button', { name: 'API keys' })).toBeTruthy()
  })

  it('marks the active row and the active sub-view', () => {
    render(<OverlayNav groups={groups('keys')} />)

    const rail = within(document.querySelector('aside') as HTMLElement)

    expect(rail.getByRole('button', { name: 'API keys' }).className).toContain('font-medium')
    expect(rail.getByRole('button', { name: 'Accounts' }).className).not.toContain('font-medium')
  })
})
