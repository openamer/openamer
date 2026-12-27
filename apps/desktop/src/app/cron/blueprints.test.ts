import { describe, expect, it } from 'vitest'

import type { AutomationBlueprint, AutomationBlueprintField } from '@/openamer'

import { initialBlueprintValues } from './blueprints'

// Minimal blueprint around the slots under test: the seeding rules only read
// `fields`, so every other catalog field is a fixed placeholder.
function withSlots(fields: AutomationBlueprint['fields']): AutomationBlueprint {
  return {
    appUrl: '',
    category: 'general',
    command: '',
    description: '',
    fields,
    key: 'test',
    tags: [],
    title: 'Test'
  }
}

// One catalog slot with the boring properties defaulted, so each case below states
// only the property it is actually about.
function slot(
  spec: Partial<AutomationBlueprintField> & Pick<AutomationBlueprintField, 'name'>
): AutomationBlueprintField {
  return {
    default: null,
    help: '',
    label: spec.name,
    options: [],
    optional: false,
    type: 'text',
    ...spec
  }
}

const seed = (...fields: AutomationBlueprintField[]): Record<string, string> =>
  initialBlueprintValues(withSlots(fields))

describe('initialBlueprintValues', () => {
  it('seeds every slot from its declared default', () => {
    const time = slot({ default: '08:00', label: 'Time', name: 'time', type: 'time' })
    const topic = slot({ default: 'news', name: 'topic', options: ['news', 'sports'], type: 'enum' })

    expect(seed(time, topic)).toEqual({ time: '08:00', topic: 'news' })
  })

  it('falls back to an empty string for a slot with no default', () => {
    const topic = slot({ name: 'topic', optional: true })

    expect(seed(topic)).toEqual({ topic: '' })
  })

  it('yields no values at all for a blueprint without slots', () => {
    expect(initialBlueprintValues(withSlots([]))).toEqual({})
  })

  it("re-seeds the deliver slot to 'local' when it declares the dashboard-only 'origin'", () => {
    const deliver = slot({ default: 'origin', name: 'deliver', options: ['origin', 'local', 'telegram'], type: 'enum' })

    expect(seed(deliver)).toEqual({ deliver: 'local' })
  })

  it("re-seeds the deliver slot to 'local' when it declares no default", () => {
    const deliver = slot({ name: 'deliver', options: ['origin', 'local'], type: 'enum' })

    expect(seed(deliver)).toEqual({ deliver: 'local' })
  })

  it('keeps a deliver default that already names a real target', () => {
    const deliver = slot({
      default: 'telegram',
      name: 'deliver',
      options: ['origin', 'local', 'telegram'],
      type: 'enum'
    })

    expect(seed(deliver)).toEqual({ deliver: 'telegram' })
  })
})
