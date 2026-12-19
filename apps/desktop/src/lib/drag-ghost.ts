/**
 * The little "here is what you are holding" chip that follows the pointer during
 * an in-app drag. Built with plain DOM rather than React on purpose: it must not
 * re-render while a pointer-capture drag owns the interaction, and it must be
 * removable synchronously (Esc, pointercancel, unmount).
 *
 * Deliberately flat — a solid app surface carrying the dragged item's label, no
 * border, radius or shadow, slightly dimmed. It is meant to read as a copy of the
 * row or tab being moved, not as a separate floating pill. Any pointer drag whose
 * source cannot stay visibly held can reuse it (see the drag primitive in
 * `pane-shell/tree/renderer/drag-session.ts`, and everything built on it).
 */

/** Pointer-to-chip gap in px, so the label is never hidden under the cursor. */
const OFFSET_X = 14
const OFFSET_Y = 12

/** Every visual property the chip sets, in one place so it can't half-apply. */
const CHIP_STYLE =
  'position:fixed;left:0;top:0;z-index:9999;pointer-events:none;max-width:16rem;overflow:hidden;' +
  'text-overflow:ellipsis;white-space:nowrap;padding:0.25rem 0.625rem;opacity:0.6;' +
  'background:var(--ui-sidebar-surface-background,var(--dt-card));color:var(--ui-text-primary);' +
  'font-size:0.75rem;font-weight:500;will-change:transform'

export interface DragGhost {
  /** Park the chip next to the current pointer point. */
  moveTo(x: number, y: number): void
  /** Take the chip out of the DOM. Safe to call more than once. */
  destroy(): void
}

export function createDragGhost(label: string): DragGhost {
  const chip = document.createElement('div')

  chip.textContent = label
  chip.style.cssText = CHIP_STYLE
  document.body.appendChild(chip)

  return {
    moveTo(x, y) {
      // translate3d keeps the chip on its own compositor layer, so following the
      // pointer stays off the main thread.
      chip.style.transform = `translate3d(${x + OFFSET_X}px, ${y + OFFSET_Y}px, 0)`
    },
    destroy() {
      chip.remove()
    }
  }
}
