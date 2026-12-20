import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import type { Extension } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { tags as t, type Tag } from '@lezer/highlight'

/**
 * The spot editor replaces the read-only preview in place, so it has to land on
 * the same colours or the file flickers. We mirror GitHub's `default` palettes
 * (the ones the Shiki read view uses) as a flat slot table, then paint Lezer tags
 * from it. Lezer tokenizes differently from TextMate, so this is a palette match,
 * not a byte-identical one — close enough that switching modes stays quiet.
 */

interface GithubPalette {
  comment: string
  constant: string
  entity: string
  fg: string
  keyword: string
  number: string
  string: string
  tag: string
  type: string
}

const DARK: GithubPalette = {
  comment: '#8b949e',
  constant: '#79c0ff',
  entity: '#d2a8ff',
  fg: '#e6edf3',
  keyword: '#ff7b72',
  number: '#79c0ff',
  string: '#a5d6ff',
  tag: '#7ee787',
  type: '#ffa657'
}

const LIGHT: GithubPalette = {
  comment: '#6e7781',
  constant: '#0550ae',
  entity: '#8250df',
  fg: '#1f2328',
  keyword: '#cf222e',
  number: '#0550ae',
  string: '#0a3069',
  tag: '#116329',
  type: '#953800'
}

/**
 * One row of the tag table: the palette slot to paint with plus the tags it
 * applies to. `slot` is omitted for the two rows GitHub leaves uncoloured
 * (strong/emphasis keep the inherited foreground). Order is preserved because
 * later rows win ties on shared tags — `tagName` and `propertyName` both appear
 * twice on purpose, in specificity order.
 */
interface TokenRule {
  fontStyle?: 'italic'
  fontWeight?: 'bold'
  slot?: keyof GithubPalette
  tags: Tag[]
  textDecoration?: 'underline'
}

const TOKEN_RULES: readonly TokenRule[] = [
  { slot: 'keyword', tags: [t.keyword, t.modifier, t.controlKeyword, t.operatorKeyword, t.moduleKeyword] },
  { slot: 'string', tags: [t.string, t.special(t.string), t.attributeValue] },
  // Regexps and escapes ride the tag green in GitHub's default themes.
  { slot: 'tag', tags: [t.regexp, t.escape] },
  { fontStyle: 'italic', slot: 'comment', tags: [t.comment, t.lineComment, t.blockComment, t.docComment] },
  {
    slot: 'entity',
    tags: [
      t.function(t.variableName),
      t.function(t.propertyName),
      t.definition(t.function(t.variableName)),
      t.labelName
    ]
  },
  { slot: 'number', tags: [t.number, t.bool, t.atom] },
  { slot: 'constant', tags: [t.constant(t.variableName), t.standard(t.variableName)] },
  { slot: 'type', tags: [t.typeName, t.className, t.namespace] },
  { slot: 'tag', tags: [t.tagName] },
  { slot: 'constant', tags: [t.attributeName, t.propertyName] },
  { slot: 'fg', tags: [t.variableName] },
  {
    slot: 'fg',
    tags: [t.operator, t.punctuation, t.separator, t.bracket, t.angleBracket, t.derefOperator]
  },
  { slot: 'comment', tags: [t.meta, t.processingInstruction] },
  { slot: 'constant', tags: [t.link, t.url], textDecoration: 'underline' },
  { fontWeight: 'bold', slot: 'constant', tags: [t.heading] },
  { fontWeight: 'bold', tags: [t.strong] },
  { fontStyle: 'italic', tags: [t.emphasis] },
  { slot: 'keyword', tags: [t.deleted, t.invalid] }
]

/** Project the table onto one palette; absent slots stay absent so nothing inherits a stale colour. */
function highlightStyleFor(palette: GithubPalette): HighlightStyle {
  return HighlightStyle.define(
    TOKEN_RULES.map(rule => ({
      tag: rule.tags,
      ...(rule.slot === undefined ? {} : { color: palette[rule.slot] }),
      ...(rule.fontStyle === undefined ? {} : { fontStyle: rule.fontStyle }),
      ...(rule.fontWeight === undefined ? {} : { fontWeight: rule.fontWeight }),
      ...(rule.textDecoration === undefined ? {} : { textDecoration: rule.textDecoration })
    }))
  )
}

// Both styles are palette-independent build products, so they are built once at
// module load rather than on every editor mount.
const DARK_STYLE = highlightStyleFor(DARK)
const LIGHT_STYLE = highlightStyleFor(LIGHT)

/**
 * Selection wash, tuned per theme: the dark wash is denser so it still reads as a
 * highlight on near-black, the light one is lighter to keep text contrast.
 */
const SELECTION_FILL = {
  dark: 'rgba(56,139,253,0.25)',
  light: 'rgba(84,174,255,0.28)'
} as const

/**
 * Editor chrome — caret, selection, active line, gutters — on a transparent
 * background so the pane surface shows through, paired with the matching
 * palette's highlight style.
 */
export function githubEditorTheme(dark: boolean): Extension {
  const p = dark ? DARK : LIGHT

  return [
    EditorView.theme(
      {
        '&': { backgroundColor: 'transparent', color: p.fg },
        '&.cm-focused .cm-selectionBackground, .cm-content ::selection, .cm-selectionBackground': {
          backgroundColor: dark ? SELECTION_FILL.dark : SELECTION_FILL.light
        },
        // Match the read view's gutter: dim, right-aligned line numbers.
        '.cm-content': { caretColor: p.fg },
        '.cm-cursor, .cm-dropCursor': { borderLeftColor: p.fg },
        '.cm-gutters': { backgroundColor: 'transparent', border: 'none' }
      },
      { dark }
    ),
    syntaxHighlighting(dark ? DARK_STYLE : LIGHT_STYLE)
  ]
}
