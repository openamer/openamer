import { PixelEggSprite } from '@/components/pet/pixel-egg-sprite'
import { Button } from '@/components/ui/button'
import { Codicon } from '@/components/ui/codicon'
import { Tip } from '@/components/ui/tooltip'
import { useI18n } from '@/i18n'
import { PawPrint } from '@/lib/icons'
import { selectableCardClass } from '@/lib/selectable-card'
import { cn } from '@/lib/utils'

const VARIANT_COUNT = 4

interface DraftGridProps {
  drafts: { index: number; dataUri: string }[]
  generating: boolean
  hasDrafts: boolean
  onCancel: () => void
  onHatch: () => void
  onRemix: (draft: { index: number; dataUri: string }) => void
  onSelect: (index: number) => void
  selected: number | null
}

interface DraftCellProps {
  draft: { index: number; dataUri: string } | null
  generating: boolean
  onRemix: (draft: { index: number; dataUri: string }) => void
  onSelect: (index: number) => void
  remixLabel: string
  /** Position in the row; the egg sprite picks its variant from this. */
  seat: number
  selected: number | null
}

/** The four-up preview of generated looks, plus Hatch / Remix / Cancel. */
export function DraftGrid({
  drafts,
  generating,
  hasDrafts,
  onCancel,
  onHatch,
  onRemix,
  onSelect,
  selected
}: DraftGridProps) {
  const { t } = useI18n()
  const copy = t.commandCenter.generatePet
  const landed = Math.min(drafts.length, VARIANT_COUNT)

  // While generating, the grid stays a fixed row of four seats so each arriving
  // draft fills its own slot instead of reflowing the row around it.
  const seats: ({ index: number; dataUri: string } | null)[] = generating
    ? Array.from({ length: VARIANT_COUNT }, (_, seat) => drafts.find(draft => draft.index === seat) ?? null)
    : drafts

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-[length:var(--conversation-caption-font-size)] text-(--ui-text-tertiary)">
        <span className={cn(generating && 'shimmer shimmer-color-primary opacity-40', !generating && 'invisible')}>
          {copy.generating}
        </span>
        <span className="tabular-nums">
          {landed}/{VARIANT_COUNT}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {seats.map((draft, seat) => (
          <DraftCell
            draft={draft}
            generating={generating}
            key={draft ? `draft-${draft.index}` : `slot-${seat}`}
            onRemix={onRemix}
            onSelect={onSelect}
            remixLabel={copy.remix}
            seat={seat}
            selected={selected}
          />
        ))}
      </div>

      {/* The same abort/go-back text link in both states, sitting right under
          the grid; once drafts land the full-width Hatch drops in below it. */}
      <Button className="self-center" onClick={onCancel} size="xs" variant="text">
        {t.common.cancel}
      </Button>
      {hasDrafts && (
        <Button className="w-full" disabled={selected === null} onClick={onHatch}>
          <PawPrint />
          {copy.hatch}
        </Button>
      )}
    </div>
  )
}

/** One preview tile: the draft image, or a bouncing egg while it incubates. */
function DraftCell({ draft, generating, onRemix, onSelect, remixLabel, seat, selected }: DraftCellProps) {
  // A streamed draft becomes selectable the moment it lands — even mid-run — so
  // the user can commit to one without waiting for the rest of the row.
  const isSelected = draft != null && selected === draft.index

  return (
    <div className="group relative aspect-[192/208]">
      <button
        className={cn(
          'absolute inset-0 flex items-center justify-center overflow-hidden',
          selectableCardClass({ active: isSelected, prominent: true })
        )}
        disabled={draft == null}
        onClick={() => draft != null && onSelect(draft.index)}
        type="button"
      >
        {draft != null ? (
          // Hatches into place as each draft streams back.
          <img
            alt=""
            className="pet-reveal size-full object-contain p-1.5"
            draggable={false}
            src={draft.dataUri}
          />
        ) : (
          // Incubating: a creme egg bouncing on its contact shadow.
          <div className="relative z-10 flex flex-col items-center">
            <PixelEggSprite index={seat} mode="bounce" size={48} />
            <span className="pet-egg-shadow pet-egg-shadow--sm" style={{ marginTop: '-0.3rem' }} />
          </div>
        )}
      </button>

      {/* Remix branches a fresh round off this look; revealed on hover/focus. */}
      {draft != null && !generating && (
        <Tip label={remixLabel}>
          <Button
            aria-label={remixLabel}
            className={cn(
              'absolute right-1 top-1 z-20',
              'text-(--ui-text-tertiary) opacity-10 transition',
              'hover:bg-transparent hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100'
            )}
            onClick={event => {
              event.stopPropagation()
              onRemix(draft)
            }}
            size="icon-xs"
            type="button"
            variant="ghost"
          >
            <Codicon name="git-branch" size={12} />
          </Button>
        </Tip>
      )}
    </div>
  )
}
