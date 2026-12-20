import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Tip } from '@/components/ui/tooltip'
import { useI18n } from '@/i18n'
import { Upload } from '@/lib/icons'

interface ShareControlsProps {
  // True when the shown map was loaded from a pasted code rather than the live scan.
  imported?: boolean
  // Decode and apply a pasted code. Returns an inline error string to display, or
  // null on success.
  onImport?: (code: string) => null | string
  onResetMap?: () => void
  // The current map serialized as a WoW-style share code: the copy target, and the
  // value that must count as "already showing this" rather than an import.
  shareCode?: string
}

const TEXT_BUTTON = 'text-muted-foreground hover:text-foreground'

// One editable field serves both directions: it opens pre-filled with this map's
// code (copy it to share) and, once replaced, becomes someone else's code to load.
// The copy affordance floats in on hover like a thread code block, so the field can
// use its full width for the code itself.
const CODE_FIELD =
  'h-24 w-full resize-none rounded-md bg-foreground/5 p-2.5 pr-9 font-mono text-xs leading-relaxed break-all text-muted-foreground/90 outline-none transition placeholder:text-muted-foreground/50 focus-visible:text-foreground focus-visible:ring-1 focus-visible:ring-ring/40'

const CODE_COPY =
  'absolute right-1.5 top-1.5 h-5 gap-0 rounded-md px-1 opacity-0 transition-opacity focus-visible:opacity-100 group-hover/code:opacity-100 hover:opacity-100'

export function ShareControls({ imported = false, onImport, onResetMap, shareCode }: ShareControlsProps) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState<null | string>(null)

  const ownCode = (shareCode ?? '').trim()
  const pastedCode = draft.trim()
  // Loading your own code is a no-op, so it does not count as a loadable value.
  const canLoad = pastedCode !== '' && pastedCode !== ownCode

  const load = () => {
    if (!pastedCode) {
      setError(t.starmap.importEmpty)

      return
    }

    const failure = onImport?.(pastedCode) ?? null
    setError(failure)

    // The dialog only closes on success: the error stays put, with the code still
    // in the field, so the user can fix a truncated paste instead of retyping it.
    if (failure === null) {
      setOpen(false)
    }
  }

  const onOpenChange = (next: boolean) => {
    setOpen(next)
    setError(null)

    // Seed on open, not on mount: the map can be replaced by an import while the
    // dialog is closed, and the field must show the map that is actually on screen.
    if (next) {
      setDraft(shareCode ?? '')
    }
  }

  return (
    <div className="flex items-center gap-1">
      {imported && (
        <Button className={TEXT_BUTTON} onClick={() => onResetMap?.()} size="xs" variant="text">
          {t.starmap.resetToMine}
        </Button>
      )}

      <Dialog onOpenChange={onOpenChange} open={open}>
        <Tip label={t.starmap.shareTitle}>
          <DialogTrigger asChild>
            <Button aria-label={t.starmap.shareTitle} className={TEXT_BUTTON} size="icon" variant="ghost">
              <Upload className="size-3.5" />
            </Button>
          </DialogTrigger>
        </Tip>

        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t.starmap.shareTitle}</DialogTitle>
            <DialogDescription>{t.starmap.shareHint}</DialogDescription>
          </DialogHeader>

          <div className="group/code relative">
            <textarea
              aria-label={t.starmap.shareTitle}
              className={CODE_FIELD}
              onChange={event => {
                setDraft(event.target.value)
                // Typing is the user reacting to the error; drop it rather than
                // leaving a stale "invalid code" under a field they just fixed.
                setError(null)
              }}
              placeholder={t.starmap.sharePlaceholder}
              spellCheck={false}
              value={draft}
            />
            {pastedCode !== '' && (
              <CopyButton
                appearance="inline"
                className={CODE_COPY}
                iconClassName="size-3"
                label={t.starmap.copy}
                showLabel={false}
                text={draft}
              />
            )}
          </div>

          {error && <p className="text-[0.7rem] text-destructive">{error}</p>}

          <Button className="w-full" disabled={!canLoad} onClick={load} type="button">
            {t.starmap.importBtn}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
