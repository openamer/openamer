import * as React from 'react'

import { cn } from '@/lib/utils'

import { type ControlVariantProps, controlVariants } from './control'

/**
 * A text field, optionally with an adornment on either side.
 *
 * With no adornment the `<input>` carries the chrome and is the whole control.
 * With one, the wrapper takes the chrome and the input turns transparent, so a
 * `$` or a unit label sits inside the same visual box instead of beside it. That
 * switch is why the wrapper only exists in the adorned case.
 */

// `prefix`/`suffix` are native string attributes; we shadow them with nodes.
type InputProps = Omit<React.ComponentProps<'input'>, 'size' | 'prefix' | 'suffix'> &
  ControlVariantProps & {
    /** Leading adornment rendered inside the field (e.g. a `$` for money). */
    prefix?: React.ReactNode
    /** Trailing adornment rendered inside the field (e.g. a unit label). */
    suffix?: React.ReactNode
    /** Applied to the wrapper when an adornment promotes the field to a group. */
    containerClassName?: string
  }

const FIELD_RESET =
  'min-w-0 flex-1 border-0 bg-transparent p-0 text-xs leading-4 text-foreground outline-none placeholder:text-muted-foreground'

const FILE_BITS =
  'selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-xs file:font-medium file:text-foreground'

function Adornment({ children }: { children: React.ReactNode }) {
  return <span className="pointer-events-none shrink-0 select-none text-muted-foreground">{children}</span>
}

function Input({ className, containerClassName, prefix, suffix, size, type, ...props }: InputProps) {
  const adorned = prefix != null || suffix != null

  const field = (
    <input
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      className={cn(adorned ? FIELD_RESET : controlVariants({ size }), FILE_BITS, className)}
      data-slot="input"
      spellCheck={false}
      type={type}
      {...props}
    />
  )

  if (!adorned) {
    return field
  }

  return (
    <div
      className={cn(
        controlVariants({ size }),
        'inline-flex items-center gap-1',
        props.disabled && 'cursor-not-allowed opacity-50',
        containerClassName
      )}
      data-slot="input-group"
    >
      {prefix != null && <Adornment>{prefix}</Adornment>}
      {field}
      {suffix != null && <Adornment>{suffix}</Adornment>}
    </div>
  )
}

export { Input }
