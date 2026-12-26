// Prompt Lab data layer.
//
// What lives here: the catalogue structure (which prompt belongs to which
// topic), the own-prompt / bookmark stores, and the pure filter used by the
// dialog. What does NOT live here: any display text.
//
// Every prompt title and body is a translatable string in the desktop i18n
// catalogue (`composer.promptLab.prompts`) and every topic label is one too
// (`composer.promptLab.topics`). That is the only reason all 190 locales can
// carry the library: en.ts is the source of truth, `scripts/i18n_converge.py`
// fills the other locales, and a locale that is not translated yet falls back
// to English through defineLocale() instead of showing a blank row.
//
// This module therefore never holds copy — `buildPromptRows` receives the
// translated map and joins it with the structure below.

import { readJson, readKey, writeJson } from '@/lib/storage'

export type PromptTopicId =
  | 'analyze'
  | 'ask'
  | 'assist'
  | 'followUp'
  | 'code'
  | 'create'
  | 'edit'
  | 'learn'
  | 'optimize'
  | 'personalize'
  | 'prepare'
  | 'troubleshoot'

/** Rail order — the topics read like a workflow, not alphabetically. */
export const PROMPT_TOPICS: readonly PromptTopicId[] = [
  'analyze',
  'ask',
  'assist',
  'followUp',
  'code',
  'create',
  'edit',
  'learn',
  'optimize',
  'personalize',
  'prepare',
  'troubleshoot'
]

/** How many topics the rail shows before "Show more". */
export const TOPIC_PREVIEW_COUNT = 8

export interface PromptEntry {
  id: string
  topic: PromptTopicId
}

export type PromptSource = 'builtin' | 'own'

/** Translated copy for one prompt, as served by the i18n catalogue. */
export interface PromptCopy {
  title: string
  body: string
}

export type PromptCopyMap = Record<string, PromptCopy>

/** The library: 62 prompts across the 12 topics. Copy comes from i18n by id. */
export const PROMPT_LIBRARY: readonly PromptEntry[] = [
  { id: 'compare-ai-vs-manual', topic: 'analyze' },
  { id: 'compare-options', topic: 'analyze' },
  { id: 'compare-history', topic: 'analyze' },
  { id: 'summarize-differences', topic: 'analyze' },
  { id: 'root-cause', topic: 'analyze' },
  { id: 'measure-claim', topic: 'analyze' },
  { id: 'clarify-scope', topic: 'ask' },
  { id: 'challenge-assumptions', topic: 'ask' },
  { id: 'whats-missing', topic: 'ask' },
  { id: 'decision-record', topic: 'ask' },
  { id: 'second-opinion', topic: 'ask' },
  { id: 'plan-my-day', topic: 'assist' },
  { id: 'summarize-thread', topic: 'assist' },
  { id: 'draft-reply', topic: 'assist' },
  { id: 'checklist', topic: 'assist' },
  { id: 'meeting-notes', topic: 'assist' },
  { id: 'resume-work', topic: 'followUp' },
  { id: 'find-open-todos', topic: 'followUp' },
  { id: 'recap-session', topic: 'followUp' },
  { id: 'catch-up-changes', topic: 'followUp' },
  { id: 'restore-context', topic: 'followUp' },
  { id: 'code-review', topic: 'code' },
  { id: 'implementation-plan', topic: 'code' },
  { id: 'explain-this', topic: 'code' },
  { id: 'write-tests', topic: 'code' },
  { id: 'find-bug', topic: 'code' },
  { id: 'tighten-diff', topic: 'code' },
  { id: 'scaffold-feature', topic: 'create' },
  { id: 'write-readme', topic: 'create' },
  { id: 'api-endpoint', topic: 'create' },
  { id: 'ui-component', topic: 'create' },
  { id: 'sample-data', topic: 'create' },
  { id: 'rename-across', topic: 'edit' },
  { id: 'extract-function', topic: 'edit' },
  { id: 'migrate-api', topic: 'edit' },
  { id: 'update-deps', topic: 'edit' },
  { id: 'format-pass', topic: 'edit' },
  { id: 'tour-codebase', topic: 'learn' },
  { id: 'teach-concept', topic: 'learn' },
  { id: 'trace-dataflow', topic: 'learn' },
  { id: 'quiz-me', topic: 'learn' },
  { id: 'reading-list', topic: 'learn' },
  { id: 'profile-hotpath', topic: 'optimize' },
  { id: 'reduce-tokens', topic: 'optimize' },
  { id: 'cache-plan', topic: 'optimize' },
  { id: 'query-tuning', topic: 'optimize' },
  { id: 'bundle-size', topic: 'optimize' },
  { id: 'set-tone', topic: 'personalize' },
  { id: 'set-format', topic: 'personalize' },
  { id: 'define-boundaries', topic: 'personalize' },
  { id: 'remember-context', topic: 'personalize' },
  { id: 'explain-my-style', topic: 'personalize' },
  { id: 'release-checklist', topic: 'prepare' },
  { id: 'migration-plan', topic: 'prepare' },
  { id: 'test-plan', topic: 'prepare' },
  { id: 'risk-register', topic: 'prepare' },
  { id: 'rollback-plan', topic: 'prepare' },
  { id: 'debug-repro', topic: 'troubleshoot' },
  { id: 'read-stacktrace', topic: 'troubleshoot' },
  { id: 'flaky-test', topic: 'troubleshoot' },
  { id: 'env-diff', topic: 'troubleshoot' },
  { id: 'recover-state', topic: 'troubleshoot' }
]

