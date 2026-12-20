import { cn } from '@/lib/utils'

/** Emphasis a selectable settings card may carry. */
export interface SelectableCardState {
  /** The one card the user is looking at right now — strongest emphasis. */
  active?: boolean
  /**
   * Configured / installed / already-owned: solid surface plus a visible
   * border. When false the card stays quiet (transparent, dimmed) until the
   * pointer enters, so the eye lands on what is already in place. Has no
   * effect while `active` is set — selection outranks presence.
   */
  prominent?: boolean
}

/**
 * One emphasis scale for every selectable card in the settings surfaces (theme
 * picker, pet picker, Marketplace results, provider rows, …), so the
 * "installed reads solid, missing reads quiet" pattern cannot drift between
 * pickers. Ranking: active beats prominent beats muted.
 *
 * Only border and surface live here; whatever wraps a card keeps control of
 * layout — padding, flex, sizing.
 */
export function selectableCardClass({ active, prominent }: SelectableCardState): string {
  const emphasis = active
    ? 'border-primary bg-primary/[0.06] ring-2 ring-primary/20'
    : prominent
      ? 'border-(--ui-stroke-tertiary) bg-(--ui-bg-quinary) hover:bg-(--chrome-action-hover)'
      : 'border-transparent bg-transparent text-(--ui-text-tertiary) hover:border-(--ui-stroke-tertiary) hover:bg-(--ui-bg-quinary)'

  return cn('rounded-lg border transition-colors', emphasis)
}
