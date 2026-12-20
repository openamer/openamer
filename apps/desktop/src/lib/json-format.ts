export type FormatJsonResult = { ok: true; text: string } | { ok: false; error: string }

/** An error's message, or the best string a thrown non-Error can offer. */
function reason(err: unknown): string {
  return err instanceof Error ? err.message : String(err)
}

/**
 * Pretty-print JSON, or say why it cannot be.
 *
 * Empty input is not a failure: an empty editor is a valid state, so the raw text
 * comes back untouched instead of as an error the caller has to special-case.
 */
export function tryFormatJson(raw: string): FormatJsonResult {
  const text = raw.trim()

  if (text === '') {
    return { ok: true, text: raw }
  }

  try {
    return { ok: true, text: JSON.stringify(JSON.parse(text) as unknown, null, 2) }
  } catch (err) {
    return { ok: false, error: reason(err) }
  }
}
