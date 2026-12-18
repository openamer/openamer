import type { VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

import { Codicon } from '@/components/ui/codicon'
import { cn } from '@/lib/utils'

import type { buttonVariants } from './button'
import { Button } from './button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './dropdown-menu'

export interface SplitButtonAction {
  id: string
  label: string
  icon?: ReactNode
}

interface SplitButtonProps {
  actions: SplitButtonAction[]
  /** The id of the action the primary button runs (the user's current default). */
  value: string
  /** Picking from the menu changes the default (so the next primary click repeats it). */
  onValueChange: (id: string) => void
  /** Run an action by id (primary click or menu pick both call this). */
  onTrigger: (id: string) => void
  disabled?: boolean
  className?: string
  /** Icon shown on the primary button only (e.g. a check for Commit). */
  primaryIcon?: ReactNode
  variant?: VariantProps<typeof buttonVariants>['variant']
  size?: VariantProps<typeof buttonVariants>['size']
}

/**
 * One action fused to a caret that opens its alternates.
 *
 * The primary half runs whatever is currently the default; the menu runs a
 * different variant and promotes it to the default in the same gesture. That is
 * the whole point: the control learns the user's habit instead of asking them to
 * set a preference.
 *
 * With an empty `actions` list it renders nothing - a split button with no
 * halves has no meaning, and returning null keeps callers from having to guard.
 */

/** One row in the alternates menu: icon, label, and a check on the current default. */
function ActionItem({
  action,
  current,
  onPick
}: {
  action: SplitButtonAction
  current: boolean
  onPick: (id: string) => void
}) {
  return (
    <DropdownMenuItem onSelect={() => onPick(action.id)}>
      {action.icon}
      <span className="flex-1 truncate">{action.label}</span>
      {current && <Codicon className="text-(--ui-text-tertiary)" name="check" size="0.75rem" />}
    </DropdownMenuItem>
  )
}

export function SplitButton({
  actions,
  value,
  onValueChange,
  onTrigger,
  disabled,
  className,
  primaryIcon,
  variant = 'secondary',
  size = 'sm'
}: SplitButtonProps) {
  const [fallback] = actions
  const active = actions.find(action => action.id === value) ?? fallback

  if (!active) {
    return null
  }

  const pick = (id: string) => {
    onValueChange(id)
    onTrigger(id)
  }

  return (
    <div className={cn('inline-flex min-w-0', className)}>
      <Button
        className="min-w-0 flex-1 rounded-r-none"
        disabled={disabled}
        onClick={() => onTrigger(active.id)}
        size={size}
        variant={variant}
      >
        {primaryIcon ?? active.icon}
        <span className="truncate">{active.label}</span>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            aria-label="More actions"
            className="rounded-l-none border-l border-current/25 px-2"
            disabled={disabled}
            size={size}
            variant={variant}
          >
            <Codicon name="chevron-down" size="0.8rem" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-44">
          {actions.map(action => (
            <ActionItem action={action} current={action.id === value} key={action.id} onPick={pick} />
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
