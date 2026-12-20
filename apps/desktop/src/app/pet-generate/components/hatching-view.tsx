import { PetEggHatch } from '@/components/pet/pet-egg-hatch'
import { useI18n } from '@/i18n'
import { cancelHatch, type PetHatchStage } from '@/store/pet-generate'

interface HatchingViewProps {
  stage: PetHatchStage | null
}

/** The slice of the copy deck this screen needs. */
interface HatchCopy {
  hatchingSub: string
  hatchComposing: string
  hatchSaving: string
  hatchRow: (state: string, done: number, total: number) => string
}

/**
 * The subtitle for the current phase: the per-row counter while generating, then
 * "composing", then "saving".
 *
 * Kept out of the JSX because each phase reads a different field and the
 * no-stage fallback is a different string again -- nested inline, the three cases
 * are unreadable at a glance.
 */
function subtitleFor(stage: PetHatchStage | null, copy: HatchCopy): string {
  if (!stage) {
    return copy.hatchingSub
  }

  if (stage.phase === 'row') {
    return copy.hatchRow(stage.state ?? '', stage.done ?? 0, stage.total ?? 0)
  }

  return stage.phase === 'compose' ? copy.hatchComposing : copy.hatchSaving
}

/** The hatch progress screen: a beating egg whose subtitle tracks the phase. */
export function HatchingView({ stage }: HatchingViewProps) {
  const { t } = useI18n()

  return (
    <PetEggHatch
      cancelLabel={t.common.cancel}
      onCancel={cancelHatch}
      subtitle={subtitleFor(stage, t.commandCenter.generatePet)}
    />
  )
}
