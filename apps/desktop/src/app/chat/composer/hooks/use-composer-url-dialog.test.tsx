import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { useComposerUrlDialog } from './use-composer-url-dialog'

// Haptics touch the DOM/navigator, which has nothing to do with this hook's logic.
vi.mock('@/lib/haptics', () => ({ triggerHaptic: () => {} }))

describe('useComposerUrlDialog', () => {
  it('falls back to an @url: directive when the host passes no onAddUrl', () => {
    const insertText = vi.fn()
    const { result } = renderHook(() => useComposerUrlDialog({ insertText }))

    act(() => result.current.setUrlValue('  https://example.dev  '))
    act(() => result.current.submitUrl())

    // Surrounding whitespace must be gone before the directive is built.
    expect(insertText).toHaveBeenCalledWith('@url:https://example.dev')
  })

  it('routes through the host onAddUrl and then resets the dialog', () => {
    const insertText = vi.fn()
    const onAddUrl = vi.fn()
    const { result } = renderHook(() => useComposerUrlDialog({ insertText, onAddUrl }))

    act(() => {
      result.current.openUrlDialog()
      result.current.setUrlValue(' https://example.dev ')
    })
    act(() => result.current.submitUrl())

    expect(onAddUrl).toHaveBeenCalledWith('https://example.dev')
    expect(insertText).not.toHaveBeenCalled()
    expect(result.current.urlValue).toBe('')
    expect(result.current.urlOpen).toBe(false)
  })

  it('ignores a URL that is only whitespace', () => {
    const insertText = vi.fn()
    const onAddUrl = vi.fn()
    const { result } = renderHook(() => useComposerUrlDialog({ insertText, onAddUrl }))

    act(() => result.current.setUrlValue('   '))
    act(() => result.current.submitUrl())

    expect(insertText).not.toHaveBeenCalled()
    expect(onAddUrl).not.toHaveBeenCalled()
  })
})
