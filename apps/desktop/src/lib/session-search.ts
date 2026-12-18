import { normalize } from '@/lib/text'
import type { SessionInfo } from '@/types/openamer'

import { sessionTitle } from './chat-runtime'
import { sessionSourceSearchTerms } from './session-source'

/** Every field a session search should look at, as plain strings. */
function searchableFields(session: SessionInfo): string[] {
  return [
    session.id,
    session._lineage_root_id ?? '',
    sessionTitle(session),
    session.preview ?? '',
    session.cwd ?? '',
    session.git_branch ?? '',
    ...sessionSourceSearchTerms(session.source)
  ]
}

/**
 * Does this session match a free-text query?
 *
 * An empty query matches everything: a cleared search box means "no filter", not
 * "match nothing", so the caller never has to special-case it.
 */
export function sessionMatchesSearch(session: SessionInfo, query: string): boolean {
  const needle = normalize(query)

  if (!needle) {
    return true
  }

  return searchableFields(session).some(value => value.toLowerCase().includes(needle))
}
