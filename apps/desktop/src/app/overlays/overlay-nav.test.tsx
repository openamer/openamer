import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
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

  it('keeps a branch closed while neither it nor a child is active', () => {
    render(<OverlayNav groups={groups('model')} />)

    const rail = within(document.querySelector('aside') as HTMLElement)

    expect(rail.queryByRole('button', { name: 'Accounts' })).toBeNull()
    expect(rail.queryByRole('button', { name: 'API keys' })).toBeNull()
  })

  it('opens the branch that holds the active sub-view', () => {
    render(<OverlayNav groups={groups('keys')} />)

    const rail = within(document.querySelector('aside') as HTMLElement)

    expect(rail.getByRole('button', { name: 'Accounts' })).toBeTruthy()
    expect(rail.getByRole('button', { name: 'API keys' })).toBeTruthy()
  })

  it('opens and closes a branch by clicking its parent row', () => {
    render(<OverlayNav groups={groups('model')} />)

    const rail = () => within(document.querySelector('aside') as HTMLElement)
    const parent = rail().getByRole('button', { name: 'Providers' })

    fireEvent.click(parent)
    expect(rail().getByRole('button', { name: 'Accounts' })).toBeTruthy()

    fireEvent.click(rail().getByRole('button', { name: 'Providers' }))
    expect(rail().queryByRole('button', { name: 'Accounts' })).toBeNull()
  })

  it('marks the active row and the active sub-view', () => {
    render(<OverlayNav groups={groups('keys')} />)

    const rail = within(document.querySelector('aside') as HTMLElement)

    expect(rail.getByRole('button', { name: 'API keys' }).className).toContain('font-medium')
    expect(rail.getByRole('button', { name: 'Accounts' }).className).not.toContain('font-medium')
  })
})
