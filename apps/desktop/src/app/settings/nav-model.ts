import { codiconIcon } from '@/components/ui/codicon'
import type { Translations } from '@/i18n'
import {
  Archive,
  BarChart3,
  Bell,
  Box,
  Cpu,
  GitFork,
  Globe,
  Info,
  Keyboard,
  KeyRound,
  Layers3,
  Monitor,
  Package,
  Palette,
  PawPrint,
  Settings2,
  Users,
  Wrench,
  Zap
} from '@/lib/icons'

import type { OverlayNavGroup } from '../overlays/overlay-split-layout'

import type { AppearanceView } from './appearance-settings'
import { SECTIONS } from './constants'
import type { KeysView } from './keys-settings'
import type { ModelView } from './model-settings'
import type { ProviderView } from './providers-settings'
import type { SettingsView } from './types'

export interface SettingsNavInput {
  activeView: SettingsView
  /** Selected sub-view of the Appearance section. */
  appearanceView: AppearanceView
  openAppearanceView: (view: AppearanceView) => void
  /** Selected sub-view of the Tools & Keys section. */
  keysView: KeysView
  /** Selected sub-view of the Model section (Hauptmodell, Fallback, …). */
  modelView: ModelView
  openKeysView: (view: KeysView) => void
  openModelView: (view: ModelView) => void
  openProviderView: (view: ProviderView) => void
  /** Selected sub-view of the Providers section. */
  providerView: ProviderView
  setActiveView: (view: SettingsView) => void
  t: Translations
}

