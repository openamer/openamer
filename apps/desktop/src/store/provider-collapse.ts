import { Codecs, persistentAtom } from '@/lib/persisted'

// Which provider groups the model picker renders folded shut. One global key on
// purpose: folding a group is a property of how this person likes to read a
// dropdown, not of any single profile's model configuration, so it must survive
// a profile switch the way a window size would.
const STORAGE_KEY = 'openamer.desktop.collapsed-providers'

/**
 * Slugs of collapsed providers, oldest collapse first.
 *
 * Entries are never reconciled against the currently configured provider list.
 * The picker's catalog is profile-scoped, so a slug can legitimately be stale
 * for the active profile while still meaning something for the next one.
 * Pruning against the live catalog would therefore throw away a real preference
 * on every switch and silently re-expand groups the user had folded. Stale slugs
 * are also cheap to keep: they are drawn from a small bounded set of known
 * provider names, never from arbitrary user text, and a stale slug simply never
 * matches anything the picker iterates over.
 */
export const $collapsedProviders = persistentAtom<string[]>(STORAGE_KEY, [], Codecs.stringArray)

/** Fold a provider group if it is open, unfold it if it is folded. */
export function toggleCollapsedProvider(slug: string): void {
  const collapsed = $collapsedProviders.get()
  const remaining = collapsed.filter(entry => entry !== slug)

  // The filter only shortens the list when the slug was in it, so a changed
  // length is the "already folded, unfold it" case; otherwise append.
  $collapsedProviders.set(remaining.length === collapsed.length ? [...collapsed, slug] : remaining)
}
