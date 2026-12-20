import { openExternalLink } from '@/lib/external-link'

/**
 * Open a billing-row link, tolerating a missing URL.
 *
 * The rows hand their view-model fields straight through, and "this plan has no
 * link" is a normal state rather than an error. Handling the absence here keeps
 * that guard out of every call site.
 */
export function openExternal(url?: string) {
  if (!url) {
    return
  }

  openExternalLink(url)
}
