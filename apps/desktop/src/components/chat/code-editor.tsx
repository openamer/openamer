import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { bracketMatching, indentOnInput, LanguageDescription } from '@codemirror/language'
import { languages } from '@codemirror/language-data'
import { Compartment, EditorState } from '@codemirror/state'
import { Decoration, drawSelection, EditorView, keymap, lineNumbers } from '@codemirror/view'
import { type RefObject, useEffect, useRef } from 'react'

import { tryFormatJson } from '@/lib/json-format'
import { cn } from '@/lib/utils'
import { useTheme } from '@/themes/context'

import { githubEditorTheme } from './code-editor-theme'

type FormatOutcome = { ok: true } | { ok: false; error: string }

/**
 * Pretty-print the buffer in place and report how it went, so a toolbar button
 * and the keyboard shortcut can share one code path — and one error sink.
 */
function rewriteJson(view: EditorView, report?: (error: string) => void): FormatOutcome {
  const before = view.state.doc.toString()
  const formatted = tryFormatJson(before)

  if (!formatted.ok) {
    report?.(formatted.error)

    return formatted
  }

  if (formatted.text !== before) {
    view.dispatch({ changes: { from: 0, insert: formatted.text, to: view.state.doc.length } })
  }

  return { ok: true }
}

/** Imperative surface for callers that drive the editor from outside (e.g. a
 *  config list focusing its block in the document). */
export interface CodeEditorApi {
  formatJson: () => FormatOutcome
  setCursor: (pos: number) => void
}

interface CodeEditorProps {
  apiRef?: RefObject<CodeEditorApi | null>
  className?: string
  /** Read-only: blocks edits (e.g. while a save is in flight) without unmounting. */
  disabled?: boolean
  /** Enables Mod-Shift-F and `apiRef.formatJson()`. In-memory JSON docs only. */
  formatJson?: boolean
  /**
   * Standalone chrome: a rounded border on an outer shell. The CodeMirror surface
   * inside is identical to pane previews (no extra inset). Off by default.
   */
  framed?: boolean
  filePath: string
  /** Character range to wash with a subtle background (the "you are here" block). */
  highlight?: null | { from: number; to: number }
  // Read once at mount. To load a different file, or to discard edits, remount
  // the component (give it a new React `key`) rather than pushing a new value in.
  initialValue: string
  onCancel?: () => void
  onChange: (value: string) => void
  /** Toolbar button or Mod-Shift-F. */
  onFormatJsonError?: (error: string) => void
  /** Fires with the primary cursor offset whenever the selection moves. */
  onCursorChange?: (pos: number) => void
  onSave?: () => void
}

/** The four switchable slices of the editor configuration. */
interface EditorCompartments {
  editable: Compartment
  highlight: Compartment
  language: Compartment
  theme: Compartment
}

/**
 * The newest render's handlers. These live in a ref rather than in the mount
 * effect's dependency list: the view is built once, yet every key binding and
 * listener must still call the callback of the current render.
 */
interface EditorCallbacks {
  cancel?: () => void
  change: (value: string) => void
  cursorChange?: (pos: number) => void
  formatError?: (error: string) => void
  jsonEnabled: boolean
  save?: () => void
}

// Type and geometry are lifted from the read-only SourceView this replaces, so
// toggling preview⇄edit never nudges the text. CodeMirror's own base sheet styles
// a few of these with two-class selectors (`.cm-lineNumbers .cm-gutterElement`),
// which out-specify a bare class rule — hence the gutter rule below repeats that
// specificity to win. SourceView reference: mono at 0.7rem/400 on 1.25rem rows,
// a 2.25rem gutter with a 0.5rem right pad, and a 0.625rem code inset.
const FONT_STACK = 'var(--font-mono)'
const ROW_HEIGHT = '1.25rem'
const CODE_SIZE = '0.7rem'
const GUTTER_INK = 'color-mix(in oklab, var(--muted-foreground) 55%, transparent)'

