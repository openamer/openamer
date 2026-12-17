import { cn } from '@/lib/utils'

/**
 * The standard "there is nothing here" body: a centred title with an optional
 * one-line explanation.
 *
 * This is the default for page bodies with no results. Lists that need an icon
 * and an action use `PanelEmpty` instead, and the file tree keeps its own
 * uppercase treatment on purpose — the three are deliberately different.
 */
export function EmptyState({
  title,
  description,
  className
}: {
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('grid min-h-48 place-items-center text-center', className)}>
      <div>
        <div className="text-sm font-medium">{title}</div>
        {description && <div className="mt-1 text-xs text-muted-foreground">{description}</div>}
      </div>
    </div>
  )
}
