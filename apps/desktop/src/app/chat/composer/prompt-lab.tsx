// Prompt Lab — the browsable prompt library behind the composer's "+" menu.
//
// Shape mirrors what a mature assistant ships (Copilot's prompt gallery): a
// topic rail with counts, free-text search, a saved/bookmarked view, a source
// filter (built-in vs. your own), and a list where one click drops the prompt
// into the composer. The catalog itself lives in prompt-library.ts; this file
// is presentation + local state only.

import { useEffect, useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import { SearchField } from '@/components/ui/search-field'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Textarea } from '@/components/ui/textarea'
import { Tip } from '@/components/ui/tooltip'
import { useI18n } from '@/i18n'
import { Bookmark, Check, Plus, Search, Trash2 } from '@/lib/icons'
import { cn } from '@/lib/utils'

import {
  buildPromptRows,
  filterPromptRows,
  loadOwnPrompts,
  loadSavedPromptIds,
  makeOwnPrompt,
  type PromptRow,
  type PromptSourceFilter,
  promptTopicCounts,
  type PromptTopicId,
  saveOwnPrompts,
  saveSavedPromptIds,
  toggleSavedPromptId,
  TOPIC_PREVIEW_COUNT
} from './prompt-library'

const ROW_BASE =
  'group/row flex w-full items-start gap-2 rounded-md border border-transparent px-2.5 py-2 text-left transition-colors'

const ROW_IDLE = 'hover:border-(--ui-stroke-tertiary) hover:bg-(--ui-control-hover-background)'

const RAIL_ITEM = 'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[0.8125rem] transition-colors'

const RAIL_IDLE = 'text-(--ui-text-secondary) hover:bg-(--ui-control-hover-background) hover:text-foreground'

const RAIL_ACTIVE = 'border-(--ui-stroke-tertiary) bg-(--ui-control-hover-background) font-medium text-foreground'