const MONO_TEXT = {
  fontFamily: FONT_STACK,
  fontSize: CODE_SIZE,
  fontWeight: '400',
  lineHeight: ROW_HEIGHT
}

const PANE_THEME = EditorView.theme({
  '&': {
    WebkitFontSmoothing: 'antialiased',
    backgroundColor: 'transparent',
    height: '100%'
  },
  // CM's base theme ships `.cm-content { padding: 4px 0 }` (~5px top and bottom).
  // Zero it explicitly so pane and framed interiors both start flush, exactly
  // like the SourceView they stand in for.
  '.cm-content': {
    ...MONO_TEXT,
    padding: '0',
    paddingBottom: '0',
    paddingTop: '0'
  },
  '.cm-gutters': {
    backgroundColor: 'transparent',
    border: 'none',
    color: GUTTER_INK,
    fontFamily: FONT_STACK,
    fontSize: CODE_SIZE
  },
  // Two-class selector, to beat CM's base `.cm-lineNumbers .cm-gutterElement`.
  '.cm-lineNumbers .cm-gutterElement': {
    boxSizing: 'border-box',
    fontVariantNumeric: 'tabular-nums',
    fontWeight: '400',
    lineHeight: ROW_HEIGHT,
    minWidth: '2.25rem',
    padding: '0 0.5rem 0 0',
    textAlign: 'right'
  },
  '.cm-line': {
    ...MONO_TEXT,
    padding: '0 0.625rem'
  },
  '.cm-scroller': {
    fontFamily: FONT_STACK,
    fontSize: CODE_SIZE,
    lineHeight: ROW_HEIGHT,
    overflow: 'auto'
  },
  '.cm-openamer-active-block': {
    backgroundColor: 'color-mix(in srgb, var(--dt-foreground) 5%, transparent)'
  }
})

// Framed mode is prose editing (SOUL.md, skills, memories): no line-number
// gutter — it shoved the text right and made the left inset dwarf the top — and
// the line's own horizontal padding goes to zero so the host's uniform `p-2` is
// the ONLY inset: even breathing room on all four sides. Long lines wrap instead
// of scrolling.
const FRAMED_THEME = EditorView.theme({
  '.cm-line': { padding: '0' }
})

/**
 * Focus treatment for the active range: its own lines get a subtle wash and
 * everything outside is dimmed, so the document recedes and the block you are in
 * reads as "you are here".
 */
function activeRangeWash(range: { from: number; to: number }) {
  return EditorView.decorations.compute([], state => {
    const clamp = (pos: number) => Math.max(0, Math.min(pos, state.doc.length))
    const lit = Decoration.line({ class: 'cm-openamer-active-block' })
    // An inline style rather than a theme rule: theme rules are scoped per
    // extension and the dim must never lose that fight.
    const dim = Decoration.line({ attributes: { style: 'opacity:0.5;transition:opacity 120ms ease-out' } })
    const firstLine = state.doc.lineAt(clamp(range.from)).number
    const lastLine = state.doc.lineAt(clamp(range.to)).number

    const marks = Array.from({ length: state.doc.lines }, (_, index) => {
      const lineNumber = index + 1

      return (lineNumber >= firstLine && lineNumber <= lastLine ? lit : dim).range(state.doc.line(lineNumber).from)
    })

    return Decoration.set(marks)
  })
}

/**
 * The file's own name: strip trailing separators, keep the last slash-separated
 * segment, then the last backslash-separated one — so a Windows path still yields
 * a language lookup key.
 */
function fileName(filePath: string): string {
  const trimmed = filePath.replace(/[\\/]+$/, '')
  const afterLastSlash = trimmed.slice(trimmed.lastIndexOf('/') + 1)

  return afterLastSlash.split('\\').pop() ?? trimmed
}

