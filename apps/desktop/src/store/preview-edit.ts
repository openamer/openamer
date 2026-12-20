import { atom } from 'nanostores'

// Preview targets that are holding uncommitted spot-editor edits, keyed by the
// target URL. The URL is already the identity the rail tab renders from, so
// keeping the map here means the "modified" dot needs no prop threading from the
// editor inside the pane up to the tab that shows it.
export const $dirtyPreviewUrls = atom<Record<string, true>>({})

export function setPreviewDirty(url: string, dirty: boolean): void {
  // Without a URL there is no tab to mark; storing the empty key would leak a
  // phantom dirty entry that nothing can ever clear.
  if (!url) {
    return
  }

  const dirtyUrls = $dirtyPreviewUrls.get()

  // Both branches below are guarded on an actual change: publishing an equal
  // object would wake every tab subscriber for a no-op editor event.
  if (dirty) {
    if (!dirtyUrls[url]) {
      $dirtyPreviewUrls.set({ ...dirtyUrls, [url]: true })
    }

    return
  }

  if (dirtyUrls[url]) {
    const cleared = { ...dirtyUrls }
    delete cleared[url]
    $dirtyPreviewUrls.set(cleared)
  }
}
