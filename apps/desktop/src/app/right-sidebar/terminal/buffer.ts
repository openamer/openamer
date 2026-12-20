import type { Terminal } from '@xterm/xterm'

// Serialized view of the in-app terminal, handed to the agent's `read_terminal`
// tool. Line indices are absolute into xterm's buffer (0 = oldest scrollback
// line), so the agent can page with start_line/count against `total_lines`.
export interface TerminalReadResult {
  total_lines: number
  start: number
  end: number
  viewport_rows: number
  cursor_row: number
  text: string
}

export interface TerminalReadOptions {
  start?: number
  count?: number
}

type TerminalReader = (opts: TerminalReadOptions) => TerminalReadResult

type ActiveBuffer = Terminal['buffer']['active']

// One reader per live terminal id. `activeId` (driven by the tab selection)
// decides which of them the agent's `read_terminal` tool sees. Keeping the
// registry keyed by id is what makes tab switching race-free: the cleanup of a
// tab that is being deactivated can never null out the tab that just activated.
const readers = new Map<string, TerminalReader>()
let activeId: string | null = null

/** Register a live terminal's reader; returns an idempotent unregister. */
export function registerTerminalReader(id: string, reader: TerminalReader): () => void {
  readers.set(id, reader)

  return () => {
    if (readers.get(id) === reader) {
      readers.delete(id)
    }
  }
}

export function setActiveTerminalId(id: string | null): void {
  activeId = id
}

export function readActiveTerminal(opts: TerminalReadOptions = {}): TerminalReadResult | null {
  if (activeId === null) {
    return null
  }

  const reader = readers.get(activeId)

  return reader ? reader(opts) : null
}

/**
 * Visible window in absolute buffer rows, as a half-open `[from, to)` range.
 * The default window is the screen the user is looking at, whose top row is
 * `baseY`; an explicit start wins, and both ends are clamped into the buffer.
 */
function lineWindow(
  start: number | undefined,
  count: number | undefined,
  baseY: number,
  rows: number,
  total: number
): { from: number; to: number } {
  const from = Math.max(0, Math.min(start ?? baseY, total))
  const span = Math.max(1, count ?? rows)

  return { from, to: Math.max(from, Math.min(from + span, total)) }
}

/**
 * Rows `[from, to)` as plain text. `translateToString(true)` right-trims each
 * line and resolves wide characters, dropping SGR color runs — which is exactly
 * what the agent wants to read. Blank padding below the prompt is dropped so the
 * text does not end in a wall of empty lines.
 */
function rowText(buf: ActiveBuffer, from: number, to: number): string {
  const lines: string[] = []

  for (let row = from; row < to; row += 1) {
    lines.push(buf.getLine(row)?.translateToString(true) ?? '')
  }

  while (lines.length > 0 && !lines[lines.length - 1].trim()) {
    lines.pop()
  }

  return lines.join('\n')
}

export function makeTerminalReader(term: Terminal): TerminalReader {
  return ({ start, count }) => {
    const buf = term.buffer.active
    const total = buf.length
    const rows = term.rows
    const { from, to } = lineWindow(start, count, buf.baseY, rows, total)

    return {
      total_lines: total,
      start: from,
      end: to,
      viewport_rows: rows,
      cursor_row: buf.baseY + buf.cursorY,
      text: rowText(buf, from, to)
    }
  }
}
