import type { CSSProperties } from 'react'

import { Skeleton } from '@/components/ui/skeleton'

// Loading placeholders for the file/git trees and the diff view. They are
// intentionally understated: shaped like the content that replaces them, and
// quieter than a spinner, so the swap does not pull the layout around.

// Indent level plus bar width for one row of the fake tree. Indent is a depth,
// not a pixel value — a nested directory is 12px further in than its parent.
const TREE_LAYOUT: { indent: number; width: string }[] = [
  { indent: 0, width: '55%' },
  { indent: 1, width: '72%' },
  { indent: 1, width: '46%' },
  { indent: 0, width: '60%' },
  { indent: 1, width: '52%' },
  { indent: 2, width: '40%' },
  { indent: 0, width: '64%' }
]

/** One icon square plus a label bar per row, mimicking a file tree mid-load. */
export function TreeSkeleton() {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 px-3 py-2.5" data-slot="tree-skeleton">
      {TREE_LAYOUT.map((row, index) => (
        <div
          className="flex items-center gap-2"
          key={`${index}-${row.width}`}
          style={{ paddingLeft: `${row.indent * 12}px` }}
        >
          <Skeleton className="size-3.5 shrink-0 rounded-[3px]" />
          <Skeleton className="h-3" style={{ width: row.width }} />
        </div>
      ))}
    </div>
  )
}

// Ragged row widths — a diff has no uniform line length, so even bars would
// read as a table rather than as lines of code.
const DIFF_LINE_WIDTHS: string[] = ['72%', '40%', '88%', '55%', '64%', '30%', '80%', '48%', '60%', '36%', '70%']

/** Stacked line bars, mimicking a unified diff mid-load. */
export function DiffSkeleton({ style }: { style?: CSSProperties }) {
  return (
    <div className="flex flex-col gap-1.5 px-3 py-2" data-slot="diff-skeleton" style={style}>
      {DIFF_LINE_WIDTHS.map((width, index) => (
        <Skeleton className="h-3" key={`${index}-${width}`} style={{ width }} />
      ))}
    </div>
  )
}
