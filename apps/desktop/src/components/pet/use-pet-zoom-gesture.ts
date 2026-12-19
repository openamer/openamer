import { type RefObject, useEffect } from 'react'

import { $petInfo } from '@/store/pet'
import { nextScaleFromWheel, PET_SCALE_DEFAULT } from '@/store/pet-gallery'

/**
 * Where a zoom gesture landed, plus how far it moved the scale. Handing this to
 * the caller lets it scale around the cursor — the pixel under the pointer stays
 * put — instead of letting the pet grow out of a fixed corner.
 */
export interface PetZoomAnchor {
  clientX: number
  clientY: number
  /** new / old scale, clamp-aware: exactly 1 when the gesture hit a bound. */
  ratio: number
}

/**
 * Alt (Option on macOS) + wheel resizes a pet element. Holding the modifier is
 * what separates the two gestures — a plain wheel over the pet must still scroll
 * the page underneath it, so we only call `preventDefault` while Alt is down.
 *
 * The listener is registered natively and non-passively, which is the only way
 * the conditional `preventDefault` is honoured; it also stops Electron from
 * reading the gesture as a page zoom. Scale is read live from `$petInfo` at event
 * time, so consecutive steps compound without rebinding anything.
 *
 * `ready` reports whether the pet element is actually on screen (both callers
 * render null until a pet is enabled). It belongs in the dependency list because
 * a mounting element changes `ref.current` without ever re-running the effect.
 */
export function usePetZoomGesture<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onScale: (scale: number, anchor: PetZoomAnchor) => void,
  ready: boolean
): void {
  useEffect(() => {
    const element = ref.current

    if (!element || !ready) {
      return
    }

    const handleWheel = (wheel: WheelEvent) => {
      if (!wheel.altKey) {
        return
      }

      wheel.preventDefault()

      const base = $petInfo.get().scale ?? PET_SCALE_DEFAULT
      const scale = nextScaleFromWheel(base, wheel.deltaY)

      onScale(scale, { clientX: wheel.clientX, clientY: wheel.clientY, ratio: scale / base })
    }

    element.addEventListener('wheel', handleWheel, { passive: false })

    return () => element.removeEventListener('wheel', handleWheel)
  }, [ref, onScale, ready])
}
