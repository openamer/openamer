import type { ReactNode } from 'react'

import { BrandLoader } from '@/components/ui/brand-loader'
import { Check } from '@/lib/icons'

/**
 * The label-plus-icon pair an action button wears while it runs.
 *
 * One component instead of three booleans at every call site: the button says
 * "Create" at rest, "Creating…" while the request is out, "Created" once it
 * lands. `idleIcon` lets a caller keep its own leading glyph for the resting
 * state without duplicating the other two.
 */
export function ActionStatus({
  state,
  idle,
  busy,
  done,
  idleIcon = null
}: {
  state: 'done' | 'idle' | 'saving'
  idle: string
  busy: string
  done: string
  idleIcon?: ReactNode
}) {
  if (state === 'saving') {
    return (
      <>
        <BrandLoader decorative />
        {busy}
      </>
    )
  }

  if (state === 'done') {
    return (
      <>
        <Check />
        {done}
      </>
    )
  }

  return (
    <>
      {idleIcon}
      {idle}
    </>
  )
}
