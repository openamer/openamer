import { createElement } from 'react'
import { describe, expect, it } from 'vitest'

import { extractAlert } from './alert'

const KINDS = [
  ['[!NOTE]', 'note'],
  ['[!TIP]', 'tip'],
  ['[!IMPORTANT]', 'important'],
  ['[!WARNING]', 'warning'],
  ['[!CAUTION]', 'caution']
] as const

describe('extractAlert', () => {
  it('reads every GFM alert kind from its leading marker', () => {
    for (const [marker, kind] of KINDS) {
      const paragraph = createElement('p', null, `${marker}\nBody text`)

      expect(extractAlert(paragraph)?.type).toBe(kind)
    }
  })

  it('ignores the case of the marker', () => {
    expect(extractAlert(createElement('p', null, '[!note] hi'))?.type).toBe('note')
  })

  it('leaves a blockquote without a marker alone', () => {
    expect(extractAlert(createElement('p', null, 'just a quote'))).toBeNull()
    expect(extractAlert('no marker here')).toBeNull()
  })

  it('drops the marker token from the body it returns', () => {
    const alert = extractAlert(createElement('p', null, '[!WARNING]\nDanger ahead'))
    const body = JSON.stringify(alert?.body)

    expect(alert).not.toBeNull()
    expect(body).not.toContain('[!WARNING]')
    expect(body).toContain('Danger ahead')
  })
})
