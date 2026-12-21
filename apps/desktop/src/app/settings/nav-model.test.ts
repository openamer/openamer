import { describe, expect, it, vi } from 'vitest'

import { en } from '@/i18n/en'

import { SECTIONS } from './constants'
import { buildSettingsNav } from './nav-model'

const noop = vi.fn()

function nav(overrides: Partial<Parameters<typeof buildSettingsNav>[0]> = {}) {
  return buildSettingsNav({
    activeView: 'config:model',
    appearanceView: 'theme',
    openAppearanceView: noop,
    keysView: 'tools',
    modelView: 'main',
    openKeysView: noop,
    openModelView: noop,
    openProviderView: noop,
    providerView: 'accounts',
    setActiveView: noop,
    t: en,
    ...overrides
  })
}

describe('settings nav', () => {
  it('puts every config section on the rail exactly once', () => {
    const ids = nav().map(group => group.id)

    for (const section of SECTIONS) {
      expect(ids.filter(id => id === `config:${section.id}`)).toHaveLength(1)
    }
  })

  it('keeps every settings view reachable and nothing else', () => {
    const ids = nav().map(group => group.id)

    expect(new Set(ids).size).toBe(ids.length)

    for (const id of [
      'providers',
      'keys',
      'gateway',
      'notifications',
      'keybinds',
      'plugins',
      'billing',
      'sessions',
      'about'
    ]) {
      expect(ids).toContain(id)
    }

    expect(ids).toHaveLength(SECTIONS.length + 9)
  })

  it('groups the rail into five named blocks', () => {
    const headings = nav()
      .filter(group => group.heading)
      .map(group => group.heading)

    expect(headings).toEqual([
      en.settings.nav.groups.chat,
      en.settings.nav.groups.connect,
      en.settings.nav.groups.behavior,
      en.settings.nav.groups.surface,
      en.settings.nav.groups.system
    ])
  })

  it('splits Model into its five sub-views', () => {
    const model = nav().find(group => group.id === 'config:model')

    expect(model?.children?.map(child => child.id)).toEqual([
      'mview:main',
      'mview:fallback',
      'mview:auxiliary',
      'mview:subagents',
      'mview:moa'
    ])
    expect(model?.children?.map(child => child.label)).toEqual([
      en.settings.nav.modelViews.main,
      en.settings.nav.modelViews.fallback,
      en.settings.nav.modelViews.auxiliary,
      en.settings.nav.modelViews.subagents,
      en.settings.nav.modelViews.moa
    ])
  })

  it('marks the selected model sub-view', () => {
    const model = nav({ modelView: 'auxiliary' }).find(group => group.id === 'config:model')

    expect(model?.children?.filter(child => child.active).map(child => child.id)).toEqual(['mview:auxiliary'])
  })

  it('keeps the multi-view sections listing their sub-views', () => {
    const groups = nav()
    const providers = groups.find(group => group.id === 'providers')
    const keys = groups.find(group => group.id === 'keys')

    expect(providers?.children?.map(child => child.id)).toEqual([
      'pview:accounts',
      'pview:keys',
      'pview:custom-endpoints'
    ])
    expect(keys?.children?.map(child => child.id)).toEqual(['kview:tools', 'kview:settings'])
  })

  it('splits the appearance section into four sub-views', () => {
    const groups = nav({ activeView: 'config:appearance', appearanceView: 'display' })
    const appearance = groups.find(group => group.id === 'config:appearance')

    expect(appearance?.children?.map(child => child.id)).toEqual([
      'aview:language',
      'aview:theme',
      'aview:display',
      'aview:pet'
    ])
    expect(appearance?.children?.find(child => child.id === 'aview:display')?.active).toBe(true)
    expect(appearance?.children?.find(child => child.id === 'aview:theme')?.active).toBe(false)
  })

  it('marks the active view, including a selected sub-view', () => {
    const groups = nav({ activeView: 'providers', providerView: 'keys' })
    const providers = groups.find(group => group.id === 'providers')

    expect(providers?.active).toBe(true)
    expect(providers?.children?.find(child => child.id === 'pview:keys')?.active).toBe(true)
    expect(providers?.children?.find(child => child.id === 'pview:accounts')?.active).toBe(false)
  })

  it('routes each row to its own view', () => {
    const setActiveView = vi.fn()
    const openProviderView = vi.fn()
    const openKeysView = vi.fn()
    const openModelView = vi.fn()

    const groups = buildSettingsNav({
      activeView: 'config:model',
      appearanceView: 'theme',
      openAppearanceView: noop,
      keysView: 'tools',
      modelView: 'main',
      openKeysView,
      openModelView,
      openProviderView,
      providerView: 'accounts',
      setActiveView,
      t: en
    })

    groups.find(group => group.id === 'config:model')?.onSelect()
    groups.find(group => group.id === 'config:model')?.children?.[3].onSelect()
    groups.find(group => group.id === 'providers')?.children?.[1].onSelect()
    groups.find(group => group.id === 'keys')?.children?.[1].onSelect()
    groups.find(group => group.id === 'notifications')?.onSelect()

    expect(openModelView).toHaveBeenCalledWith('main')
    expect(openModelView).toHaveBeenCalledWith('subagents')
    expect(openProviderView).toHaveBeenCalledWith('keys')
    expect(openKeysView).toHaveBeenCalledWith('settings')
    expect(setActiveView).toHaveBeenCalledWith('notifications')
  })
})
