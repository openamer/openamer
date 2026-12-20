import { useEffect, useRef, useState } from 'react'

import { triggerHaptic } from '@/lib/haptics'

interface UseComposerUrlDialogOptions {
  insertText: (text: string) => void
  onAddUrl?: (url: string) => void
}

// The composer recognises this prefix and resolves the link itself, which is the
// fallback when the host does not handle URL insertion.
const URL_DIRECTIVE = '@url:'

/**
 * State and submission logic behind the composer's "Add URL" dialog: whether it
 * is open, the raw input value, focus on open, and what submitting does.
 *
 * Submitting prefers the host's `onAddUrl`, because only the host can fetch the
 * page title before the link lands in the draft; without that handler the URL is
 * written as an `@url:` directive for the composer to resolve. Input is trimmed
 * first (a pasted URL usually drags whitespace along) and an empty result counts
 * as a cancel, so no dangling directive or empty callback ever happens.
 */
export function useComposerUrlDialog({ insertText, onAddUrl }: UseComposerUrlDialogOptions) {
  const urlInputRef = useRef<HTMLInputElement | null>(null)
  const [urlOpen, setUrlOpen] = useState(false)
  const [urlValue, setUrlValue] = useState('')

  // The field only exists once the dialog is open, so focus waits for a frame;
  // preventScroll keeps the composer from jumping when it takes focus.
  useEffect(() => {
    if (urlOpen) {
      window.requestAnimationFrame(() => urlInputRef.current?.focus({ preventScroll: true }))
    }
  }, [urlOpen])

  const openUrlDialog = () => {
    triggerHaptic('open')
    setUrlOpen(true)
  }

  const submitUrl = () => {
    const url = urlValue.trim()

    if (!url) {
      return
    }

    if (onAddUrl) {
      onAddUrl(url)
    } else {
      insertText(`${URL_DIRECTIVE}${url}`)
    }

    triggerHaptic('success')
    setUrlValue('')
    setUrlOpen(false)
  }

  return { openUrlDialog, setUrlOpen, setUrlValue, submitUrl, urlInputRef, urlOpen, urlValue }
}
