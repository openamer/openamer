/**
 * The incubation beat of the pet generation flow (Cmd-K → Pets → Generate).
 *
 * `PetEggHatch` stands in for a bare spinner while `pet.hatch` runs: a wobbling
 * egg reads as "something is about to hatch". The reveal celebration itself is
 * the canvas `PetStarShower`. Every motion here is suppressed under
 * `prefers-reduced-motion`.
 */

import { PixelEggSprite } from '@/components/pet/pixel-egg-sprite'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

interface PetEggHatchProps {
  subtitle?: string
  onCancel?: () => void
  cancelLabel?: string
}

/**
 * A slim progress bar. With done/total it is determinate — hatch rows stream one
 * at a time, so the percentage means something. Without them it is
 * indeterminate, because drafts arrive together and any count would simply jump
 * from 0 to 100.
 */
export function PetProgress({ done, total }: { done?: number; total?: number }) {
  const determinate = typeof done === 'number' && typeof total === 'number' && total > 0

  return (
    <Progress
      animated
      aria-label="Hatching progress"
      className="bg-[color-mix(in_srgb,var(--ui-accent)_15%,transparent)]"
      fillClassName="bg-(--ui-accent)"
      indeterminate={!determinate}
      size="sm"
      value={determinate ? done / total : 0}
    />
  )
}

export function PetEggHatch({ subtitle, onCancel, cancelLabel }: PetEggHatchProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="flex flex-col items-center">
        <PixelEggSprite mode="bounce" size={88} />
        {/* The sprite canvas carries transparent space under the artwork, so the
            ground shadow is lifted by roughly a fifth of the egg's size. */}
        <span className="pet-egg-shadow" style={{ marginTop: '-0.55rem' }} />
      </div>

      {subtitle && (
        <p className="shimmer shimmer-color-primary whitespace-nowrap text-center text-[length:var(--conversation-caption-font-size)] leading-snug text-(--ui-text-tertiary)">
          {subtitle}
        </p>
      )}

      {onCancel && (
        <Button onClick={onCancel} size="xs" variant="text">
          {cancelLabel ?? 'Cancel'}
        </Button>
      )}
    </div>
  )
}
