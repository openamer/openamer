import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { ErrorBoundary } from '@/components/error-boundary'
import { ThemeProvider } from '@/themes/context'

import { PetOverlayApp } from './pet-overlay-app'

// index.html pre-paints an opaque themed background so normal windows never
// flash. The overlay window must be see-through, so every host layer is forced
// transparent after that paint; a style element is used (not inline styles) so
// the rule can carry `!important` and outrank the boot stylesheet.
const TRANSPARENT_HOST_RULE = 'html,body,#root{background:transparent !important;}'

/**
 * Boot the pet-overlay window, which the shared bundle serves for `?win=overlay`
 * so it reuses the app's CSS and atoms while mounting only a minimal surface:
 * no app shell, no gateway, no I18n (the bubble strings are inlined).
 */
export function mountPetOverlay(): void {
  const transparency = document.createElement('style')
  transparency.textContent = TRANSPARENT_HOST_RULE
  document.head.appendChild(transparency)

  const host = document.getElementById('root')

  if (!host) {
    return
  }

  const root = createRoot(host)

  root.render(
    <StrictMode>
      <ErrorBoundary label="pet-overlay">
        <ThemeProvider>
          <PetOverlayApp />
        </ThemeProvider>
      </ErrorBoundary>
    </StrictMode>
  )
}
