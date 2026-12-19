import { useRef } from 'react'

import type { DragKind } from '@/app/chat/hooks/use-file-drop-zone'
import { DROP_SHEET_BLUR_CLASS, DROP_SHEET_CLASS } from '@/components/ui/drop-affordance'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

// Purely visual frame: `pointer-events-none` keeps the real drop target
// underneath clickable and droppable, so the drop-zone handler still claims the
// drag and this component never intercepts it.
const OVERLAY_FRAME_CLASS =
  'pointer-events-none absolute inset-0 z-40 flex items-center justify-center transition-opacity duration-150 ease-out'

const OVERLAY_SHEET_CLASS =
  'absolute inset-2 border-[color-mix(in_srgb,var(--dt-composer-ring)_55%,transparent)] bg-[color-mix(in_srgb,var(--dt-card)_55%,transparent)]'

const OVERLAY_LABEL_CLASS =
  'relative text-[11px] font-medium uppercase tracking-wide text-foreground'

/**
 * Full-bleed affordance shown while files or a session are dragged over the chat
 * area. The label states the outcome (attach files vs. link this chat), and the
 * last kind is held through the fade-out so the text does not blank out on the
 * frame where the drag ends.
 */
export function ChatDropOverlay({ kind }: { kind: DragKind }) {
  const { t } = useI18n()
  const previousKind = useRef<DragKind>(kind)

  if (kind) {
    previousKind.current = kind
  }

  const shownKind = kind ?? previousKind.current

  return (
    <div
      aria-hidden
      className={cn(OVERLAY_FRAME_CLASS, kind ? 'opacity-100' : 'opacity-0')}
      data-slot="chat-drop-overlay"
    >
      <div className={cn(DROP_SHEET_CLASS, DROP_SHEET_BLUR_CLASS, OVERLAY_SHEET_CLASS)} />
      {shownKind && (
        <span className={OVERLAY_LABEL_CLASS}>
          {shownKind === 'session' ? t.composer.dropSession : t.composer.dropFiles}
        </span>
      )}
    </div>
  )
}