/**
 * Mod-S and Mod-Enter commit, Mod-Shift-F reformats (JSON documents only) and
 * Escape backs out. Each handler reports whether it consumed the key; a handler
 * that returns true always consumes, even when the caller supplied no callback,
 * so the browser default for that chord never fires.
 */
function documentKeymap(
  callbacks: RefObject<EditorCallbacks>,
  viewRef: RefObject<EditorView | null>,
  jsonEnabled: boolean
) {
  const commit = () => {
    callbacks.current.save?.()

    return true
  }

  const reformat = () => {
    const view = viewRef.current

    if (!callbacks.current.jsonEnabled || !view) {
      return false
    }

    rewriteJson(view, error => callbacks.current.formatError?.(error))

    return true
  }

  return keymap.of([
    ...defaultKeymap,
    ...historyKeymap,
    indentWithTab,
    { key: 'Mod-s', preventDefault: true, run: commit },
    { key: 'Mod-Enter', preventDefault: true, run: commit },
    ...(jsonEnabled ? [{ key: 'Mod-Shift-f', preventDefault: true, run: reformat }] : []),
    {
      key: 'Escape',
      run: () => {
        const cancel = callbacks.current.cancel

        if (!cancel) {
          return false
        }

        cancel()

        return true
      }
    }
  ])
}

/** Bridges CodeMirror's mutation stream to the parent's change/cursor callbacks. */
function changeBridge(callbacks: RefObject<EditorCallbacks>) {
  return EditorView.updateListener.of(update => {
    if (update.docChanged) {
      callbacks.current.change(update.state.doc.toString())
    }

    if (update.selectionSet || update.docChanged) {
      callbacks.current.cursorChange?.(update.state.selection.main.head)
    }
  })
}

