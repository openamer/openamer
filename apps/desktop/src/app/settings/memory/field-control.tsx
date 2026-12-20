import type { ReactNode } from 'react'

import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { Tip } from '@/components/ui/tooltip'
import { Check, Info } from '@/lib/icons'
import type { MemoryProviderField } from '@/types/openamer'

import { CONTROL_TEXT } from '../constants'

// Example text must never read as a stored value, so the placeholder is knocked far
// below the contrast of real input.
const FIELD_INPUT = `font-mono ${CONTROL_TEXT} placeholder:text-muted-foreground/45`

/**
 * What every row renderer receives. There are deliberately two write paths:
 * `set` writes and commits in one step (discrete controls), while `change` only
 * updates the draft and leaves the commit to blur (text-like controls).
 */
interface RowArgs {
  change: (next: string) => void
  commitDraft: (() => void) | undefined
  field: MemoryProviderField
  set: (next: string) => void
  value: string
}

// Field label with an optional info tooltip, shared by the panel and modal rows.
export function FieldTitle({ field }: { field: MemoryProviderField }) {
  if (!field.info) {
    return <>{field.label}</>
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      {field.label}
      <Tip className="max-w-60 font-normal leading-snug whitespace-normal" label={field.info}>
        <Info aria-label={`About ${field.label}`} className="size-3.5 text-muted-foreground/70" />
      </Tip>
    </span>
  )
}

function boolRow({ set, value }: RowArgs) {
  return <Switch checked={value === 'true'} onCheckedChange={checked => set(checked ? 'true' : 'false')} />
}

function numberRow({ change, commitDraft, field, value }: RowArgs) {
  return (
    <Input
      className={FIELD_INPUT}
      inputMode="numeric"
      onBlur={commitDraft}
      onChange={event => change(event.target.value)}
      placeholder={field.placeholder}
      type="number"
      value={value}
    />
  )
}

function jsonRow({ change, commitDraft, field, value }: RowArgs) {
  return (
    <Textarea
      className={FIELD_INPUT}
      onBlur={commitDraft}
      onChange={event => change(event.target.value)}
      placeholder={field.placeholder}
      spellCheck={false}
      value={value}
    />
  )
}

function selectRow({ field, set, value }: RowArgs) {
  return (
    <Select onValueChange={set} value={value}>
      <SelectTrigger className={CONTROL_TEXT}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {field.options.map(option => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function secretRow({ change, commitDraft, field, value }: RowArgs) {
  return (
    <div className="flex flex-col gap-1">
      <Input
        className={`w-full ${FIELD_INPUT}`}
        onBlur={commitDraft}
        onChange={event => change(event.target.value)}
        placeholder={field.is_set ? 'Leave blank to keep current value' : field.placeholder}
        type="password"
        value={value}
      />
      {field.is_set && (
        <span className="inline-flex items-center gap-1 self-start font-mono text-[0.65rem] text-(--ui-text-tertiary)">
          <Check className="size-3 text-(--ui-accent-secondary)" />
          set
        </span>
      )}
    </div>
  )
}

function textRow({ change, commitDraft, field, value }: RowArgs) {
  return (
    <Input
      className={FIELD_INPUT}
      onBlur={commitDraft}
      onChange={event => change(event.target.value)}
      placeholder={field.placeholder}
      value={value}
    />
  )
}

/**
 * One renderer per field kind, looked up instead of chained so the order of the
 * kinds can never silently change which control a field gets. `text` is the
 * fallback for a kind the backend adds before the renderer knows it.
 */
const ROWS_BY_KIND: Partial<Record<MemoryProviderField['kind'], (args: RowArgs) => ReactNode>> = {
  bool: boolRow,
  json: jsonRow,
  number: numberRow,
  secret: secretRow,
  select: selectRow
}

// Values are edited as strings; the backend coerces them to native types.
export function FieldControl({
  field,
  value,
  onChange,
  onCommit
}: {
  field: MemoryProviderField
  value: string
  onChange: (value: string) => void
  // Present on autosaving surfaces: discrete controls commit on change, text-like
  // controls commit on blur. Absent (the modal), edits stay drafts until Save.
  onCommit?: (value: string) => void
}) {
  const set = (next: string) => {
    onChange(next)
    onCommit?.(next)
  }

  const commitDraft = onCommit ? () => onCommit(value) : undefined
  const render = ROWS_BY_KIND[field.kind] ?? textRow

  return <>{render({ change: onChange, commitDraft, field, set, value })}</>
}
