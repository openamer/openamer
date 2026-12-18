// Format enforcers for identifier-style inputs, applied live (per keystroke) by
// <SanitizedInput>. They stay lenient on a trailing separator so a value remains
// typeable ("feat/" and then keep going); the final trim happens on submit.

/** Collapse every run matching `pattern` into `replacement`. */
const collapse = (pattern: RegExp, replacement: string) => (value: string) =>
  value.replace(pattern, replacement)

/** Drop a leading run of the characters a ref may not start with. */
const trimLeadingSeparators = (value: string) => value.replace(/^[-./]+/, '')

/** Applied in order to turn free text into a ref git will accept. */
const GIT_REF_RULES: ReadonlyArray<(value: string) => string> = [
  collapse(/\s+/g, '-'),
  collapse(/[^\w./-]/g, ''), // \w = [A-Za-z0-9_]
  collapse(/-{2,}/g, '-'),
  collapse(/\/{2,}/g, '/'),
  collapse(/\.{2,}/g, '.'),
  trimLeadingSeparators
]

/** A git-ref-safe branch name: spaces become "-", forbidden characters go. */
export const gitRef = (raw: string): string =>
  GIT_REF_RULES.reduce((value, rule) => rule(value), raw)

/** Applied in order to turn free text into a kebab slug. */
const SLUG_RULES: ReadonlyArray<(value: string) => string> = [
  value => value.toLowerCase(),
  collapse(/[^a-z0-9]+/g, '-'),
  value => value.replace(/^-+/, '')
]

/** A kebab slug: lowercase, every run of non-alphanumerics becomes one "-". */
export const slug = (raw: string): string =>
  SLUG_RULES.reduce((value, rule) => rule(value), raw)
