import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Dialog, DialogContent, DialogTitle } from './dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'

afterEach(cleanup)

// jsdom implements neither of these, yet Radix Select calls them while opening.
window.HTMLElement.prototype.scrollIntoView = vi.fn()
window.HTMLElement.prototype.hasPointerCapture = vi.fn()
window.HTMLElement.prototype.releasePointerCapture = vi.fn()

// Both sides of this repro depend on deferred listeners (setTimeout(0) inside
// DismissableLayer), so every step needs a real timer turn, not a microtask.
const settleDeferredListeners = () => new Promise(resolve => setTimeout(resolve, 10))

describe('REPRO: dismissing an open Select inside a Dialog', () => {
  it('closes only the select, not the dialog, when the press lands on the overlay', async () => {
    // A modal Select sets pointer-events: none on the dialog content, so a click
    // anywhere in the dialog body hit-tests through to the overlay. Firing the
    // pointer sequence straight at the overlay reproduces exactly that target.
    const onOpenChange = vi.fn()

    render(
      <Dialog onOpenChange={onOpenChange} open>
        <DialogContent>
          <DialogTitle>Test dialog</DialogTitle>
          <Select defaultOpen>
            <SelectTrigger aria-label="picker">
              <SelectValue placeholder="pick" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Option A</SelectItem>
            </SelectContent>
          </Select>
        </DialogContent>
      </Dialog>
    )

    await settleDeferredListeners()

    const overlay = document.querySelector('[data-slot="dialog-overlay"]') as HTMLElement

    expect(overlay).toBeTruthy()
    expect(screen.getByText('Option A')).toBeTruthy()

    fireEvent.pointerDown(overlay, { button: 0 })
    fireEvent.pointerUp(overlay, { button: 0 })
    fireEvent.click(overlay, { button: 0 })

    await settleDeferredListeners()

    // The dropdown is gone...
    expect(screen.queryByText('Option A')).toBeNull()
    // ...and the dismissal stopped there instead of climbing to the dialog.
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
  })

  it('still closes the dialog on a genuine overlay click when no dropdown is open', async () => {
    // Control case: with nothing inside consuming the press, the same overlay
    // gesture must dismiss the dialog as usual.
    const onOpenChange = vi.fn()

    render(
      <Dialog onOpenChange={onOpenChange} open>
        <DialogContent>
          <DialogTitle>Test dialog</DialogTitle>
          <Select>
            <SelectTrigger aria-label="picker">
              <SelectValue placeholder="pick" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Option A</SelectItem>
            </SelectContent>
          </Select>
        </DialogContent>
      </Dialog>
    )

    await settleDeferredListeners()

    const overlay = document.querySelector('[data-slot="dialog-overlay"]') as HTMLElement

    fireEvent.pointerDown(overlay, { button: 0 })
    fireEvent.pointerUp(overlay, { button: 0 })
    fireEvent.click(overlay, { button: 0 })

    await settleDeferredListeners()

    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})
