import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { AutomationBlueprint, AutomationBlueprintField } from '@/openamer'

// The blueprint catalog is authored for the dashboard, where the deliver slot
// defaults to "origin" — the chat/home channel a job was created from. Desktop has
// no origin chat, so an absent or "origin" default is re-seeded to "local" (This
// desktop). The dialog then renders that slot with the shared DeliverSelect, which
// speaks the backend's real targets, so a raw "origin" never reaches desktop UI.
const DELIVER_SLOT = 'deliver'
const DESKTOP_DELIVER_TARGET = 'local'
const ORIGIN_DELIVER_TARGET = 'origin'

const isDeliverSlot = (field: AutomationBlueprintField): boolean => field.name === DELIVER_SLOT

// Seed one slot. The deliver slot is the only one that may not be left blank or
// pointing at a channel this surface does not have; everything else keeps whatever
// the catalog declares.
function seedSlot(field: AutomationBlueprintField): string {
  const declared = field.default ?? ''

  if (!isDeliverSlot(field)) {
    return declared
  }

  return declared === '' || declared === ORIGIN_DELIVER_TARGET ? DESKTOP_DELIVER_TARGET : declared
}

// Pure form seeding, so the rules above can be asserted without mounting React.
export function initialBlueprintValues(blueprint: AutomationBlueprint): Record<string, string> {
  const values: Record<string, string> = {}

  for (const field of blueprint.fields) {
    values[field.name] = seedSlot(field)
  }

  return values
}

// A slot-level validation failure arrives as "<code>: <message>" (typically 422).
// The numeric code is transport detail; showing it inline just adds noise before
// the part the user can act on.
const ERROR_CODE_PREFIX = /^\d+:\s*/

export function cleanBlueprintFieldError(message: string): string {
  return message.replace(ERROR_CODE_PREFIX, '')
}

// Help text to print under a slot control. Two slots are excluded on purpose: a text
// slot already uses `help` as its placeholder, and the deliver slot's backend help is
// dashboard-centric — it even contradicts desktop semantics ("local = save only" vs.
// This desktop) — while the shared DeliverSelect is self-explanatory.
export function blueprintSlotHelp(field: AutomationBlueprintField): string | undefined {
  const showHelp = Boolean(field.help) && field.type !== 'text' && !isDeliverSlot(field)

  return showHelp ? field.help : undefined
}

const isOptionSlot = (type: AutomationBlueprintField['type']): boolean => type === 'enum' || type === 'weekdays'

// One slot's control: enum/weekday slots render the Select over their fixed option
// list, a time slot gets the native time input (locale-correct entry for free), and
// everything else is free text. The deliver slot is NOT rendered here — the dialog
// owns it through the shared DeliverSelect.
export function BlueprintSlotControl({
  field,
  id,
  onChange,
  value
}: {
  field: AutomationBlueprintField
  id: string
  onChange: (next: string) => void
  value: string
}) {
  if (isOptionSlot(field.type)) {
    return (
      <Select onValueChange={onChange} value={value}>
        <SelectTrigger className="h-9 rounded-md" id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {field.options.map(option => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  }

  if (field.type === 'time') {
    return <Input id={id} onChange={event => onChange(event.target.value)} type="time" value={value} />
  }

  return (
    <Input
      id={id}
      onChange={event => onChange(event.target.value)}
      placeholder={field.help || field.label}
      type="text"
      value={value}
    />
  )
}
