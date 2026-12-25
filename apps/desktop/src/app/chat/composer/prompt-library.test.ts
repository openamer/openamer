import { beforeEach, describe, expect, it } from 'vitest'

import { TRANSLATIONS } from '@/i18n'
import { en } from '@/i18n/en'

import {
  buildPromptRows,
  filterPromptRows,
  loadOwnPrompts,
  loadSavedPromptIds,
  makeOwnPrompt,
  OWN_PROMPTS_KEY,
  ownPromptId,
  PROMPT_LIBRARY,
  PROMPT_TOPICS,
  promptTopicCounts,
  saveOwnPrompts,
  saveSavedPromptIds,
  toggleSavedPromptId
} from './prompt-library'

const copyEn = en.composer.promptLab.prompts
const labelsEn = en.composer.promptLab.topics

function rows() {
  return buildPromptRows([], copyEn, labelsEn)
}

beforeEach(() => {
  window.localStorage.clear()
})

describe('prompt catalogue', () => {
  it('ships 62 prompts spread over all 12 topics', () => {
    expect(PROMPT_LIBRARY).toHaveLength(62)
    expect(PROMPT_TOPICS).toHaveLength(12)

    for (const topic of PROMPT_TOPICS) {
      expect(PROMPT_LIBRARY.filter(entry => entry.topic === topic).length).toBeGreaterThanOrEqual(4)
    }
  })

  it('has unique ids', () => {
    const ids = PROMPT_LIBRARY.map(entry => entry.id)

    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has English copy for every id', () => {
    for (const entry of PROMPT_LIBRARY) {
      const text = copyEn[entry.id]

      expect(text, entry.id).toBeTruthy()
      expect(text.title.length, entry.id).toBeGreaterThan(0)
      expect(text.body.length, entry.id).toBeGreaterThan(0)
    }
  })

  it('keeps every topic label in the catalogue type', () => {
    for (const topic of PROMPT_TOPICS) {
      expect(typeof labelsEn[topic], topic).toBe('string')
      expect(labelsEn[topic].length, topic).toBeGreaterThan(0)
    }
  })

  it('falls back to English for locales the converge loop has not reached yet', () => {
    // defineLocale() fills every missing key from en, so a locale renders a
    // complete library even at 0% translated — this pins that guarantee.
    for (const locale of ['aa', 'zu', 'torbeski'] as const) {
      const copy = TRANSLATIONS[locale].composer.promptLab.prompts

      expect(copy['compare-ai-vs-manual'].title.length).toBeGreaterThan(0)
      expect(copy['compare-ai-vs-manual'].body.length).toBeGreaterThan(0)
    }
  })
})

describe('buildPromptRows', () => {
  it('joins structure with copy and keeps topic labels', () => {
    const built = rows()

    expect(built).toHaveLength(62)
    expect(built[0].topicLabel).toBe('Analyze')
    expect(built.every(row => row.source === 'builtin')).toBe(true)
  })

  it('puts own prompts first and marks their source', () => {
    const own = makeOwnPrompt({ body: 'Do the thing', title: 'Mine' })

    expect(own).not.toBeNull()

    const built = buildPromptRows([own!], copyEn, labelsEn)

    expect(built).toHaveLength(63)
    expect(built[0].id).toBe(own!.id)
    expect(built[0].source).toBe('own')
  })

  it('skips catalogue entries with no copy instead of rendering blank rows', () => {
    const built = buildPromptRows([], {}, labelsEn)

    expect(built).toHaveLength(0)
  })
})

