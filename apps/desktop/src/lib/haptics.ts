import type { HapticInput, TriggerOptions } from 'web-haptics'

import { $hapticsMuted } from '@/store/haptics'

/** The app's vocabulary of tactile feedback — one entry per UI moment that
 *  deserves a buzz, so callers name an intent instead of a waveform. */
export type HapticIntent =
  | 'cancel'
  | 'close'
  | 'crisp'
  | 'error'
  | 'open'
  | 'selection'
  | 'streamDone'
  | 'streamStart'
  | 'submit'
  | 'success'
  | 'tap'
  | 'warning'

interface HapticConfig {
  options?: TriggerOptions
  pattern: HapticInput
}

// ── Reusable waveforms ──
// Intents that share a feel share a pattern object, so retuning one of these
// retunes every intent that reuses it (success and streamDone are the same
// three-beat rise by design).

/** Barely-there tick for cursor/selection movement. */
const AIRY_TICK = [{ duration: 16, intensity: 0.52 }]

/** Sharp single click for decisive, "crisp" actions. */
const SHARP_TICK = [{ duration: 10, intensity: 0.92 }]

/** Three-beat rise: done, and it went well. */
const RISING_TRIPLE = [
  { duration: 28, intensity: 0.5 },
  { delay: 42, duration: 30, intensity: 0.68 },
  { delay: 48, duration: 38, intensity: 0.86 }
]

/** Two-beat settle-in, for something arriving on screen. */
const SETTLE_IN = [
  { duration: 18, intensity: 0.42 },
  { delay: 36, duration: 22, intensity: 0.66 }
]

/** Two-beat fall-away, for something leaving. */
const FALL_AWAY = [
  { duration: 22, intensity: 0.58 },
  { delay: 32, duration: 16, intensity: 0.34 }
]

// ── Intent table ──
// Intensity rises with how much the moment matters: a tap whispers, an error
// insists. Delays are gaps *after* the previous pulse, which is how the
// pattern language spaces beats.
const HAPTIC_INTENTS: Record<HapticIntent, HapticConfig> = {
  cancel: {
    pattern: [
      { duration: 34, intensity: 0.72 },
      { delay: 54, duration: 26, intensity: 0.38 }
    ]
  },
  close: { pattern: FALL_AWAY },
  crisp: { pattern: SHARP_TICK },
  error: {
    pattern: [
      { duration: 34, intensity: 0.82 },
      { delay: 42, duration: 34, intensity: 0.72 },
      { delay: 58, duration: 44, intensity: 0.86 }
    ]
  },
  open: { pattern: SETTLE_IN },
  selection: { pattern: AIRY_TICK },
  streamDone: { pattern: RISING_TRIPLE },
  streamStart: { pattern: [{ duration: 10, intensity: 0.32 }] },
  submit: {
    pattern: [
      { duration: 24, intensity: 0.58 },
      { delay: 48, duration: 36, intensity: 0.82 }
    ]
  },
  success: { pattern: RISING_TRIPLE },
  tap: {
    pattern: [
      { duration: 14, intensity: 0.58 },
      { delay: 30, duration: 12, intensity: 0.42 }
    ]
  },
  warning: {
    pattern: [
      { duration: 34, intensity: 0.64 },
      { delay: 84, duration: 42, intensity: 0.5 }
    ]
  }
}

export type HapticTrigger = (input?: HapticInput, options?: TriggerOptions) => Promise<void> | undefined

let registeredTrigger: HapticTrigger | null = null

/** `web-haptics` is only reachable from the platform shell, which registers its
 *  trigger once at boot. Until that happens every call here is a no-op — the
 *  same reason a browser tab with no actuator just feels nothing. */
export function registerHapticTrigger(trigger: HapticTrigger | null) {
  registeredTrigger = trigger
}

// ── Rate limiting ──
// The actuator is shared by the whole app, so a runaway loop (an auth-expiry
// error-toast storm, a reconnect flap) can ask for dozens of haptics a second
// and the trackpad renders that as a frantic "clickity" buzz. A rolling global
// budget caps what any source can achieve; intentional UI haptics are
// human-paced, so real usage never comes near the ceiling.

const FIRE_WINDOW_MS = 1000
const MAX_FIRES_PER_WINDOW = 5

/** Two selection ticks inside this window are one gesture, not two events. */
const SELECTION_DEDUPE_MS = 50

let lastSelectionAt = 0
let recentFires: number[] = []

/** Drops fires that fell out of the window, then admits this one if the budget
 *  allows. Returns false when the caller must stay silent. */
function admitFire(now: number): boolean {
  recentFires = recentFires.filter(firedAt => now - firedAt < FIRE_WINDOW_MS)

  if (recentFires.length >= MAX_FIRES_PER_WINDOW) {
    return false
  }

  recentFires.push(now)

  return true
}

/**
 * Fires the pattern for `intent`, unless haptics are muted, no trigger is
 * registered, the intent's budget is spent, or (for `selection`) the same
 * gesture already ticked moments ago.
 *
 * Trigger failures are swallowed: feedback is decoration, never a control-flow
 * dependency, and an actuator that throws must not surface as a UI error.
 */
export function triggerHaptic(intent: HapticIntent = 'selection') {
  const trigger = registeredTrigger

  if ($hapticsMuted.get() || !trigger) {
    return
  }

  const now = performance.now()

  if (intent === 'selection') {
    if (now - lastSelectionAt < SELECTION_DEDUPE_MS) {
      return
    }

    lastSelectionAt = now
  }

  if (!admitFire(now)) {
    return
  }

  const { options, pattern } = HAPTIC_INTENTS[intent]

  void trigger(pattern, options)?.catch(() => undefined)
}
