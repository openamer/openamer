// DesktopTeamPanel — the optional "connect this node to a shared team registry"
// step in the desktop onboarding (issue #522, point 2).
//
// It writes the same `team:` block as `openamer setup team`
// (openamer_cli/setup.py::setup_team): enabled, registry_repo, node_name, role
// in config.yaml — and, when a token is entered, stores it in the local .env as
// HF_TOKEN (never config.yaml, never echoed back). Nothing is created on
// Hugging Face from here: opt-in only, and one machine works without a registry.
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Field, FieldHint } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'
import { getEnvVars, getOpenAmerConfigRecord, saveOpenAmerConfig, setEnvVar } from '@/openamer'

export const TEAM_ROLES = ['denken', 'vision', 'werkzeug', 'training'] as const

export type TeamRole = '' | (typeof TEAM_ROLES)[number]

/** True for a Hugging Face dataset id (`owner/name`) or a dataset URL — the
 *  two shapes `openamer setup team` accepts (setup.py::_valid_team_registry). */
export function validTeamRegistry(value: string): boolean {
  const v = (value || '').trim()

  if (!v) {
    return false
  }

  if (/^https?:\/\/huggingface\.co\/datasets\/[^/]+\/[^/]+(?:\/resolve\/[^/]+)?\/?$/.test(v)) {
    return true
  }

  return /^[A-Za-z0-9][A-Za-z0-9_.-]*\/[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(v)
}

function asTeamRole(value: unknown): TeamRole {
  return typeof value === 'string' && (TEAM_ROLES as readonly string[]).includes(value) ? (value as TeamRole) : ''
}

interface DesktopTeamPanelProps {
  onBack: () => void
  onSaved: () => void
}

export function DesktopTeamPanel({ onBack, onSaved }: DesktopTeamPanelProps) {
  const { t } = useI18n()
  const [registry, setRegistry] = useState('')
  const [nodeName, setNodeName] = useState('')
  const [role, setRole] = useState<TeamRole>('')
  const [token, setToken] = useState('')
  const [tokenIsSet, setTokenIsSet] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<null | string>(null)
  const [saved, setSaved] = useState(false)

  // Prefill from an existing `team:` block so the panel edits what
  // `openamer setup team` may already have written instead of resetting it.
  useEffect(() => {
    let alive = true

    void (async () => {
      try {
        const record = await getOpenAmerConfigRecord()
        const team = (record?.team ?? {}) as Record<string, unknown>

        if (!alive) {
          return
        }

        if (typeof team.registry_repo === 'string') {
          setRegistry(team.registry_repo)
        }

        if (typeof team.node_name === 'string') {
          setNodeName(team.node_name)
        }

        setRole(asTeamRole(team.role))
      } catch {
        // No config record yet — an empty form is the right starting point.
      }

      try {
        const env = await getEnvVars()

        if (alive && env?.HF_TOKEN?.is_set) {
          setTokenIsSet(true)
        }
      } catch {
        // Env lookup is a hint only; the token stays optional either way.
      }
    })()

    return () => {
      alive = false
    }
  }, [])

  const trimmedRegistry = registry.trim()
  const registryValid = validTeamRegistry(trimmedRegistry)
  const canSave = registryValid && !saving

  const submit = async () => {
    if (!canSave) {
      return
    }

    setSaving(true)
    setError(null)

    try {
      const record = await getOpenAmerConfigRecord()

      await saveOpenAmerConfig({
        ...record,
        team: {
          enabled: true,
          registry_repo: trimmedRegistry,
          node_name: nodeName.trim(),
          role
        }
      })

      if (token.trim()) {
        await setEnvVar('HF_TOKEN', token.trim())
      }

      setToken('')
      setSaved(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : t.onboarding.team.saveFailed)
    }

    setSaving(false)
  }

  if (saved) {
    return (
      <div className="grid gap-3">
        <h3 className="text-[0.9375rem] font-semibold tracking-tight">{t.onboarding.team.savedTitle}</h3>
        <p className="font-mono text-[0.8125rem] text-(--ui-text-tertiary)">{trimmedRegistry}</p>
        <p className="text-[0.8125rem] text-(--ui-text-tertiary)">{t.onboarding.team.savedHint}</p>
        <div className="flex justify-end">
          <Button onClick={onSaved} type="button">
            {t.common.done}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      <div>
        <h3 className="text-[0.9375rem] font-semibold tracking-tight">{t.onboarding.team.title}</h3>
        <p className="mt-1 text-[0.8125rem] leading-5 text-(--ui-text-tertiary)">{t.onboarding.team.description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field htmlFor="onboarding-team-registry" label={t.onboarding.team.registryLabel}>
          <Input
            autoComplete="off"
            id="onboarding-team-registry"
            onChange={event => setRegistry(event.target.value)}
            placeholder={t.onboarding.team.registryPlaceholder}
            value={registry}
          />
          <FieldHint error={Boolean(trimmedRegistry) && !registryValid}>
            {Boolean(trimmedRegistry) && !registryValid
              ? t.onboarding.team.invalidRegistry
              : t.onboarding.team.registryHint}
          </FieldHint>
        </Field>

        <Field htmlFor="onboarding-team-node" label={t.onboarding.team.nodeNameLabel}>
          <Input
            autoComplete="off"
            id="onboarding-team-node"
            onChange={event => setNodeName(event.target.value)}
            placeholder={t.onboarding.team.nodeNamePlaceholder}
            value={nodeName}
          />
        </Field>
      </div>

      <div className="grid gap-1.5">
        <span className="text-xs font-medium text-foreground">{t.onboarding.team.roleLabel}</span>
        <div aria-label={t.onboarding.team.roleLabel} className="flex flex-wrap gap-1.5" role="group">
          {(['', ...TEAM_ROLES] as TeamRole[]).map(option => (
            <button
              aria-pressed={role === option}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-colors',
                role === option
                  ? 'border-primary bg-primary/10 font-medium text-foreground'
                  : 'border-(--ui-stroke-tertiary) text-muted-foreground hover:bg-(--chrome-action-hover)'
              )}
              key={option || 'none'}
              onClick={() => setRole(option)}
              type="button"
            >
              {option || t.onboarding.team.roleNone}
            </button>
          ))}
        </div>
      </div>

      <Field
        htmlFor="onboarding-team-token"
        label={t.onboarding.team.tokenLabel}
        optional
        optionalLabel={t.onboarding.team.tokenOptional}
      >
        <Input
          autoComplete="off"
          id="onboarding-team-token"
          onChange={event => setToken(event.target.value)}
          onKeyDown={event => event.key === 'Enter' && void submit()}
          placeholder={t.onboarding.team.tokenPlaceholder}
          type="password"
          value={token}
        />
        <FieldHint>{tokenIsSet ? t.onboarding.team.tokenAlreadySet : t.onboarding.team.tokenHint}</FieldHint>
      </Field>

      {error ? <p className="text-xs text-destructive">{error}</p> : null}

      <div className="flex items-center justify-between gap-3">
        <Button onClick={onBack} size="sm" type="button" variant="ghost">
          {t.common.back}
        </Button>
        <Button disabled={!canSave} onClick={() => void submit()} type="button">
          {saving ? t.common.saving : t.onboarding.team.connect}
        </Button>
      </div>
    </div>
  )
}
