import { cva, type VariantProps } from 'class-variance-authority'

/**
 * The one source of chrome for form controls outside the composer.
 *
 * `Input`, `Textarea` and `SelectTrigger` all build on this, so the three cannot
 * drift apart: 2.5px corners, 12px text, and size expressed as padding rather
 * than a fixed height. The look itself (surface, border tint, hover, focus glow,
 * invalid state) lives in the `desktop-input-chrome` CSS rule.
 */
export const controlVariants = cva(
  'desktop-input-chrome w-full min-w-0 rounded-[2.5px] border text-xs leading-4 text-foreground outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      size: {
        xs: 'px-2 py-0.5 text-[0.6875rem] leading-4',
        sm: 'px-2 py-1',
        default: 'px-2.5 py-1.5',
        lg: 'px-3 py-2 text-sm leading-5'
      }
    },
    defaultVariants: {
      size: 'default'
    }
  }
)

export type ControlVariantProps = VariantProps<typeof controlVariants>
