import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { __resetSessionLinkTitleCache } from '@/lib/session-link-title'
import { $sessions } from '@/store/session'
import type { SessionInfo } from '@/types/openamer'

import { MarkdownTextContent } from './markdown-text'

/** The ref form the agent writes, without the `@session:` prefix. */
const REF = 'work/20260101_abc123'

function sessionFixture(overrides: Partial<SessionInfo> = {}): SessionInfo {
  return {
    ended_at: null,
    id: '20260101_abc123',
    input_tokens: 0,
    is_active: false,
    last_active: 1_000,
    message_count: 1,
    model: null,
    output_tokens: 0,
    preview: null,
    profile: 'work',
    source: 'cli',
    started_at: 1_000,
    title: 'Branch plan',
    tool_call_count: 0,
    ...overrides
  }
}

const renderMarkdown = (text: string) => render(<MarkdownTextContent isRunning={false} text={text} />)

afterEach(() => {
  cleanup()
  $sessions.set([])
  __resetSessionLinkTitleCache()
})

// Full pipeline for the agent-authored path: a bare ref in assistant markdown
// has to survive preprocessMarkdown → Streamdown → MarkdownLink and come out as
// an inline link titled after the session, not as literal text.
describe('MarkdownTextContent session refs', () => {
  it('renders an agent-written @session ref as a link showing the session title', async () => {
    $sessions.set([sessionFixture()])

    renderMarkdown(`Context lives in @session:${REF} today.`)

    const link = await screen.findByTitle(REF)

    expect(link.tagName).toBe('A')
    expect(link.textContent).toBe('Branch plan')
    // The raw ref must not survive alongside the link.
    expect(screen.queryByText(/@session:/)).toBeNull()
  })

  it('falls back to a short id when the session is unknown', async () => {
    renderMarkdown(`See @session:${REF} for context.`)

    const link = await screen.findByTitle(REF)

    expect(link.textContent).toBe('20260101…')
  })

  it('leaves a ref inside inline code as literal text', () => {
    renderMarkdown(`Write \`@session:${REF}\` to link a chat.`)

    expect(screen.getByText(`@session:${REF}`)).toBeTruthy()
    expect(screen.queryByTitle(REF)).toBeNull()
  })
})
