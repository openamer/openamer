/**
 * One visual language for "you may drop here".
 *
 * Every drop target (composer overlays, layout zone markers) imports these
 * strings instead of restyling the same sheet, so the affordance cannot drift
 * between surfaces.
 */

/** A dashed sheet marking the region a drop would land in. */
export const DROP_SHEET_CLASS = 'rounded-2xl border-2 border-dashed'

/** Backdrop blur for the sheet that is live right now; idle outlines stay sharp. */
export const DROP_SHEET_BLUR_CLASS = 'backdrop-blur-[2px] [-webkit-backdrop-filter:blur(2px)]'
