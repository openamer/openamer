import type * as React from 'react'

import { Input } from './input'

interface SanitizedInputProps extends Omit<React.ComponentProps<typeof Input>, 'onChange' | 'value'> {
  value: string
  onValueChange: (value: string) => void
  /** A formatter from `@/lib/sanitize` (gitRef, slug, …), applied per keystroke. */
  sanitize: (raw: string) => string
}

/**
 * An input whose value is valid by construction.
 *
 * Every keystroke passes through `sanitize` before it reaches the caller, so the
 * invalid state never exists — typing a space into a branch name becomes a dash
 * instead of becoming a validation error at submit time. The component is
 * controlled on purpose: there is no internal state that could drift from the
 * caller's copy.
 */
export function SanitizedInput({ value, onValueChange, sanitize, ...props }: SanitizedInputProps) {
  return (
    <Input
      {...props}
      onChange={event => onValueChange(sanitize(event.target.value))}
      value={value}
    />
  )
}
