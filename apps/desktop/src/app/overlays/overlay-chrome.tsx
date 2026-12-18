import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** The titlebar-sized ghost action, so header and footer overlay controls read
 *  identically at every breakpoint instead of drifting apart per surface. */
const ICON_ACTION_CLASS =
  'text-(--ui-text-tertiary) hover:bg-(--chrome-action-hover) hover:text-foreground'

interface OverlayIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

export function OverlayIconButton({
  children,
  className,
  type = 'button',
  ...props
}: OverlayIconButtonProps) {
  return (
    <Button
      className={cn(ICON_ACTION_CLASS, className)}
      size="icon-titlebar"
      type={type}
      variant="ghost"
      {...props}
    >
      {children}
    </Button>
  )
}
