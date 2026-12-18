import * as React from 'react'

import { cn } from '@/lib/utils'

import { type ControlVariantProps, controlVariants } from './control'

/**
 * A multi-line control that behaves like a code field by default.
 *
 * The three autocorrect switches are off because every textarea in this app
 * holds code, config or a prompt — surfaces where a phone-style capitalisation
 * or a "smart" quote is a defect. A caller that really wants prose can turn
 * them back on per instance.
 */
function Textarea({ className, size, ...props }: React.ComponentProps<'textarea'> & ControlVariantProps) {
  return (
    <textarea
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      className={cn(controlVariants({ size }), 'min-h-16', className)}
      data-slot="textarea"
      spellCheck={false}
      {...props}
    />
  )
}

export { Textarea }
