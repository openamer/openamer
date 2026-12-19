'use client'

import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * Wheel guard for interactive frames (maps).
 *
 * The overlay sits on top of the frame and is transparent; it is present only
 * while no modifier is held, so a normal wheel gesture keeps scrolling the
 * transcript and ⌘/Ctrl hands the gesture to the map.
 */
export function ScrollGate() {
  const [modifierHeld, setModifierHeld] = useState(false)

  useEffect(() => {
    const track = (event: KeyboardEvent) => setModifierHeld(event.metaKey || event.ctrlKey)
    const release = () => setModifierHeld(false)

    window.addEventListener('keydown', track)
    window.addEventListener('keyup', track)
    window.addEventListener('blur', release)

    return () => {
      window.removeEventListener('keydown', track)
      window.removeEventListener('keyup', track)
      window.removeEventListener('blur', release)
    }
  }, [])

  return (
    <div className={cn('group/gate absolute inset-0', modifierHeld ? 'pointer-events-none' : 'pointer-events-auto')}>
      <span className="pointer-events-none absolute bottom-2 left-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[0.625rem] font-medium text-white opacity-0 transition-opacity group-hover/embed:opacity-100">
        Hold ⌘ to zoom
      </span>
    </div>
  )
}
