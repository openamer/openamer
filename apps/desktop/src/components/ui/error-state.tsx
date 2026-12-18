import type { ReactNode } from 'react'

import { Codicon } from '@/components/ui/codicon'
import { AlertTriangle } from '@/lib/icons'
import { cn } from '@/lib/utils'

/**
 * The error shapes this app uses, in one place.
 *
 * There are exactly two: a compact inline banner for a failing detail pane, and
 * a centred block for a surface that failed as a whole. Keeping both here is the
 * reason an error looks the same in a dialog, a banner and a boundary.
 */

/** The filled error mark. No background chip — the glyph carries the weight. */
export function ErrorIcon({ className, size = '1.75rem' }: { className?: string; size?: string }) {
  return <Codicon className={cn('text-destructive', className)} name="error" size={size} />
}

/** A tinted strip for one failing region inside an otherwise working pane. */
export function ErrorBanner({ children, className }: { children: ReactNode; className?: string }) {
  const styles =
    'flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-[length:var(--conversation-caption-font-size)] leading-(--conversation-caption-line-height) text-destructive'

  return (
    <div className={cn(styles, className)}>
      <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
      <span className="min-w-0 whitespace-pre-wrap break-words">{children}</span>
    </div>
  )
}

export interface ErrorStateProps {
  /** Optional actions row/stack rendered below the copy. */
  children?: ReactNode
  className?: string
  description?: ReactNode
  /** Defaults to a destructive AlertCircle. */
  icon?: ReactNode
  title: ReactNode
}

/** Strings get the house typography; nodes are rendered untouched so a Radix
 *  dialog can pass DialogTitle / DialogDescription and stay accessible. */
function Heading({ title }: { title: ReactNode }) {
  if (typeof title !== 'string') {
    return <>{title}</>
  }

  return <h2 className="text-center text-xl font-semibold tracking-tight">{title}</h2>
}

function Body({ description }: { description?: ReactNode }) {
  if (description === undefined || description === null) {
    return null
  }

  if (typeof description !== 'string') {
    return <>{description}</>
  }

  return <p className="max-w-prose text-center text-sm leading-5 text-muted-foreground">{description}</p>
}

/** A whole surface that failed: icon, title, body, optional actions. */
export function ErrorState({ children, className, description, icon, title }: ErrorStateProps) {
  return (
    <div className={cn('grid gap-5', className)}>
      <div className="flex flex-col items-center gap-3 text-center">
        {icon ?? <ErrorIcon />}
        <Heading title={title} />
        <Body description={description} />
      </div>

      {children && <div className="grid gap-2">{children}</div>}
    </div>
  )
}
