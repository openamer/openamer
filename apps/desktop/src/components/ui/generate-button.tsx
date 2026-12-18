import type * as React from 'react'

import { Button } from '@/components/ui/button'
import { Codicon } from '@/components/ui/codicon'
import { Tip } from '@/components/ui/tooltip'
import { Square } from '@/lib/icons'
import { cn } from '@/lib/utils'

interface GenerateButtonProps extends Omit<React.ComponentProps<typeof Button>, 'children' | 'onClick'> {
  /** True while a generation is in flight. */
  generating: boolean
  /** Start a generation. */
  onGenerate: () => void
  /** Cancel an in-flight generation. When omitted, the button just spins while
   *  generating (for one-shots that can't be cancelled). */
  onCancel?: () => void
  /** Tooltip + aria label at rest (and while generating if no `generatingLabel`). */
  label: string
  /** Tooltip while generating (e.g. "Stop" with cancel, "Generating…" without). */
  generatingLabel?: string
  iconSize?: number | string
}

/**
 * The small "let the model write this" control: a sparkle icon with a tooltip.
 *
 * Three states decide what it looks like and what a click does. At rest it
 * generates. While running it either shows a stop square (when the caller passed
 * `onCancel`, i.e. the work is cancellable) or a spinning sparkle (when it is
 * not, so clicking could only queue a second run).
 */
export function GenerateButton({
  generating,
  onGenerate,
  onCancel,
  label,
  generatingLabel,
  disabled,
  iconSize = 12,
  className,
  ...rest
}: GenerateButtonProps) {
  const canCancel = generating && Boolean(onCancel)
  const tip = generating ? (generatingLabel ?? label) : label

  const glyph = canCancel ? (
    <Square className="fill-current" size={11} />
  ) : (
    <Codicon name="sparkle" size={iconSize} spinning={generating} />
  )

  return (
    <Tip label={tip}>
      <Button
        aria-label={tip}
        className={cn('text-muted-foreground/80 hover:text-foreground', className)}
        disabled={generating ? !onCancel : disabled}
        onClick={canCancel ? onCancel : onGenerate}
        size="icon-xs"
        type="button"
        variant="ghost"
        {...rest}
      >
        {glyph}
      </Button>
    </Tip>
  )
}