// ── Own prompts (user-authored, per machine) ─────────────────────────────

export const OWN_PROMPTS_KEY = 'openamer.desktop.promptLab.own'
export const SAVED_PROMPTS_KEY = 'openamer.desktop.promptLab.saved'
export const OWN_PROMPT_LABEL = 'own'

export interface OwnPrompt {
  body: string
  /** ISO timestamp — the row list keeps newest first. */
  createdAt: string
  id: string
  title: string
  topic: PromptTopicId
}

function isTopicId(value: unknown): value is PromptTopicId {
  return typeof value === 'string' && (PROMPT_TOPICS as readonly string[]).includes(value)
}

function sanitizeOwnPrompt(value: unknown): null | OwnPrompt {
  if (!value || typeof value !== 'object') {
    return null
  }

  const raw = value as Partial<OwnPrompt>
  const id = typeof raw.id === 'string' ? raw.id.trim() : ''
  const title = typeof raw.title === 'string' ? raw.title.trim() : ''
  const body = typeof raw.body === 'string' ? raw.body.trim() : ''

  if (!id || !title || !body) {
    return null
  }

  return {
    body,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date(0).toISOString(),
    id,
    title,
    topic: isTopicId(raw.topic) ? raw.topic : 'assist'
  }
}

/** Own prompts, newest first. Malformed rows are dropped, never thrown. */
export function loadOwnPrompts(): OwnPrompt[] {
  const parsed = readJson<unknown>(OWN_PROMPTS_KEY)

  if (!Array.isArray(parsed)) {
    return []
  }

  return parsed
    .map(sanitizeOwnPrompt)
    .filter((item): item is OwnPrompt => item !== null)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
}

export function saveOwnPrompts(prompts: readonly OwnPrompt[]) {
  writeJson(OWN_PROMPTS_KEY, prompts.length === 0 ? null : prompts)
}

/** Stable, collision-free id from the title (plus a suffix when needed). */
export function ownPromptId(title: string, taken: readonly string[] = []): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)

  const base = `own-${slug || 'prompt'}`
  let candidate = base
  let index = 2

  while (taken.includes(candidate)) {
    candidate = `${base}-${index}`
    index += 1
  }

  return candidate
}

