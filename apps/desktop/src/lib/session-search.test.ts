import { describe, expect, it } from 'vitest'

import type { SessionInfo } from '@/types/openamer'

import { sessionMatchesSearch } from './session-search'

/** A realistic loaded session; every field the matcher may look at is present. */
function session(overrides: Partial<SessionInfo> = {}): SessionInfo {
  return {
    archived: false,
    cwd: '/home/user/projects/openamer-agent',
    ended_at: null,
    id: '20260603_090200_abcd12',
    input_tokens: 0,
    is_active: false,
    last_active: 1_000,
    message_count: 2,
    model: 'claude',
    output_tokens: 0,
    preview: 'Fix Desktop session search',
    source: 'cli',
    started_at: 1_000,
    title: 'Desktop Search Feature',
    tool_call_count: 0,
    ...overrides
  }
}

describe('sessionMatchesSearch', () => {
  it('matches a loaded session on the whole id and on any fragment of it', () => {
    const target = session()

    expect(sessionMatchesSearch(target, '20260603_090200_abcd12')).toBe(true)
    expect(sessionMatchesSearch(target, '090200')).toBe(true)
    expect(sessionMatchesSearch(target, 'ABCD12')).toBe(true)
  })

  it('matches a projected compression session through its lineage root id', () => {
    const target = session({
      _lineage_root_id: '20260602_235959_root99',
      id: '20260603_010000_tip01'
    })

    expect(sessionMatchesSearch(target, 'root99')).toBe(true)
    expect(sessionMatchesSearch(target, '20260602')).toBe(true)
  })

  it('still matches on title, preview and workspace path', () => {
    const target = session()

    expect(sessionMatchesSearch(target, 'desktop search')).toBe(true)
    expect(sessionMatchesSearch(target, 'session search')).toBe(true)
    expect(sessionMatchesSearch(target, 'openamer-agent')).toBe(true)
  })

  it('matches on the git branch, in full and in part', () => {
    expect(sessionMatchesSearch(session({ git_branch: 'feat/cool-thing' }), 'feat/cool-thing')).toBe(true)
    expect(sessionMatchesSearch(session({ git_branch: 'feat/cool-thing' }), 'cool')).toBe(true)
    expect(sessionMatchesSearch(session({ git_branch: 'main' }), 'main')).toBe(true)
  })

  it('matches on the source platform, including its aliases', () => {
    expect(sessionMatchesSearch(session({ source: 'telegram' }), 'Telegram')).toBe(true)
    expect(sessionMatchesSearch(session({ source: 'whatsapp' }), 'WhatsApp')).toBe(true)
    expect(sessionMatchesSearch(session({ source: 'whatsapp' }), 'wa')).toBe(true)
    expect(sessionMatchesSearch(session({ source: 'slack' }), 'slack')).toBe(true)
    expect(sessionMatchesSearch(session({ source: 'bluebubbles' }), 'imessage')).toBe(true)
  })

  it('rejects a query that hits nothing', () => {
    expect(sessionMatchesSearch(session(), 'totally-unrelated')).toBe(false)
  })
})
