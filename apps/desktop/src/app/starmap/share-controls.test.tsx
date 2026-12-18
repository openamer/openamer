import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { ShareControls } from './share-controls'

const LABEL = 'Import / export map'

describe('ShareControls', () => {
  afterEach(() => {
    cleanup()
  })

  it('opens its dialog from the trigger that also carries a tooltip', async () => {
    render(<ShareControls shareCode="map-code" />)

    const trigger = screen.getByRole('button', { name: LABEL })

    // The tooltip is the reason this test exists: an earlier version mounted it
    // over the trigger and swallowed the click.
    fireEvent.pointerMove(trigger, { pointerType: 'mouse' })

    expect((await screen.findByRole('tooltip')).textContent).toContain(LABEL)

    fireEvent.click(trigger)

    const dialog = await screen.findByRole('dialog')

    expect(within(dialog).getByRole('heading', { name: LABEL })).toBeTruthy()
  })
})
