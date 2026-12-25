import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '@/i18n'
import { de as deCatalog } from '@/i18n/de'

import { PromptLabDialog } from './prompt-lab'
import { loadOwnPrompts, loadSavedPromptIds, PROMPT_LIBRARY, PROMPT_TOPICS } from './prompt-library'

function renderLab(overrides: Partial<React.ComponentProps<typeof PromptLabDialog>> = {}) {
  const onInsertText = vi.fn()
  const onOpenChange = vi.fn()

  render(
    <I18nProvider configClient={null} initialLocale="de">
      <PromptLabDialog onInsertText={onInsertText} onOpenChange={onOpenChange} open {...overrides} />
    </I18nProvider>
  )

  return { onInsertText, onOpenChange }
}

const copyDe = deCatalog.composer.promptLab.prompts
const copyTopics = deCatalog.composer.promptLab.topics
const firstAnalyze = PROMPT_LIBRARY.find(entry => entry.topic === 'analyze')!
const textOf = (id: string) => copyDe[id]

beforeEach(() => {
  window.localStorage.clear()
})

afterEach(() => {
  cleanup()
})

describe('PromptLabDialog', () => {
  it('renders the German topic rail with the first topic active', () => {
    renderLab()

    expect(screen.getByText('Prompt-Lab')).toBeTruthy()
    expect(screen.getByText('Themen')).toBeTruthy()

    const rail = screen.getByRole('navigation')

    // Rail previews the first eight topics; "Analysieren" is active by default.
    expect(within(rail).getByText('Analysieren')).toBeTruthy()
    expect(within(rail).getByText('Erstellen')).toBeTruthy()
    expect(within(rail).queryByText(copyTopics.troubleshoot)).toBeNull()
  })

  it('lists only the active topic and inserts a prompt on click', () => {
    const { onInsertText, onOpenChange } = renderLab()

    const title = screen.getByText(textOf(firstAnalyze.id).title)
    const otherTopic = PROMPT_LIBRARY.find(entry => entry.topic === 'code')!

    expect(screen.queryByText(textOf(otherTopic.id).title)).toBeNull()

    fireEvent.click(title.closest('button')!)

    expect(onInsertText).toHaveBeenCalledWith(textOf(firstAnalyze.id).body)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('switches topic from the rail', () => {
    renderLab()

    fireEvent.click(screen.getByText(copyTopics.code))

    const codeEntry = PROMPT_LIBRARY.find(entry => entry.topic === 'code')!

    expect(screen.getByText(textOf(codeEntry.id).title)).toBeTruthy()
  })

  it('searches across topics and honours every token', () => {
    renderLab()

    fireEvent.change(screen.getByPlaceholderText('Prompts finden'), { target: { value: 'rollback' } })

    expect(screen.getByText('Rollback-Plan')).toBeTruthy()
    expect(screen.queryByText(textOf(firstAnalyze.id).title)).toBeNull()

    fireEvent.change(screen.getByPlaceholderText('Prompts finden'), { target: { value: 'rollback zzzz' } })

    expect(screen.getByText('Kein Prompt passt')).toBeTruthy()
  })

  it('bookmarks a prompt and shows it under saved prompts', () => {
    renderLab()

    fireEvent.click(screen.getAllByLabelText('Prompt merken')[0])

    expect(loadSavedPromptIds()).toHaveLength(1)

    fireEvent.click(screen.getByText('Gespeicherte Prompts'))

    expect(screen.getByText(textOf(firstAnalyze.id).title)).toBeTruthy()
    expect(screen.queryByText(textOf(PROMPT_LIBRARY.find(e => e.topic === 'code')!.id).title)).toBeNull()
  })

  it('reveals the remaining topics on demand', () => {
    renderLab()

    const rail = screen.getByRole('navigation')

    expect(within(rail).queryByText(copyTopics.troubleshoot)).toBeNull()

    fireEvent.click(screen.getByText('Mehr anzeigen'))

    expect(within(rail).getByText(copyTopics.troubleshoot)).toBeTruthy()
    expect(PROMPT_TOPICS.length).toBeGreaterThan(8)
  })

  it('creates an own prompt that persists and shows the own source line', () => {
    renderLab()

    fireEvent.click(screen.getByText('Neuer Prompt'))
    fireEvent.change(screen.getByPlaceholderText('Titel'), { target: { value: 'Mein Check' } })
    fireEvent.change(screen.getByPlaceholderText('Prompt-Text mit [Platzhaltern]'), {
      target: { value: 'Prüfe [Datei] auf Regressionen' }
    })
    fireEvent.click(screen.getByText('Prompt speichern'))

    expect(loadOwnPrompts()).toHaveLength(1)
    expect(screen.getByText('Mein Check')).toBeTruthy()
    expect(screen.getByText('Erstellt von dir')).toBeTruthy()

    fireEvent.click(screen.getByLabelText('Prompt löschen'))

    expect(loadOwnPrompts()).toEqual([])
    expect(screen.queryByText('Mein Check')).toBeNull()
  })
})