export function PromptLabDialog({ onInsertText, onOpenChange, open }: PromptLabDialogProps) {
  const { t } = useI18n()
  const copy = t.composer.promptLab

  // Own prompts and bookmarks are read once per open so the dialog always
  // reflects what is on disk, and written straight back on every change.
  const [own, setOwn] = useState(loadOwnPrompts)
  const [savedIds, setSavedIds] = useState(loadSavedPromptIds)
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<'saved' | 'topic'>('topic')
  const [topic, setTopic] = useState<PromptTopicId>('analyze')
  const [source, setSource] = useState<PromptSourceFilter>('all')
  const [showAllTopics, setShowAllTopics] = useState(false)
  const [draft, setDraft] = useState<null | { body: string; title: string }>(null)

  useEffect(() => {
    if (open) {
      setOwn(loadOwnPrompts())
      setSavedIds(loadSavedPromptIds())
      setDraft(null)
    }
  }, [open])

  // Copy comes from the i18n catalogue, so every locale the catalogue carries
  // shows a translated library instead of an English one.
  const rows = useMemo(() => buildPromptRows(own, copy.prompts, copy.topics), [own, copy.prompts, copy.topics])
  const counts = useMemo(() => promptTopicCounts(rows), [rows])
  const presentTopics = useMemo(() => counts.filter(item => item.total > 0), [counts])
  const labelOf = (id: PromptTopicId) => copy.topics[id] ?? id

  // A non-empty query searches the whole library: staying inside one topic while
  // the user types a word from another topic reads as "search is broken".
  const searching = query.trim().length > 0

  const visible = useMemo(
    () =>
      filterPromptRows(rows, {
        query,
        savedIds: scope === 'saved' ? savedIds : null,
        source,
        topic: scope === 'saved' || searching ? null : topic
      }),
    [rows, query, savedIds, scope, searching, source, topic]
  )

  const railTopics = showAllTopics ? presentTopics : presentTopics.slice(0, TOPIC_PREVIEW_COUNT)
  const canExpandRail = presentTopics.length > TOPIC_PREVIEW_COUNT

  const insert = (row: PromptRow) => {
    onInsertText(row.body)
    onOpenChange(false)
  }

  const toggleSaved = (id: string) => {
    setSavedIds(current => {
      const next = toggleSavedPromptId(current, id)
      saveSavedPromptIds(next)

      return next
    })
  }

  const commitDraft = () => {
    if (!draft) {
      return
    }

    const prompt = makeOwnPrompt({ body: draft.body, title: draft.title, topic })

    if (!prompt) {
      return
    }

    const next = [prompt, ...own.filter(item => item.id !== prompt.id)]
    saveOwnPrompts(next)
    setOwn(next)
    setDraft(null)
  }

  const removeOwn = (id: string) => {
    const next = own.filter(item => item.id !== id)
    saveOwnPrompts(next)
    setOwn(next)

    if (savedIds.includes(id)) {
      const pruned = savedIds.filter(item => item !== id)
      saveSavedPromptIds(pruned)
      setSavedIds(pruned)
    }
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden p-0" fitContent>
        <div className="grid h-[min(72vh,34rem)] w-[min(92vw,48rem)] grid-cols-[14rem_minmax(0,1fr)]">
          <aside className="flex min-h-0 flex-col gap-2 border-r border-(--ui-stroke-tertiary) px-2.5 py-3">
            <DialogHeader className="gap-0.5 px-1">
              <DialogTitle className="text-sm font-semibold">{copy.title}</DialogTitle>
              <DialogDescription className="text-[length:var(--conversation-caption-font-size)] text-(--ui-text-tertiary)">
                {copy.description}
              </DialogDescription>
            </DialogHeader>

            <SearchField
              aria-label={copy.searchPlaceholder}
              containerClassName="px-1"
              onChange={setQuery}
              placeholder={copy.searchPlaceholder}
              value={query}
            />

            <button
              className={cn(RAIL_ITEM, scope === 'saved' ? RAIL_ACTIVE : RAIL_IDLE)}
              onClick={() => setScope('saved')}
              type="button"
            >
              <Bookmark className="size-3.5 shrink-0" />
              <span className="min-w-0 flex-1 truncate">{copy.saved}</span>
              <span className="text-[0.6875rem] text-(--ui-text-tertiary)">{savedIds.length}</span>
            </button>

            <div className="px-2 pb-0.5 pt-1 text-[0.625rem] font-semibold uppercase tracking-wider text-(--ui-text-tertiary)">
              {copy.topicsTitle}
            </div>

            <nav className="min-h-0 flex-1 overflow-y-auto">
              <ul className="grid gap-0.5">
                {railTopics.map(item => (
                  <li key={item.topic}>
                    <button
                      className={cn(RAIL_ITEM, scope === 'topic' && topic === item.topic ? RAIL_ACTIVE : RAIL_IDLE)}
                      onClick={() => {
                        setScope('topic')
                        setTopic(item.topic)
                      }}
                      type="button"
                    >
                      <span className="min-w-0 flex-1 truncate">{labelOf(item.topic)}</span>
                      <span className="text-[0.6875rem] text-(--ui-text-tertiary)">{item.total}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {canExpandRail && (
                <button
                  className="mt-1 w-full px-2 py-1 text-left text-[0.75rem] text-(--ui-text-tertiary) transition-colors hover:text-foreground"
                  onClick={() => setShowAllTopics(current => !current)}
                  type="button"
                >
                  {showAllTopics ? copy.showLess : copy.showMore}
                </button>
              )}
            </nav>
          </aside>

          <section className="flex min-h-0 min-w-0 flex-col">
            <header className="flex items-center gap-2 border-b border-(--ui-stroke-tertiary) py-2 pl-3 pr-10">
              <SegmentedControl
                onChange={setSource}
                options={[
                  { id: 'all', label: copy.filterAll },
                  { id: 'builtin', label: copy.filterCore },
                  { id: 'own', label: copy.filterOwn }
                ]}
                value={source}
              />
              <span className="text-[0.6875rem] text-(--ui-text-tertiary)">{visible.length}</span>
              <div className="ml-auto">
                <Button onClick={() => setDraft({ body: '', title: '' })} size="xs" type="button" variant="ghost">
                  <Plus className="size-3.5" />
                  {copy.newPrompt}
                </Button>
              </div>
            </header>

            {draft && (
              <div className="grid gap-1.5 border-b border-(--ui-stroke-tertiary) bg-(--ui-bg-tertiary)/40 px-3 py-2">
                <Input
                  autoFocus
                  onChange={event => setDraft(current => ({ body: current?.body ?? '', title: event.target.value }))}
                  placeholder={copy.newPromptTitle}
                  size="sm"
                  value={draft.title}
                />
                <Textarea
                  className="min-h-16 resize-y"
                  onChange={event => setDraft(current => ({ body: event.target.value, title: current?.title ?? '' }))}
                  placeholder={copy.newPromptBody}
                  value={draft.body}
                />
                <div className="flex items-center gap-1.5">
                  <Button
                    disabled={!draft.title.trim() || !draft.body.trim()}
                    onClick={commitDraft}
                    size="xs"
                    type="button"
                  >
                    <Check className="size-3.5" />
                    {copy.savePrompt}
                  </Button>
                  <Button onClick={() => setDraft(null)} size="xs" type="button" variant="ghost">
                    {copy.cancelPrompt}
                  </Button>
                  <span className="ml-auto text-[0.6875rem] text-(--ui-text-tertiary)">{labelOf(topic)}</span>
                </div>
              </div>
            )}

            <div className="min-h-0 flex-1 overflow-y-auto px-1.5 py-1.5">
              {visible.length === 0 ? (
                <div className="grid place-items-center gap-1 px-4 py-10 text-center">
                  <Search className="size-4 text-(--ui-text-tertiary)" />
                  <p className="text-sm font-medium">{scope === 'saved' ? copy.savedEmpty : copy.empty}</p>
                  <p className="text-[length:var(--conversation-caption-font-size)] text-(--ui-text-tertiary)">
                    {copy.emptyHint}
                  </p>
                </div>
              ) : (
                <ul className="grid gap-0.5">
                  {visible.map(row => (
                    <li key={row.id}>
                      <div className={cn(ROW_BASE, ROW_IDLE)}>
                        <button
                          className="grid min-w-0 flex-1 cursor-pointer gap-0.5 text-left"
                          onClick={() => insert(row)}
                          type="button"
                        >
                          <span className="text-[0.8125rem] font-medium text-foreground">{row.title}</span>
                          <span className="text-[0.875rem] text-(--ui-text-secondary)">{row.body}</span>
                          <span className="text-[0.6875rem] text-(--ui-text-tertiary)">
                            {row.source === 'own' ? copy.createdByYou : copy.suggestedByCore}
                          </span>
                        </button>
                        <Tip label={savedIds.includes(row.id) ? copy.unsavePrompt : copy.bookmark}>
                          <button
                            aria-label={savedIds.includes(row.id) ? copy.unsavePrompt : copy.bookmark}
                            aria-pressed={savedIds.includes(row.id)}
                            className={cn(
                              'mt-0.5 grid size-6 shrink-0 place-items-center rounded transition-colors hover:bg-(--chrome-action-hover)',
                              savedIds.includes(row.id) ? 'text-primary' : 'text-(--ui-text-tertiary)'
                            )}
                            onClick={() => toggleSaved(row.id)}
                            type="button"
                          >
                            <Bookmark className={cn('size-3.5', savedIds.includes(row.id) && 'fill-current')} />
                          </button>
                        </Tip>
                        {row.source === 'own' && (
                          <Tip label={copy.removePrompt}>
                            <button
                              aria-label={copy.removePrompt}
                              className="mt-0.5 grid size-6 shrink-0 place-items-center rounded text-(--ui-text-tertiary) transition-colors hover:bg-(--chrome-action-hover) hover:text-destructive"
                              onClick={() => removeOwn(row.id)}
                              type="button"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </Tip>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <footer className="flex items-center gap-1.5 border-t border-(--ui-stroke-tertiary) px-3 py-1.5 text-[0.6875rem] text-(--ui-text-tertiary)">
              <Kbd size="sm">Enter</Kbd>
              <span>{copy.insertHint}</span>
            </footer>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}

interface PromptLabDialogProps {
  onInsertText: (text: string) => void
  onOpenChange: (open: boolean) => void
  open: boolean
}
