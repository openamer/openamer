/** The composer's drop affordance. Fade and dimmed state are declared
 *  together: they are applied as a pair, and splitting them is how the
 *  easing on one ends up out of step with the other. */
const DROP_AFFORDANCE = {
  fade: 'transition-opacity duration-150 ease-out',
  active: 'opacity-60'
} as const

export const COMPOSER_DROP_FADE_CLASS = DROP_AFFORDANCE.fade
export const COMPOSER_DROP_ACTIVE_CLASS = DROP_AFFORDANCE.active
