import { cn } from '@/lib/utils'

/**
 * Placeholder shapes for content that has not arrived yet.
 *
 * The rule they encode: a skeleton must occupy the space the real content will
 * take, so nothing jumps when it loads. Both are pure presentation — no state,
 * no timers of their own, the pulse comes from the stylesheet.
 */
function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div className={cn('animate-pulse rounded-md bg-accent', className)} data-slot="skeleton" {...props} />
}

/** A small inline chip for a count or badge whose number is still loading. */
function CountSkeleton({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn('inline-block h-2 w-3.5 translate-y-px animate-pulse rounded-sm bg-current/25', className)}
      data-slot="count-skeleton"
      {...props}
    />
  )
}

export { CountSkeleton, Skeleton }
