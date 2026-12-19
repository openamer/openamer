/**
 * Collapses a burst of values into one `apply` call per animation frame, so a
 * pointer drag or a resize cannot force several layouts inside a single frame.
 *
 * `push` keeps only the newest value and arms one animation frame; `finish` is
 * the terminal flush for pointerup / pointercancel — it hands over the last
 * value straight away and cancels a frame still in flight, so the final position
 * is never lost.
 *
 * `null` is the "nothing pending" sentinel, which is why `T` must never be a
 * type that can legitimately be `null`.
 */
export function rafCoalesce<T>(apply: (value: T) => void): { finish: () => void; push: (value: T) => void } {
  let armedFrame: null | number = null
  let latest: null | T = null

  const deliver = () => {
    armedFrame = null

    if (latest !== null) {
      apply(latest)
    }
  }

  return {
    finish() {
      if (armedFrame !== null) {
        cancelAnimationFrame(armedFrame)
        armedFrame = null
      }

      if (latest !== null) {
        apply(latest)
      }
    },
    push(value) {
      latest = value
      armedFrame ??= requestAnimationFrame(deliver)
    }
  }
}
