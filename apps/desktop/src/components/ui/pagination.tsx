import * as React from 'react'

import { Codicon } from '@/components/ui/codicon'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

// A pagination row is a single 20px line: every control shares the box, the
// hairline frame and the type ramp, and only two layers vary — the interaction
// response and the skin. Naming those layers is what keeps a page number and an
// arrow at the same height; restating the chain per component is how they drift.

/** The box itself. */
const BOX = 'inline-flex h-5'

/** A page number holds a 20px slot even when the digit is narrower, so the
 *  numbers do not shuffle sideways as the count crosses 9 -> 10. */
const MIN_SLOT = 'min-w-5'

/** Centring for the icon/label pair a control renders. */
const CENTERED = 'items-center justify-center'

/** Hairline frame plus the 11px type ramp. The border is transparent on
 *  everything except the current page — reserving its width up front is what
 *  stops the row from jittering 2px sideways as the current page moves. */
const FRAME = 'rounded border border-transparent px-1 text-[0.6875rem] leading-none'

const TRANSITION = 'transition-colors'

/** Resting colour of every control that is not the current page. */
const MUTED = 'text-muted-foreground'

/** Hover response, paired with TRANSITION. */
const HOVER_TONE = 'hover:bg-accent hover:text-foreground'

/** A disabled control keeps its slot, so page 1 still shows a chevron where the
 *  button would be instead of shifting every page number on the first click. */
const DISABLED = 'disabled:pointer-events-none disabled:opacity-45'

/** Page-number skins, in the order PaginationButton composes them. */
const PAGE_SKIN = {
  rest: `${MUTED} ${HOVER_TONE}`,
  current: 'border-border bg-background text-foreground shadow-xs'
} as const

/** `data-slot` values are the DOM contract that tests and devtools address
 *  these controls by, so the identifiers live in one table. */
const SLOT = {
  root: 'pagination',
  content: 'pagination-content',
  item: 'pagination-item',
  button: 'pagination-button',
  previous: 'pagination-previous',
  next: 'pagination-next',
  ellipsis: 'pagination-ellipsis'
} as const

/**
 * The two arrow steps are mirrors of one another: same box, same frame, same
 * disabled treatment. They differ only in which way they point and which copy
 * names them, so one table describes both and one component renders both.
 */
const STEP = {
  previous: {
    aria: 'previousAria',
    arrow: 'chevron-left',
    arrowSide: 'leading',
    label: 'previous',
    slot: SLOT.previous
  },
  next: {
    aria: 'nextAria',
    arrow: 'chevron-right',
    arrowSide: 'trailing',
    label: 'next',
    slot: SLOT.next
  }
} as const

type Step = (typeof STEP)[keyof typeof STEP]

function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
  const { t } = useI18n()

  return (
    <nav
      aria-label={t.ui.pagination.label}
      className={cn('mx-auto flex w-full justify-center', className)}
      data-slot={SLOT.root}
      {...props}
    />
  )
}

function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
  return <ul className={cn('flex h-5 flex-row items-center gap-0.5', className)} data-slot={SLOT.content} {...props} />
}

function PaginationItem({ className, ...props }: React.ComponentProps<'li'>) {
  return <li className={cn('flex h-5 items-center', className)} data-slot={SLOT.item} {...props} />
}

interface PaginationButtonProps extends React.ComponentProps<'button'> {
  isActive?: boolean
}

/** A page number. Tabular digits keep consecutive pages aligned glyph-for-glyph
 *  instead of each one sitting differently inside its slot. */
function PaginationButton({ className, isActive, ...props }: PaginationButtonProps) {
  return (
    <button
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        BOX,
        MIN_SLOT,
        CENTERED,
        FRAME,
        'tabular-nums',
        TRANSITION,
        DISABLED,
        PAGE_SKIN[isActive ? 'current' : 'rest'],
        className
      )}
      data-active={isActive}
      data-slot={SLOT.button}
      type="button"
      {...props}
    />
  )
}

/**
 * One arrow control, used for both directions so the pair cannot diverge.
 * `arrowSide` is the only structural difference: the icon sits on the edge the
 * arrow points away from, which is what makes the two read as a pair.
 */
function PaginationStep({ className, step, ...props }: React.ComponentProps<'button'> & { step: Step }) {
  const { t } = useI18n()

  const arrow = <Codicon name={step.arrow} size="0.75rem" />
  const label = <span>{t.ui.pagination[step.label]}</span>

  return (
    <button
      aria-label={t.ui.pagination[step.aria]}
      className={cn(BOX, CENTERED, 'gap-0.5', FRAME, MUTED, TRANSITION, HOVER_TONE, DISABLED, className)}
      data-slot={step.slot}
      type="button"
      {...props}
    >
      {step.arrowSide === 'leading' ? (
        <>
          {arrow}
          {label}
        </>
      ) : (
        <>
          {label}
          {arrow}
        </>
      )}
    </button>
  )
}

function PaginationPrevious(props: React.ComponentProps<'button'>) {
  return <PaginationStep step={STEP.previous} {...props} />
}

function PaginationNext(props: React.ComponentProps<'button'>) {
  return <PaginationStep step={STEP.next} {...props} />
}

/** A skipped page range. `aria-hidden` because the row already announces its
 *  extent through the arrows' labels. */
function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      aria-hidden
      className={cn('flex size-5 items-center justify-center', className)}
      data-slot={SLOT.ellipsis}
      {...props}
    >
      <Codicon name="ellipsis" size="0.75rem" />
    </span>
  )
}

export {
  Pagination,
  PaginationButton,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious
}
