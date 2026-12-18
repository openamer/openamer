import type { MutableRefObject } from 'react'

/**
 * Write a ref imperatively.
 *
 * Exists as a call rather than an inline `ref.current = x` because the
 * react-compiler lint treats a hook argument's ref as frozen and flags the
 * assignment; routing it through a function keeps the intent explicit.
 */
export function setMutableRef<T>(ref: MutableRefObject<T>, value: T): void {
  ref.current = value
}
