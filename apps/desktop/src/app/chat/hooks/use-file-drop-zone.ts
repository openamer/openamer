import { type DragEvent as ReactDragEvent, useCallback, useEffect, useRef, useState } from 'react'

import { dragHasAttachments } from '@/app/chat/composer/inline-refs'
import { ESCAPE_PRIORITY, pushEscapeLayer } from '@/lib/escape-layers'

import { type DroppedFile, extractDroppedFiles, OPENAMER_PATHS_MIME } from './use-composer-actions'

/** `'session'` is set by callers from the pointer drag session's store — native
 *  drags only ever resolve to `'files'` here (sessions left native DnD; see
 *  session-drag.ts). */
export type DragKind = 'files' | 'session' | null

// Only file drags still ride native DnD in this region. A payload carrying our own
// paths MIME is what we claim; anything else is left to the browser.
const classifyDrag = (event: ReactDragEvent): DragKind =>
  dragHasAttachments(event.dataTransfer, OPENAMER_PATHS_MIME) ? 'files' : null

interface FileDropZoneOptions {
  /** When false the zone ignores drags entirely. */
  enabled?: boolean
  onDropFiles: (files: DroppedFile[]) => void
}

/**
 * "Drop anywhere in this region" affordance for FILE drags — the one drag kind still
 * on native DnD (OS/Finder drops and the project tree have to be).
 *
 * Spread `dropHandlers` onto the container and render an overlay off `dragKind`.
 * Escape aborts an in-flight drag, matching what the sidebar's session drag does.
 */
export function useFileDropZone({ enabled = true, onDropFiles }: FileDropZoneOptions) {
  const [dragKind, setDragKind] = useState<DragKind>(null)
  // Children fire enter/leave per element, so a boolean would flicker the overlay
  // every time the pointer crosses a child boundary. Counting nesting depth makes the
  // overlay mean "inside the region at all" rather than "over this exact node".
  const nesting = useRef(0)
  // Set once the user presses Escape. Native DnD cannot be cancelled at the OS level,
  // so the overlay is dropped here and the trailing `drop` is swallowed instead.
  const abandoned = useRef(false)

  const clear = useCallback(() => {
    nesting.current = 0
    setDragKind(null)
  }, [])

  // eslint-disable-next-line no-restricted-syntax -- `abandoned` is a one-shot abort flag for the in-flight native drag, not an atom mirrored into a ref
  useEffect(() => {
    if (dragKind === null) {
      return
    }

    const releaseEscapeLayer = pushEscapeLayer(ESCAPE_PRIORITY.drag)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return
      }

      // Capture phase + stopPropagation: the drag owns this Escape, so nothing behind
      // the overlay also reacts to it (see drag-session).
      event.preventDefault()
      event.stopPropagation()
      abandoned.current = true
      clear()
    }

    window.addEventListener('keydown', onKeyDown, true)

    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      releaseEscapeLayer()
    }
  }, [dragKind, clear])

  const onDragEnter = useCallback(
    (event: ReactDragEvent) => {
      const kind = enabled ? classifyDrag(event) : null

      if (!kind) {
        return
      }

      event.preventDefault()

      // Depth 0 means a genuinely new drag rather than a child re-entering, which is
      // the only moment the abort flag may be re-armed.
      if (nesting.current === 0) {
        abandoned.current = false
      }

      nesting.current += 1
      setDragKind(kind)
    },
    [enabled]
  )

  const onDragOver = useCallback(
    (event: ReactDragEvent) => {
      if (!enabled || !classifyDrag(event)) {
        return
      }

      // Without this the browser refuses the drop entirely; `copy` gives the cursor
      // the right badge.
      event.preventDefault()
      event.dataTransfer.dropEffect = 'copy'
    },
    [enabled]
  )

  const onDragLeave = useCallback(() => {
    if (enabled && --nesting.current <= 0) {
      clear()
    }
  }, [enabled, clear])

  const onDrop = useCallback(
    (event: ReactDragEvent) => {
      const kind = enabled ? classifyDrag(event) : null

      if (!kind) {
        return
      }

      // Only an Escape abort swallows the drop — deliberately NOT
      // `event.defaultPrevented`: the file tree's app-wide react-dnd HTML5Backend
      // preventDefaults every native file drop in the capture phase, so that flag is
      // always set here and every Finder drop would no-op. A nested target that really
      // wants the drop claims it via stopPropagation and never reaches this bubble
      // handler at all.
      const wasAbandoned = abandoned.current

      event.preventDefault()
      clear()

      if (wasAbandoned) {
        return
      }

      const files = extractDroppedFiles(event.dataTransfer)

      if (files.length) {
        onDropFiles(files)
      }
    },
    [enabled, onDropFiles, clear]
  )

  return {
    dragKind,
    dropHandlers: { onDragEnter, onDragLeave, onDragOver, onDrop, onDropCapture: clear }
  }
}
