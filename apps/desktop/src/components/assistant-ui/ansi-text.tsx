import { memo, useMemo } from 'react'

import { ansiColorClass, hasAnsiCodes, parseAnsi } from '@/lib/ansi'
import { cn } from '@/lib/utils'

interface AnsiTextProps {
  text: string
  className?: string
}

/**
 * Renders CLI output that still carries raw ANSI SGR escape codes as coloured
 * and/or bold spans.
 *
 * Two guards keep the common case cheap: the parse is memoised per string, and
 * a string without any escape code short-circuits to a single text node — no
 * segments, no per-run wrapper elements.
 */
export const AnsiText = memo(({ className, text }: AnsiTextProps) => {
  const runs = useMemo(() => (hasAnsiCodes(text) ? parseAnsi(text) : null), [text])

  if (!runs) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={className}>
      {runs.map((run, index) => (
        <span className={cn(run.bold && 'font-semibold', run.fg && ansiColorClass(run.fg))} key={`ansi-${index}`}>
          {run.text}
        </span>
      ))}
    </span>
  )
})
