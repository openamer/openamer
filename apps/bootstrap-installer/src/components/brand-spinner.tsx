import clsx from 'clsx'

/*
 * BrandSpinner — the OpenAmer mark as a loading indicator: a large O with a
 * capital A inside it, and one sweeping arc that says "working".
 *
 * Why not the Fourier-flow curve that the desktop uses? At 18–20 px that curve
 * reads as an anonymous swirl — measured on the update window 2026-12-01, where
 * the same glyph appeared four times and looked like a borrowed mark rather than
 * this project's. The monogram is the one glyph that is unambiguously OpenAmer,
 * and it stays legible down to 16 px because it is two strokes: a ring and an A.
 *
 * The A is drawn as strokes, not as text, so it does not depend on which font
 * happened to load and does not blur at small sizes. The arc sits in its own
 * layer so the A never rotates — a spinning letter looks like a rendering bug,
 * a sweeping ring looks like progress.
 */
export function BrandSpinner({ className, label = 'Working' }: { className?: string; label?: string }) {
  return (
    <span
      aria-label={label}
      className={clsx('relative inline-grid shrink-0 place-items-center text-primary', className)}
      role="status"
    >
      <svg aria-hidden="true" className="size-full" fill="none" viewBox="0 0 32 32">
        {/* the O — open at the top-right where the sweep passes, so the ring and
            the arc read as one mark rather than two circles */}
        <circle cx="16" cy="16" r="13.4" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.5" />
        {/* the A inside it */}
        <path
          d="M16 9.9 L10.3 22.3 M16 9.9 L21.7 22.3 M12.5 18.2 H19.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.3"
        />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full animate-spin motion-reduce:animate-none"
        fill="none"
        viewBox="0 0 32 32"
      >
        <circle
          cx="16"
          cy="16"
          r="13.4"
          stroke="currentColor"
          strokeDasharray="23 61.2"
          strokeLinecap="round"
          strokeWidth="2.5"
        />
      </svg>
    </span>
  )
}