export function makeOwnPrompt(
  input: { body: string; title: string; topic?: PromptTopicId },
  taken: readonly string[] = []
): null | OwnPrompt {
  const title = input.title.trim()
  const body = input.body.trim()

  if (!title || !body) {
    return null
  }

  return {
    body,
    createdAt: new Date().toISOString(),
    id: ownPromptId(title, taken),
    title,
    topic: input.topic ?? 'assist'
  }
}

// ── Bookmarks ────────────────────────────────────────────────────────────

export function loadSavedPromptIds(): string[] {
  const value = readKey(SAVED_PROMPTS_KEY)

  if (!value) {
    return []
  }

  try {
    const parsed = JSON.parse(value)

    return Array.isArray(parsed)
      ? [...new Set(parsed.filter((item): item is string => typeof item === 'string' && item.length > 0))]
      : []
  } catch {
    return []
  }
}

export function saveSavedPromptIds(ids: readonly string[]) {
  writeJson(SAVED_PROMPTS_KEY, ids.length === 0 ? null : ids)
}

export function toggleSavedPromptId(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id]
}

// ── Rows + filtering ─────────────────────────────────────────────────────

export interface PromptRow {
  body: string
  id: string
  source: PromptSource
  title: string
  topic: PromptTopicId
  /** Translated topic label — also part of the search haystack. */
  topicLabel: string
}

export type PromptSourceFilter = 'all' | 'builtin' | 'own'

/**
 * Joins the catalogue structure with translated copy and the user's own
 * prompts. Catalogue entries without copy are skipped (only possible if en.ts
 * is missing an id — the test suite pins that it is not).
 */
export function buildPromptRows(
  ownPrompts: readonly OwnPrompt[],
  copy: PromptCopyMap,
  topicLabels: Record<string, string>
): PromptRow[] {
  const label = (topic: PromptTopicId) => topicLabels[topic] ?? topic

  const builtin: PromptRow[] = []

  for (const entry of PROMPT_LIBRARY) {
    const text = copy[entry.id]

    if (!text || !text.title || !text.body) {
      continue
    }

    builtin.push({
      body: text.body,
      id: entry.id,
      source: 'builtin',
      title: text.title,
      topic: entry.topic,
      topicLabel: label(entry.topic)
    })
  }

  const own: PromptRow[] = ownPrompts.map(prompt => ({
    body: prompt.body,
    id: prompt.id,
    source: 'own',
    title: prompt.title,
    topic: prompt.topic,
    topicLabel: label(prompt.topic)
  }))

  return [...own, ...builtin]
}

export interface PromptFilter {
  query?: string
  /** When set, only these ids survive (the "Saved" view). */
  savedIds?: null | readonly string[]
  source?: PromptSourceFilter
  topic?: null | PromptTopicId
}

function queryTokens(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean)
}

/**
 * Every token must appear somewhere in the row (title, body or topic label).
 * AND rather than OR: "rollback plan" should not list everything about plans.
 */
export function filterPromptRows(rows: readonly PromptRow[], filter: PromptFilter): PromptRow[] {
  const tokens = queryTokens(filter.query ?? '')
  const source = filter.source ?? 'all'
  const savedIds = filter.savedIds ?? null

  return rows.filter(row => {
    if (source !== 'all' && row.source !== source) {
      return false
    }

    if (filter.topic && row.topic !== filter.topic) {
      return false
    }

    if (savedIds && !savedIds.includes(row.id)) {
      return false
    }

    if (tokens.length === 0) {
      return true
    }

    const haystack = `${row.title} ${row.body} ${row.topicLabel}`.toLowerCase()

    return tokens.every(token => haystack.includes(token))
  })
}

export interface PromptTopicCount {
  topic: PromptTopicId
  total: number
}

export function promptTopicCounts(rows: readonly PromptRow[]): PromptTopicCount[] {
  return PROMPT_TOPICS.map(topic => ({
    topic,
    total: rows.filter(row => row.topic === topic).length
  }))
}
