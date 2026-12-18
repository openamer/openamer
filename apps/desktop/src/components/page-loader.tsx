import type { ComponentProps } from 'react'

import { BrandLoader } from '@/components/ui/brand-loader'
import { cn } from '@/lib/utils'

interface PageLoaderProps extends Omit<ComponentProps<'div'>, 'children'> {
  label?: string
}

/** Centres the brand mark in whatever box the caller gives it. */
const FRAME = 'grid h-full place-items-center'

/**
 * A full-height page placeholder: the brand mark, centred, announced as a status.
 *
 * `label` carries the accessible name, so a caller that overrides neither aria-label
 * nor role still gets an announcement instead of a silent spinner.
 */
export function PageLoader({
  'aria-label': ariaLabel,
  className,
  label = 'Loading',
  role = 'status',
  ...props
}: PageLoaderProps) {
  return (
    <div
      {...props}
      aria-label={ariaLabel ?? label}
      className={cn(FRAME, className)}
      role={role}
    >
      <BrandLoader className="size-10 opacity-90" decorative />
    </div>
  )
}
