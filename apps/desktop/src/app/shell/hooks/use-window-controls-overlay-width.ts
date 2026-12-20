import { useEffect, useState } from 'react'

// Measure the width the native window controls (min/max/close) actually occupy,
// read straight out of the browser instead of reserving a hardcoded number.
//
// While Electron's Window Controls Overlay is active (native Windows as well as
// WSLg), Chromium exposes `navigator.windowControlsOverlay`. Its
// getTitlebarAreaRect() reports the draggable title-bar rect that EXCLUDES the
// controls, so their width on the right is `innerWidth - rect.right`. That stays
// correct by construction across DPI changes, host themes and window states: no
// magic numbers, and no guessing whether the footprint came from WSLg or from
// Windows.
//
// null means the overlay is unavailable (macOS, plain Linux, or before the first
// layout pass), so callers fall back to the static reservation the main process
// reports.

interface WindowControlsOverlayLike {
  visible: boolean
  getTitlebarAreaRect: () => DOMRect
  addEventListener: (type: 'geometrychange', cb: () => void) => void
  removeEventListener: (type: 'geometrychange', cb: () => void) => void
}

const overlay = () =>
  (navigator as Navigator & { windowControlsOverlay?: WindowControlsOverlayLike }).windowControlsOverlay ?? null

function measure(wco: WindowControlsOverlayLike | null): number | null {
  const rect = wco?.visible ? wco.getTitlebarAreaRect() : null

  // Either there is no overlay, or it has not been laid out yet.
  if (!rect?.width) {
    return null
  }

  const width = Math.round(window.innerWidth - rect.right)

  return width > 0 ? width : null
}

/**
 * Live width (px) of the right-side native window-controls overlay, or null when
 * the platform/build exposes no overlay (caller should use the static fallback).
 */
export function useWindowControlsOverlayWidth(): number | null {
  const [width, setWidth] = useState<number | null>(() => measure(overlay()))

  useEffect(() => {
    const wco = overlay()

    if (!wco) {
      return
    }

    const update = () => setWidth(measure(wco))

    // Re-measure on overlay geometry changes (maximize/restore, DPI) and on window
    // resize, because innerWidth is part of the calculation.
    wco.addEventListener('geometrychange', update)
    window.addEventListener('resize', update)
    update()

    return () => {
      wco.removeEventListener('geometrychange', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return width
}
