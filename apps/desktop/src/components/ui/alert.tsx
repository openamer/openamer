import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '@/lib/utils'

const alertVariants = cva(
  'relative grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1 rounded-lg border bg-card px-4 py-3 text-sm text-card-foreground shadow-xs [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-border',
        destructive:
          'border-destructive/35 bg-[color-mix(in_srgb,var(--dt-card)_96%,var(--dt-destructive)_4%)] [&>svg]:text-destructive',
        warning:
          'border-primary/30 bg-[color-mix(in_srgb,var(--dt-card)_96%,var(--dt-primary)_4%)] [&>svg]:text-primary',
        success:
          'border-primary/25 bg-[color-mix(in_srgb,var(--dt-card)_97%,var(--dt-primary)_3%)] [&>svg]:text-primary'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
)

/**
 * An inline message block: icon in the first column, title and description in
 * the second.
 *
 * The three parts are exported separately so a caller can render only the parts
 * it has; `role="alert"` sits on the container, not on the parts, so a screen
 * reader announces the block once.
 */

type AlertProps = React.ComponentProps<'div'> & VariantProps<typeof alertVariants>

function Alert({ className, variant, ...rest }: AlertProps) {
  return <div className={cn(alertVariants({ variant }), className)} data-slot="alert" role="alert" {...rest} />
}

function AlertTitle({ className, ...rest }: React.ComponentProps<'div'>) {
  const styles = 'col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight text-foreground'

  return <div className={cn(styles, className)} data-slot="alert-title" {...rest} />
}

function AlertDescription({ className, ...rest }: React.ComponentProps<'div'>) {
  const styles = 'col-start-2 grid justify-items-start gap-1 text-muted-foreground [&_p]:leading-relaxed'

  return <div className={cn(styles, className)} data-slot="alert-description" {...rest} />
}

export { Alert, AlertDescription, AlertTitle }
