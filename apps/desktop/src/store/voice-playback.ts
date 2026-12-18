import { atom } from 'nanostores'

/** Which feature asked for playback. */
export type VoicePlaybackSource = 'read-aloud' | 'voice-conversation'

/** Where the player currently is in its lifecycle. */
export type VoicePlaybackStatus = 'idle' | 'preparing' | 'speaking'

export interface VoicePlaybackState {
  audioElement: HTMLAudioElement | null
  messageId: string | null
  /** Monotonic counter. A late `ended` from an older clip must not stop a newer
   *  one, so callers compare sequences instead of assuming ordering. */
  sequence: number
  source: VoicePlaybackSource | null
  status: VoicePlaybackStatus
}

/** One atom for the whole state: the fields only mean anything together. */
export const $voicePlayback = atom<VoicePlaybackState>({
  audioElement: null,
  messageId: null,
  sequence: 0,
  source: null,
  status: 'idle'
})

/** Replace the state wholesale -- every transition changes several fields at
 *  once, so a partial update would be a lie about the player. */
export function setVoicePlaybackState(next: VoicePlaybackState): void {
  $voicePlayback.set(next)
}
