import { type Codec, Codecs, persistentAtom } from '@/lib/persisted'

// Consent gate for third-party inline embeds. Showing an embed already makes the
// request happen — IP, referrer and any cookies go to a host the user never
// opened — so nothing loads until either this one embed is allowed once or the
// whole provider has been allowed for good.
//
// All of this lives in the renderer, unlike tool approvals which the gateway also
// knows about: the request is made by this window, so the decision is this
// window's, and it must not leak into the shared config.yaml of the profile.
export type EmbedMode = 'always' | 'ask' | 'off'

const MODE_KEY = 'openamer.desktop.embed-mode'
const ALLOWED_KEY = 'openamer.desktop.embed-allowed'

const KNOWN_MODES: readonly EmbedMode[] = ['always', 'ask', 'off']

const modeCodec: Codec<EmbedMode> = {
  // A stored value from an older build or an edited localStorage should degrade
  // to the conservative default rather than throw or trust itself.
  decode: raw => (KNOWN_MODES.includes(raw as EmbedMode) ? (raw as EmbedMode) : 'ask'),
  encode: value => value
}

/** Global default: ask (placeholder first), always (load inline), off (plain link). */
export const $embedMode = persistentAtom<EmbedMode>(MODE_KEY, 'ask', modeCodec)
/** Provider slugs holding a standing "always allow" (e.g. `youtube`, `twitter`). */
export const $embedAllowed = persistentAtom<string[]>(ALLOWED_KEY, [], Codecs.stringArray)

/** Grant one provider a standing consent, if it does not already have one. */
export function allowProvider(provider: string) {
  const allowed = $embedAllowed.get()

  if (allowed.includes(provider)) {
    return
  }

  $embedAllowed.set([...allowed, provider])
}

export function setEmbedMode(mode: EmbedMode) {
  $embedMode.set(mode)
}

export function clearEmbedAllowed() {
  $embedAllowed.set([])
}
