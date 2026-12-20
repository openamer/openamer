// A stable color per profile, so one profile is recognizable at a glance wherever
// it appears (the sidebar profile rail). The default/root profile stays colorless;
// named profiles derive a hue from their name, which means the same profile always
// shows the same color with nothing persisted anywhere.

const TAG_SATURATION = 68
const TAG_LIGHTNESS = 58
const SWATCH_COUNT = 12

/** Small, stable string digest — spread across the hue circle later. */
function hashString(value: string): number {
  let hash = 0

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0
  }

  return hash
}

/** Normalized profile key, or null when the profile should render neutral. */
function colorableKey(name: null | string | undefined): null | string {
  const key = (name ?? '').trim()

  // `default` is the root profile: it is the baseline, not one of the colored set.
  return !key || key === 'default' ? null : key
}

/** Deterministic hsl() for a named profile, or null for default/empty. */
export function profileColor(name: null | string | undefined): null | string {
  const key = colorableKey(name)

  if (key === null) {
    return null
  }

  return `hsl(${hashString(key) % 360} ${TAG_SATURATION}% ${TAG_LIGHTNESS}%)`
}

/** The color a profile actually shows: a user pick wins, otherwise the derived hue. */
export function resolveProfileColor(name: null | string | undefined, overrides: Record<string, string>): null | string {
  const key = colorableKey(name)

  if (key === null) {
    return null
  }

  return overrides[key] ?? profileColor(key)
}

// Swatches for the rail color picker: evenly spaced hues sharing the deterministic
// palette's saturation and lightness, so a hand-picked color sits alongside a
// derived one without looking foreign.
export const PROFILE_SWATCHES: readonly string[] = Array.from(
  { length: SWATCH_COUNT },
  (_, index) => `hsl(${index * (360 / SWATCH_COUNT)} ${TAG_SATURATION}% ${TAG_LIGHTNESS}%)`
)

// Translucent fill built from a profile color, for tag backgrounds.
export function profileColorSoft(color: string, percent = 16): string {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`
}
