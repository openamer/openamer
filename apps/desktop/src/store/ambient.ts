/**
 * Should THIS window play a cross-window ambient cue (turn-end sound, spoken
 * reply)?
 *
 * With N full windows open, every one of them sees the same backend event, so the
 * main process arbitrates the claim (electron/event-dedupe.ts) and exactly one
 * window wins it.
 *
 * Off Electron there is no arbiter, so the answer is yes -- that is the
 * single-window behaviour. A failing bridge gets the same answer on purpose:
 * losing the cue is a lost feature, a rare duplicate is only noise.
 */
export async function ownsAmbientCue(key: string): Promise<boolean> {
  const claim = window.openamerDesktop?.claimAmbientCue

  if (!claim) {
    return true
  }

  try {
    return await claim(key)
  } catch {
    return true
  }
}
