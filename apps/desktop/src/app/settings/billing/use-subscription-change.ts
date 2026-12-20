import { useQueryClient } from '@tanstack/react-query'
import { useRef, useState } from 'react'

import type { BillingRefusal } from './api'
import { useBillingApi } from './api'
import type { SubscriptionPreviewResponse } from './types'

export interface DowngradeTarget {
  tierId: string
  tierName: string
}

/**
 * One downgrade attempt is a state machine, and it is modeled as a discriminated
 * union rather than four independent nullables so impossible combinations — a quote
 * AND a refusal, a "ready" with no quote, a schedule that is both in flight and
 * failed — cannot be represented at all. The panel reads exactly one `kind` and never
 * has to cross-check the others.
 */
export type DowngradePhase =
  | { kind: 'previewFailed'; refusal: BillingRefusal }
  | { kind: 'previewing' }
  | { kind: 'ready'; preview: SubscriptionPreviewResponse }
  | { kind: 'scheduleFailed'; preview: SubscriptionPreviewResponse; refusal: BillingRefusal }
  | { kind: 'scheduling'; preview: SubscriptionPreviewResponse }

export interface ActiveDowngrade {
  phase: DowngradePhase
  target: DowngradeTarget
}

type BillingClient = ReturnType<typeof useBillingApi>
type BillingQueries = ReturnType<typeof useQueryClient>

// The two keys move together: the plan card reads `state`, the downgrade panel reads
// `subscription`, so refreshing only one leaves the screen showing two different
// plans.
function refreshBilling(queries: BillingQueries) {
  return Promise.all([
    queries.invalidateQueries({ queryKey: ['billing', 'state'] }),
    queries.invalidateQueries({ queryKey: ['billing', 'subscription'] })
  ])
}

// One chargeless quote round-trip, folded straight into the phase it produces — the
// caller never sees the raw result, only a quotable attempt or a refusal to render.
async function quotePhase(api: BillingClient, target: DowngradeTarget): Promise<DowngradePhase> {
  const result = await api.previewSubscriptionChange(target.tierId)

  return result.ok ? { kind: 'ready', preview: result.data } : { kind: 'previewFailed', refusal: result.refusal }
}

/**
 * The in-app downgrade flow: quote (chargeless preview) → confirm → schedule at period
 * end. Refusals surface through the shared BillingRefusalInline, which drives the
 * step-up for insufficient_scope exactly like the auto-reload save; the user retries
 * by pressing the same button. On a scheduled success it refetches billing +
 * subscription and calls `onScheduled`.
 *
 * The api comes from `useBillingApi`, which DEV fixtures override with a simulated
 * implementation — so this flow has no fixture/simulation awareness of its own.
 */
export function useDowngradeFlow({ onScheduled }: { onScheduled: () => void }) {
  const api = useBillingApi()
  const queries = useQueryClient()
  const [active, setActive] = useState<ActiveDowngrade | null>(null)
  // Every attempt carries a token. A result whose token is no longer current belongs
  // to an attempt the user already abandoned and is dropped instead of painted.
  const attemptRef = useRef(0)
  // A synchronous mutex. In a single tick React has not committed 'scheduling' yet,
  // so two clicks would both pass the phase guard and schedule twice — this ref closes
  // that window. Cleared on every confirm() exit.
  const lockedRef = useRef(false)

  const runQuote = async (target: DowngradeTarget, attempt: number) => {
    const phase = await quotePhase(api, target)

    if (attemptRef.current !== attempt) {
      return
    }

    setActive({ phase, target })
  }

  const begin = (target: DowngradeTarget) => {
    attemptRef.current += 1
    const attempt = attemptRef.current

    setActive({ phase: { kind: 'previewing' }, target })
    void runQuote(target, attempt)
  }

  const retryPreview = () => {
    if (active) {
      begin(active.target)
    }
  }

  const confirm = async () => {
    if (!active || lockedRef.current) {
      return
    }

    // Only a quoted attempt can commit: a fresh quote, or one whose schedule already
    // failed and is being retried against the same quote.
    if (active.phase.kind !== 'ready' && active.phase.kind !== 'scheduleFailed') {
      return
    }

    lockedRef.current = true
    const { target } = active
    const { preview } = active.phase
    attemptRef.current += 1
    const attempt = attemptRef.current

    setActive({ phase: { kind: 'scheduling', preview }, target })

    const result = await api.scheduleSubscriptionChange(target.tierId)
    lockedRef.current = false

    if (attemptRef.current !== attempt) {
      return
    }

    if (!result.ok) {
      // A refusal (e.g. insufficient_scope → step-up) leaves the panel open in
      // scheduleFailed, so the same button becomes a manual "Try again" AFTER the
      // user elevates. Replaying the mutation automatically once step-up succeeds is
      // deliberately avoided — it matches the auto-reload save's manual-retry
      // pattern.
      setActive({ phase: { kind: 'scheduleFailed', preview, refusal: result.refusal }, target })

      return
    }

    await refreshBilling(queries)
    setActive(null)
    onScheduled()
  }

  const cancel = () => {
    attemptRef.current += 1
    setActive(null)
  }

  // True only while the mutating RPC (schedule) is in flight. Callers use it to lock
  // out every other Downgrade tile and Back while one change is committing; the server
  // also 409s overlapping mutations per org, so this is UI honesty rather than the only
  // defense.
  const mutating = active?.phase.kind === 'scheduling'

  return { active, begin, cancel, confirm, mutating, retryPreview }
}

/**
 * The undo for a scheduled downgrade or cancellation: a chargeless
 * `subscription.resume`, with no confirm step, that refetches on success. A refusal
 * (insufficient_scope → step-up) surfaces through `refusal` so the caller renders the
 * same inline notice as the rest of billing. The api — real, or the DEV-fixture
 * simulation — comes from `useBillingApi`.
 */
export function useResumeFlow() {
  const api = useBillingApi()
  const queries = useQueryClient()
  const [busy, setBusy] = useState(false)
  const [refusal, setRefusal] = useState<BillingRefusal | null>(null)
  const runningRef = useRef(false)

  const resume = async () => {
    if (runningRef.current) {
      return
    }

    runningRef.current = true
    setBusy(true)
    setRefusal(null)

    const result = await api.resumeSubscription()

    if (!result.ok) {
      // A refusal unlocks immediately: the user has to be able to retry or step up.
      runningRef.current = false
      setBusy(false)
      setRefusal(result.refusal)

      return
    }

    // Success holds the lock (Undo stays disabled) THROUGH the refetch, so the button
    // never re-enables against the stale, still-pending card.
    await refreshBilling(queries)
    runningRef.current = false
    setBusy(false)
  }

  return { busy, refusal, resume }
}
