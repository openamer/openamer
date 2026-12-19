import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { IdleMount } from './idle-mount'

// Every case here stubs globals, so the teardown has to undo both the DOM and
// the stubs — otherwise the second case inherits the first one's idle scheduler.
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('IdleMount', () => {
  it('mounts eagerly where requestIdleCallback is unavailable', () => {
    vi.stubGlobal('requestIdleCallback', undefined)

    render(
      <IdleMount>
        <span>child</span>
      </IdleMount>
    )

    expect(screen.getByText('child')).toBeTruthy()
  })

  it('defers the child to idle, then keeps it mounted', () => {
    // The scheduled callback is captured rather than executed, because the
    // interesting half of the contract is what has NOT rendered yet.
    let scheduled: (() => void) | null = null

    const idleSpy = vi.fn((callback: () => void) => {
      scheduled = callback

      return 1
    })

    vi.stubGlobal('requestIdleCallback', idleSpy)
    vi.stubGlobal('cancelIdleCallback', vi.fn())

    render(
      <IdleMount>
        <span>child</span>
      </IdleMount>
    )

    expect(screen.queryByText('child')).toBeNull()
    expect(idleSpy).toHaveBeenCalledOnce()

    act(() => scheduled?.())

    expect(screen.getByText('child')).toBeTruthy()
  })
})