describe('filterPromptRows', () => {
  it('returns the whole library without a filter', () => {
    expect(filterPromptRows(rows(), {})).toHaveLength(62)
  })

  it('filters by topic', () => {
    const analyze = filterPromptRows(rows(), { topic: 'analyze' })

    expect(analyze.length).toBeGreaterThanOrEqual(4)
    expect(analyze.every(row => row.topic === 'analyze')).toBe(true)
  })

  it('filters by source', () => {
    const own = makeOwnPrompt({ body: 'x', title: 'Only mine' })!
    const built = buildPromptRows([own], copyEn, labelsEn)

    expect(filterPromptRows(built, { source: 'own' })).toHaveLength(1)
    expect(filterPromptRows(built, { source: 'builtin' })).toHaveLength(62)
  })

  it('restricts to bookmarked ids', () => {
    const built = rows()
    const saved = [built[3].id, built[7].id]

    expect(filterPromptRows(built, { savedIds: saved }).map(row => row.id)).toEqual(saved)
  })

  it('requires every query token (AND, not OR)', () => {
    const built = rows()
    const both = filterPromptRows(built, { query: 'rollback plan' })

    expect(both.length).toBeGreaterThan(0)
    expect(both.every(row => `${row.title} ${row.body} ${row.topicLabel}`.toLowerCase().includes('rollback'))).toBe(
      true
    )

    expect(filterPromptRows(built, { query: 'rollback zzzzznotfound' })).toHaveLength(0)
  })

  it('is case-insensitive and searches topic labels', () => {
    const built = rows()
    const hits = filterPromptRows(built, { query: 'TROUBLESHOOT' })

    expect(hits.length).toBeGreaterThan(0)
    expect(hits.every(row => row.topic === 'troubleshoot')).toBe(true)
  })

  it('combines topic, source and query', () => {
    const built = rows()
    const own = makeOwnPrompt({ body: 'refactor the parser', title: 'Parser refactor' })!
    const withOwn = buildPromptRows([own], copyEn, labelsEn)
    const hits = filterPromptRows(withOwn, { query: 'refactor', source: 'own', topic: 'assist' })

    expect(hits.map(row => row.id)).toEqual([own.id])
    expect(filterPromptRows(built, { query: 'refactor', source: 'own' })).toHaveLength(0)
  })
})

describe('promptTopicCounts', () => {
  it('counts every row per topic in rail order', () => {
    const counts = promptTopicCounts(rows())

    expect(counts.map(item => item.topic)).toEqual([...PROMPT_TOPICS])
    expect(counts.reduce((sum, item) => sum + item.total, 0)).toBe(62)
  })
})

describe('own prompt store', () => {
  it('round-trips and keeps newest first', () => {
    const older = { ...makeOwnPrompt({ body: 'a', title: 'Older' })!, createdAt: '2026-01-01T00:00:00.000Z' }
    const newer = { ...makeOwnPrompt({ body: 'b', title: 'Newer' })!, createdAt: '2026-02-01T00:00:00.000Z' }

    saveOwnPrompts([older, newer])

    expect(loadOwnPrompts().map(prompt => prompt.title)).toEqual(['Newer', 'Older'])
  })

  it('drops malformed entries instead of throwing', () => {
    window.localStorage.setItem(
      OWN_PROMPTS_KEY,
      JSON.stringify([{ id: 'ok', title: 'T', body: 'B' }, { id: 'broken' }, 'nonsense', null])
    )

    const loaded = loadOwnPrompts()

    expect(loaded).toHaveLength(1)
    expect(loaded[0].id).toBe('ok')
    expect(loaded[0].topic).toBe('assist')
  })

  it('survives broken JSON', () => {
    window.localStorage.setItem(OWN_PROMPTS_KEY, '{not json')

    expect(loadOwnPrompts()).toEqual([])
  })

  it('refuses empty title or body', () => {
    expect(makeOwnPrompt({ body: '  ', title: 'x' })).toBeNull()
    expect(makeOwnPrompt({ body: 'x', title: '  ' })).toBeNull()
  })

  it('slugifies ids and avoids collisions', () => {
    expect(ownPromptId('Refactor the Parser!')).toBe('own-refactor-the-parser')
    expect(ownPromptId('Refactor the Parser!', ['own-refactor-the-parser'])).toBe('own-refactor-the-parser-2')
  })
})

describe('bookmarks', () => {
  it('toggles and persists', () => {
    const once = toggleSavedPromptId([], 'code-review')

    saveSavedPromptIds(once)

    expect(loadSavedPromptIds()).toEqual(['code-review'])
    expect(toggleSavedPromptId(once, 'code-review')).toEqual([])
  })

  it('dedupes and ignores junk', () => {
    saveSavedPromptIds(['a', 'a', 'b'])

    expect(loadSavedPromptIds()).toEqual(['a', 'b'])
  })
})