// A deliberately small CodeMirror 6 surface for *spot edits* — not an IDE: line
// numbers, history, selection, bracket matching, syntax highlighting. No fold
// gutter, no autocomplete, no active-line chrome, so it reads like the preview it
// replaces. It owns its own buffer; the parent tracks dirtiness through
// `onChange` and resets by remounting. Cmd/Ctrl+S and Cmd/Ctrl+Enter save, Esc
// cancels, and the app's light/dark mode is followed live without losing the
// cursor.
export function CodeEditor({
  apiRef,
  className,
  disabled = false,
  formatJson = false,
  framed = false,
  filePath,
  highlight,
  initialValue,
  onCancel,
  onChange,
  onCursorChange,
  onFormatJsonError,
  onSave
}: CodeEditorProps) {
  const { resolvedMode } = useTheme()
  const mountRef = useRef<HTMLDivElement | null>(null)
  const viewRef = useRef<EditorView | null>(null)

  const compartmentsRef = useRef<EditorCompartments>({
    editable: new Compartment(),
    highlight: new Compartment(),
    language: new Compartment(),
    theme: new Compartment()
  })

  const callbacksRef = useRef<EditorCallbacks>({ change: onChange, jsonEnabled: formatJson })
  callbacksRef.current = {
    cancel: onCancel,
    change: onChange,
    cursorChange: onCursorChange,
    formatError: onFormatJsonError,
    jsonEnabled: formatJson,
    save: onSave
  }

  // eslint-disable-next-line no-restricted-syntax -- legitimate non-atom ref write (see eslint rule comment)
  useEffect(() => {
    const mount = mountRef.current

    if (!mount) {
      return
    }

    const compartments = compartmentsRef.current

    const state = EditorState.create({
      doc: initialValue,
      extensions: [
        // Gutter only outside framed mode — framed prose reads better flush.
        ...(framed ? [] : [lineNumbers()]),
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        documentKeymap(callbacksRef, viewRef, formatJson),
        compartments.language.of([]),
        compartments.theme.of(githubEditorTheme(resolvedMode === 'dark')),
        compartments.highlight.of([]),
        compartments.editable.of(EditorState.readOnly.of(disabled)),
        changeBridge(callbacksRef),
        PANE_THEME,
        // Standalone edits (SOUL.md, skills, memories) are prose, not code: wrap
        // long lines instead of scrolling sideways, and drop the gutter inset.
        // Pane previews stay flush and scrolling, mirroring their SourceView.
        ...(framed ? [EditorView.lineWrapping, FRAMED_THEME] : [])
      ]
    })

    const view = new EditorView({ parent: mount, state })
    viewRef.current = view

    if (apiRef) {
      apiRef.current = {
        formatJson: () => {
          const live = viewRef.current

          if (!live || !callbacksRef.current.jsonEnabled) {
            return { ok: false, error: 'JSON formatting is not enabled for this editor' }
          }

          return rewriteJson(live)
        },
        setCursor: pos => {
          const clamped = Math.max(0, Math.min(pos, view.state.doc.length))
          view.dispatch({ scrollIntoView: true, selection: { anchor: clamped } })
          view.focus()
        }
      }
    }

    // Focus on mount so entering edit mode (button or double-click) lands the
    // caret in the buffer, ready to type, with no extra click.
    view.focus()

    return () => {
      view.destroy()
      viewRef.current = null

      if (apiRef) {
        apiRef.current = null
      }
    }
    // Built once per mount; the parent remounts (via `key`) to load a different
    // file or to discard edits. Theme, language, highlight and read-only are
    // pushed in reactively by the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Load and apply syntax highlighting for this file's language, lazily and per
  // language so the editor never pays for grammars it will not use.
  useEffect(() => {
    let cancelled = false
    const description = LanguageDescription.matchFilename(languages, fileName(filePath))

    if (!description) {
      viewRef.current?.dispatch({ effects: compartmentsRef.current.language.reconfigure([]) })

      return
    }

    void description.load().then(support => {
      if (!cancelled && viewRef.current) {
        viewRef.current.dispatch({ effects: compartmentsRef.current.language.reconfigure(support) })
      }
    })

    return () => {
      cancelled = true
    }
  }, [filePath])

  useEffect(() => {
    viewRef.current?.dispatch({
      effects: compartmentsRef.current.theme.reconfigure(githubEditorTheme(resolvedMode === 'dark'))
    })
  }, [resolvedMode])

  // Destructured so the wash is re-applied when the range moves, not on every
  // render that merely passes a fresh object with the same numbers.
  const highlightFrom = highlight?.from
  const highlightTo = highlight?.to

  useEffect(() => {
    viewRef.current?.dispatch({
      effects: compartmentsRef.current.highlight.reconfigure(
        highlightFrom !== undefined && highlightTo !== undefined
          ? activeRangeWash({ from: highlightFrom, to: highlightTo })
          : []
      )
    })
  }, [highlightFrom, highlightTo])

  useEffect(() => {
    viewRef.current?.dispatch({
      effects: compartmentsRef.current.editable.reconfigure(EditorState.readOnly.of(disabled))
    })
  }, [disabled])

  if (!framed) {
    return <div className={cn('h-full min-h-0 overflow-hidden', className)} ref={mountRef} />
  }

  // Border on the shell only — the inner body matches preview-file / DetailPane:
  // <div className="min-h-0 flex-1 overflow-hidden"><CodeEditor /></div>
  return (
    <div
      className={cn(
        'flex h-full min-h-0 flex-col overflow-hidden rounded-md border border-(--ui-stroke-tertiary)',
        className
      )}
    >
      {/* Padding lives on the CM *mount node* itself — outside CodeMirror's DOM
          entirely, so its `.cm-content { padding: 0 }` cannot fight it. That is
          why every earlier attempt (Tailwind on .cm-content, scroller padding)
          lost: those all targeted CM-owned nodes. This div is not one. */}
      <div className="min-h-0 flex-1 overflow-hidden p-2" ref={mountRef} />
    </div>
  )
}
