import { cn } from '@/lib/utils'

/**
 * The OpenAmer O/A monogram as a static, decorative field.
 *
 * Same geometry as `BrandLoader` (ring r=17.8, A `M14.9 32.7 24 13.3 33.1 32.7`,
 * crossbar `M19.4 26.9h9.2`) — the loader animates the mark as it draws, this
 * one holds the finished stroke at rest. It is the app's signature: the window
 * carries the mark even when every other surface is plain transcript.
 *
 * Renders in `currentColor`, so it follows the theme (light and dark) without
 * a token of its own. Callers set size and opacity; keep opacity ≤ 0.05 so it
 * never competes with text contrast.
 */
export function BrandWatermark({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none block overflow-visible', className)}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 48 48"
      {...props}
    >
      <circle cx="24" cy="24" r="17.8" strokeWidth="4.1" />
      <path d="M14.9 32.7 24 13.3 33.1 32.7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.7" />
      <path d="M19.4 26.9h9.2" strokeLinecap="round" strokeWidth="3.7" />
    </svg>
  )
}
