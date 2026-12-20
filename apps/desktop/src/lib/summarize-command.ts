// Display-only summarizer for shell commands.
//
// Agents wrap real work in plumbing — `cd <dir> && <cmd> 2>&1 | tail -N; echo
// "x_exit=${PIPESTATUS[0]}"` — which buries the command the user actually cares
// about. This peels the wrapper off in four passes, each with its own small rule
// instead of one unreadable regex:
//
//   1. segment the command on top-level `&&` `||` `;` (quote-aware)
//   2. drop trailing output shapers (`| head`, `| tail`, `| wc`, ...)
//   3. drop env prefixes, redirections and pipes' tails from each segment
//   4. discard setup/banner/status segments, then compact what is left
//
// Nothing here is authoritative: the full command stays available through Copy
// and the tool-detail view, so a wrong guess costs nothing.

/** Commands that only set the stage for the next segment — never "the command". */
const SETUP_HEADS = new Set(['cd', 'pushd', 'popd', 'export', 'set', 'unset', 'source', '.', 'true', 'false', ':'])

/** Last stage of a pipeline that only reshapes output already produced. */
const OUTPUT_SHAPERS = new Set(['head', 'tail', 'wc', 'sort', 'uniq'])

/** `>`, `>>`, `<`, optionally behind a file descriptor: swallows the next token
 *  because that token is the redirect target. */
const REDIRECT_TARGET_RE = /^\d*(?:>>?|<)$/

/** `2>&1`, `<&0`: a descriptor duplication, self-contained in one token. */
const REDIRECT_DUP_RE = /^\d*(?:>&|<&)\d+$/

/** Leading `NAME=value` assignment. */
const ENV_ASSIGNMENT_RE = /^[A-Za-z_]\w*=/

/** Banner and status machinery: rule lines, `_exit=` bookkeeping, `${...}`
 *  expansions at a word start and `PIPESTATUS` reports. */
const BANNER_ECHO_RE = /-{2,}|_exit=|(?:^|\s|=)\$[?{]|PIPESTATUS/

const QUOTE_CHARS = new Set(['"', "'"])

const CHAIN_SEPARATORS = ['&&', '||'] as const

type Quote = '"' | "'"

/** The last path component of a token, so `~/.proto/bin/pnpm` reads as `pnpm`. */
function commandName(token: string): string {
  const parts = token.split('/')

  return parts[parts.length - 1] || token
}

/**
 * Splits `input` wherever `separatorWidth` reports a separator starting at that
 * index (0 means "not a separator"), ignoring anything inside quotes.
 *
 * Quoting is tracked here and nowhere else: a separator or a space inside `'…'`
 * / `"…"` belongs to a single argument, and a quote preceded by a backslash does
 * not close the run. Each splitter below supplies only its own separator rule.
 */
function splitOutsideQuotes(input: string, separatorWidth: (at: number) => number): string[] {
  const parts: string[] = []
  let current = ''
  let quote: null | Quote = null

  for (let at = 0; at < input.length; at += 1) {
    const ch = input[at]!

    if (quote) {
      current += ch

      if (ch === quote && input[at - 1] !== '\\') {
        quote = null
      }

      continue
    }

    if (QUOTE_CHARS.has(ch)) {
      quote = ch as Quote
      current += ch

      continue
    }

    const width = separatorWidth(at)

    if (width > 0) {
      parts.push(current)
      current = ''
      at += width - 1

      continue
    }

    current += ch
  }

  parts.push(current)

  return parts
}

/** Whitespace-separated tokens, with quoted runs kept whole. */
function splitWords(segment: string): string[] {
  return splitOutsideQuotes(segment, at => (/\s/.test(segment[at]!) ? 1 : 0)).filter(Boolean)
}

/** Width of the chain operator at `at`: `&&`/`||` are two characters, `;` and a
 *  newline one, anything else nothing. */
function chainSeparatorWidth(input: string, at: number): number {
  const pair = CHAIN_SEPARATORS.find(operator => input.startsWith(operator, at))

  if (pair) {
    return pair.length
  }

  return input[at] === ';' || input[at] === '\n' ? 1 : 0
}

/**
 * The command's segments, with pipe tails already stripped.
 *
 * A pipe is deliberately NOT a boundary. `cmd 2>&1 | tail -20` is one segment
 * whose output is being shaped; treating `tail` as its own command would report
 * `tail` as the thing the user asked for.
 */
function splitCompoundCommand(input: string): string[] {
  return splitOutsideQuotes(input, at => chainSeparatorWidth(input, at))
    .map(segment => stripPipeTail(segment.trim()))
    .filter(Boolean)
}

/** Cuts everything from the first `| head` / `| tail` / `| wc` / `| sort` /
 *  `| uniq` onwards: output shaping, not the command. */
function stripPipeTail(segment: string): string {
  const words = splitWords(segment)
  const kept: string[] = []

  for (let at = 0; at < words.length; at += 1) {
    if (words[at] === '|' && OUTPUT_SHAPERS.has(commandName(words[at + 1] ?? ''))) {
      break
    }

    kept.push(words[at]!)
  }

  return kept.join(' ').trim()
}

/** Drops redirections (and the file a `>` points at), keeping the words that
 *  make up the command itself. */
function stripRedirections(segment: string): string {
  const words = splitWords(segment)
  const kept: string[] = []

  for (let at = 0; at < words.length; at += 1) {
    const word = words[at]!

    if (REDIRECT_TARGET_RE.test(word)) {
      at += 1

      continue
    }

    if (REDIRECT_DUP_RE.test(word)) {
      continue
    }

    kept.push(word)
  }

  return kept.join(' ').trim()
}

/** The command a segment actually runs: env assignments skipped, path stripped. */
function headWord(segment: string): string {
  const tokens = splitWords(segment)
  let at = 0

  while (at < tokens.length && ENV_ASSIGNMENT_RE.test(tokens[at]!)) {
    at += 1
  }

  return commandName(tokens[at] ?? '')
}

/**
 * Whether a segment is only a banner or a status report.
 *
 * `echo $VALUE` alone is not noise — it can be the command's real output — so
 * only an echo carrying shell bookkeeping is treated as plumbing.
 */
function isBannerEcho(segment: string): boolean {
  const words = splitWords(segment)

  if (commandName(words[0] ?? '') !== 'echo') {
    return false
  }

  return BANNER_ECHO_RE.test(words.slice(1).join(' '))
}

/**
 * Reduces a verbose shell command to its main command, for display.
 *
 * One surviving command is shown as-is. Several surviving commands are compacted
 * to `first command + N commands` rather than flooding the row with every probe.
 * When everything was plumbing, the original text is returned unchanged — a
 * useless summary is worse than no summary.
 */
export function summarizeShellCommand(raw: string): string {
  const original = (raw ?? '').trim()

  if (!original) {
    return ''
  }

  const segments = splitCompoundCommand(original)

  if (segments.length <= 1) {
    return stripRedirections(original) || original
  }

  const core = segments.map(stripRedirections).filter(segment => {
    return segment && !SETUP_HEADS.has(headWord(segment)) && !isBannerEcho(segment)
  })

  if (core.length === 0) {
    return original
  }

  if (core.length === 1) {
    return core[0]!
  }

  const hidden = core.length - 1

  return `${core[0]} + ${hidden} ${hidden === 1 ? 'command' : 'commands'}`
}
