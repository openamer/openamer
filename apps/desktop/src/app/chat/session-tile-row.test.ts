import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { $sessions } from '@/store/session'
import type { SessionInfo } from '@/types/openamer'

import { listTileSessionRow } from './session-tile-actions'

/** Durable tab id — what the list and the server both key on. */
const STORED_ID = 'stored-tab'
/** Runtime id of the live tab; it is replaced when the session compresses. */
const RUNTIME_ID = 'runtime-tab'

function sessionRow(overrides: Partial<SessionInfo> = {}): SessionInfo {
  return {
    cwd: null,
    ended_at: null,
    id: STORED_ID,
    input_tokens: 0,
    is_active: true,
    last_active: 1,
    message_count: 1,
    model: null,
    output_tokens: 0,
    parent_session_id: null,
    preview: null,
    source: 'desktop',
    started_at: 1,
    title: null,
    tool_call_count: 0,
    ...overrides
  }
}

/** Send `preview` from the tile; `sessions` defaults to the live store. */
function sendFromTile(preview: string, sessions: SessionInfo[] = $sessions.get()) {
  return listTileSessionRow({
    cwd: '/work/repo',
    model: 'claude-opus-5',
    preview,
    runtimeId: RUNTIME_ID,
    sessions,
    storedSessionId: STORED_ID
  })
}

describe('listTileSessionRow', () => {
  beforeEach(() => $sessions.set([]))
  afterEach(() => $sessions.set([]))

  it("lists an unlisted ⌘T tab from the user's first message", () => {
    expect(sendFromTile('fix the tab titles')).toBe(true)

    const listed = $sessions.get().find(session => session.id === STORED_ID)

    expect(listed?.preview).toBe('fix the tab titles')
    expect(listed?.cwd).toBe('/work/repo')
    // Title stays null so the server's auto-title is the one that eventually wins.
    expect(listed?.title).toBeNull()
  })

  it('leaves an already-listed session alone so a real title survives re-sends', () => {
    const titled = sessionRow({ title: 'Tab title fix' })

    expect(sendFromTile('second message', [titled])).toBe(false)
    expect($sessions.get()).toHaveLength(0)
  })

  it('matches a listed session across compression by lineage root', () => {
    // After compression the tab carries a new runtime id but the same lineage root.
    const rotated = sessionRow({ _lineage_root_id: STORED_ID, id: 'stored-tab-compressed-2' })

    expect(sendFromTile('after compression', [rotated])).toBe(false)
  })

  it('does not list a session on an empty or whitespace-only send', () => {
    expect(sendFromTile('')).toBe(false)
    expect(sendFromTile('   ')).toBe(false)
    expect($sessions.get()).toHaveLength(0)
  })

  it('trims the seeded preview', () => {
    sendFromTile('  padded prompt  ')

    expect($sessions.get()[0]?.preview).toBe('padded prompt')
  })
})