// The rail is grouped so a first-time user can find a setting by intent instead
// of scanning 17 flat rows: five labelled blocks, with the multi-view sections
// (providers, tools & keys) listing their sub-views inline. Kept free of React
// so the structure itself is testable (settings/nav-model.test.ts) — the order
// of the blocks IS the documentation of "where do I click for what".
export function buildSettingsNav({
  activeView,
  appearanceView,
  openAppearanceView,
  keysView,
  modelView,
  openKeysView,
  openModelView,
  openProviderView,
  providerView,
  setActiveView,
  t
}: SettingsNavInput): OverlayNavGroup[] {
  const g = t.settings.nav.groups
  const av = t.settings.nav.appearanceViews
  const byId = new Map(SECTIONS.map(section => [section.id, section]))

  const config = (id: string, extra?: Partial<OverlayNavGroup>): OverlayNavGroup => {
    const section = byId.get(id)

    if (!section) {
      throw new Error(`unknown settings section: ${id}`)
    }

    const view = `config:${section.id}` as SettingsView

    return {
      active: activeView === view,
      icon: section.icon,
      id: view,
      label: t.settings.sections[section.id] ?? section.label,
      onSelect: () => setActiveView(view),
      ...extra
    }
  }

  const m = t.settings.nav.modelViews

  const modelChild = (view: ModelView, icon: OverlayNavGroup['icon'], label: string) => ({
    active: activeView === 'config:model' && modelView === view,
    icon,
    id: `mview:${view}`,
    label,
    onSelect: () => openModelView(view)
  })

  return [
    // ── Chat & Antworten ──────────────────────────────────────────────────
    // Model is the one section a newcomer enters first, so it is a tree: the
    // five sub-views sit under it exactly like the pages they open.
    {
      active: activeView === 'config:model',
      children: [
        modelChild('main', Box, m.main),
        modelChild('fallback', Layers3, m.fallback),
        modelChild('auxiliary', Cpu, m.auxiliary),
        modelChild('subagents', GitFork, m.subagents),
        modelChild('moa', Users, m.moa)
      ],
      heading: g.chat,
      icon: Box,
      id: 'config:model',
      label: t.settings.sections.model ?? 'Model',
      onSelect: () => openModelView('main')
    },
    config('chat'),
    config('voice'),

    // ── Zugang & Schlüssel ────────────────────────────────────────────────
    {
      active: activeView === 'providers',
      children: [
        {
          active: activeView === 'providers' && providerView === 'accounts',
          icon: codiconIcon('account'),
          id: 'pview:accounts',
          label: t.settings.nav.providerAccounts,
          onSelect: () => openProviderView('accounts')
        },
        {
          active: activeView === 'providers' && providerView === 'keys',
          icon: KeyRound,
          id: 'pview:keys',
          label: t.settings.nav.providerApiKeys,
          onSelect: () => openProviderView('keys')
        },
        {
          active: activeView === 'providers' && providerView === 'custom-endpoints',
          icon: Globe,
          id: 'pview:custom-endpoints',
          label: t.settings.nav.providerCustomEndpoints,
          onSelect: () => openProviderView('custom-endpoints')
        }
      ],
      heading: g.connect,
      icon: Zap,
      id: 'providers',
      label: t.settings.nav.providers,
      onSelect: () => setActiveView('providers')
    },
    {
      active: activeView === 'keys',
      children: [
        {
          active: activeView === 'keys' && keysView === 'tools',
          icon: Wrench,
          id: 'kview:tools',
          label: t.settings.nav.keysTools,
          onSelect: () => openKeysView('tools')
        },
        {
          active: activeView === 'keys' && keysView === 'settings',
          icon: Settings2,
          id: 'kview:settings',
          label: t.settings.nav.keysSettings,
          onSelect: () => openKeysView('settings')
        }
      ],
      icon: KeyRound,
      id: 'keys',
      label: t.settings.nav.apiKeys,
      onSelect: () => setActiveView('keys')
    },
    {
      active: activeView === 'gateway',
      icon: Globe,
      id: 'gateway',
      label: t.settings.nav.gateway,
      onSelect: () => setActiveView('gateway')
    },

    // ── Verhalten ─────────────────────────────────────────────────────────
    config('safety', { heading: g.behavior }),
    config('workspace'),
    config('memory'),
    config('advanced'),

    // ── Oberfläche ────────────────────────────────────────────────────────
    config('appearance', {
      children: [
        {
          active: activeView === 'config:appearance' && appearanceView === 'language',
          icon: Globe,
          id: 'aview:language',
          label: av.language,
          onSelect: () => openAppearanceView('language')
        },
        {
          active: activeView === 'config:appearance' && appearanceView === 'theme',
          icon: Palette,
          id: 'aview:theme',
          label: av.theme,
          onSelect: () => openAppearanceView('theme')
        },
        {
          active: activeView === 'config:appearance' && appearanceView === 'display',
          icon: Monitor,
          id: 'aview:display',
          label: av.display,
          onSelect: () => openAppearanceView('display')
        },
        {
          active: activeView === 'config:appearance' && appearanceView === 'pet',
          icon: PawPrint,
          id: 'aview:pet',
          label: av.pet,
          onSelect: () => openAppearanceView('pet')
        }
      ],
      heading: g.surface
    }),
    {
      active: activeView === 'notifications',
      icon: Bell,
      id: 'notifications',
      label: t.settings.nav.notifications,
      onSelect: () => setActiveView('notifications')
    },
    {
      active: activeView === 'keybinds',
      icon: Keyboard,
      id: 'keybinds',
      label: t.settings.nav.keybinds,
      onSelect: () => setActiveView('keybinds')
    },
    {
      active: activeView === 'plugins',
      icon: Package,
      id: 'plugins',
      label: t.settings.nav.plugins,
      onSelect: () => setActiveView('plugins')
    },

    // ── System ────────────────────────────────────────────────────────────
    {
      active: activeView === 'billing',
      heading: g.system,
      icon: BarChart3,
      id: 'billing',
      label: t.settings.nav.billing,
      onSelect: () => setActiveView('billing')
    },
    {
      active: activeView === 'sessions',
      icon: Archive,
      id: 'sessions',
      label: t.settings.nav.archivedChats,
      onSelect: () => setActiveView('sessions')
    },
    {
      active: activeView === 'about',
      icon: Info,
      id: 'about',
      label: t.settings.nav.about,
      onSelect: () => setActiveView('about')
    }
  ]
}
