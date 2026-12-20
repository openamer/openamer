import { atom } from 'nanostores'

import type { Contribution } from './types'

/** Bumped on every registry mutation. This is the reactive handle for non-React
 *  consumers (nanostores `computed`s, memo deps) that read `registry.getArea`
 *  imperatively; React trees should keep using `useContributions`. */
export const $registryVersion = atom(0)

type Listener = () => void

/** Shared value for "this area has nothing" — one frozen instance, so two empty
 *  areas compare equal and no render is triggered by a fresh `[]`. */
const EMPTY: readonly Contribution[] = Object.freeze([])

/**
 * The single registry every UI area reads from, keyed by namespaced area id
 * (`statusBar.right`, `rightColumn.panel`, `capabilities.detail.actions`, …) so the
 * same primitive resolves at any depth of the recursive Area graph.
 *
 * Snapshots are cached per area and dropped only on mutation, which keeps the
 * returned value referentially stable for `useSyncExternalStore` — an unstable
 * snapshot is an infinite render loop.
 *
 * Invalidation is AREA-SCOPED: mutating one area clears that area's snapshot and
 * wakes only that area's subscribers, so registering a status-bar item can never
 * re-render a titlebar slot or any other unrelated area. `registerMany` /
 * `removeMany` collapse a batch into one notification per touched area. The global
 * channel (`subscribe`) still fires on every mutation, for engines that react to
 * any change at all (pane adoption).
 *
 * One consequence worth knowing: because cache invalidation is mutation-driven, a
 * `when()` that starts returning a different answer without a register/remove will
 * not re-resolve by itself. No current surface uses a dynamic `when`; if one ever
 * does, it needs a mutation to accompany the flip.
 */
class ContributionRegistry {
  /** Raw entries per area, in insertion order (ordering happens on resolve). */
  private entries = new Map<string, Contribution[]>()
  /** Resolved per-area snapshots; a miss means "recompute". */
  private cache = new Map<string, readonly Contribution[]>()
  private areaSubscribers = new Map<string, Set<Listener>>()
  private anySubscribers = new Set<Listener>()

  /** Register one contribution. Returns a disposer that removes it. */
  register = (contribution: Contribution): (() => void) => this.registerMany([contribution])

  /** Register several at once. Returns a disposer that removes all of them.
   *  A batch touches each affected area exactly once — no per-item churn. */
  registerMany = (contributions: Contribution[]): (() => void) => {
    for (const contribution of contributions) {
      this.store(contribution)
    }

    this.notifyChanged(contributions.map(contribution => contribution.area))

    return () => this.removeMany(contributions.map(contribution => ({ area: contribution.area, id: contribution.id })))
  }

  /** Resolved, sorted, filtered entries for an area. Stable ref until mutated. */
  getArea = (area: string): readonly Contribution[] => {
    const cached = this.cache.get(area)

    if (cached) {
      return cached
    }

    const resolved = this.resolve(area)

    this.cache.set(area, resolved)

    return resolved
  }

  /** Subscribe to ANY registry mutation — for engines that react to every change,
   *  e.g. pane adoption. React trees should prefer `subscribeArea`. */
  subscribe = (fn: Listener): (() => void) => {
    this.anySubscribers.add(fn)

    return () => {
      this.anySubscribers.delete(fn)
    }
  }

  /** Subscribe to mutations of ONE area — the leaf-level channel behind
   *  `useContributions`, so a slot re-renders only for its own area. */
  subscribeArea = (area: string, fn: Listener): (() => void) => {
    const subscribers = this.areaSubscribers.get(area) ?? new Set<Listener>()

    subscribers.add(fn)
    this.areaSubscribers.set(area, subscribers)

    return () => {
      subscribers.delete(fn)

      if (subscribers.size === 0) {
        this.areaSubscribers.delete(area)
      }
    }
  }

  /** Applies the display rules for an area: enabled, `when`-passing, in `order`. */
  private resolve(area: string): readonly Contribution[] {
    const entries = this.entries.get(area)

    if (!entries || entries.length === 0) {
      return EMPTY
    }

    return entries
      .filter(entry => entry.enabled !== false && (entry.when ? entry.when() : true))
      .sort((left, right) => (left.order ?? 0) - (right.order ?? 0))
  }

  private removeMany(entries: { area: string; id: string }[]) {
    const touched: string[] = []

    for (const entry of entries) {
      if (this.drop(entry.area, entry.id)) {
        touched.push(entry.area)
      }
    }

    if (touched.length) {
      this.notifyChanged(touched)
    }
  }

  /** Inserts or replaces an entry without notifying — batching is the caller's job. */
  private store(contribution: Contribution) {
    const existing = this.entries.get(contribution.area) ?? []

    this.entries.set(contribution.area, [...existing.filter(entry => entry.id !== contribution.id), contribution])
  }

  /** Removes an entry without notifying. Reports whether it was there, so a
   *  disposer that runs twice cannot fire a spurious invalidation. */
  private drop(area: string, id: string): boolean {
    const existing = this.entries.get(area)

    if (!existing) {
      return false
    }

    const remaining = existing.filter(entry => entry.id !== id)

    if (remaining.length === existing.length) {
      return false
    }

    if (remaining.length) {
      this.entries.set(area, remaining)
    } else {
      this.entries.delete(area)
    }

    return true
  }

  /** Clears the snapshots of the touched areas, wakes their subscribers, then the
   *  global channel once for the whole batch, then bumps the version atom. */
  private notifyChanged(areas: readonly string[]) {
    for (const area of new Set(areas)) {
      this.cache.delete(area)

      const subscribers = this.areaSubscribers.get(area)

      if (subscribers) {
        subscribers.forEach(listener => listener())
      }
    }

    this.anySubscribers.forEach(listener => listener())
    $registryVersion.set($registryVersion.get() + 1)
  }
}

export const registry = new ContributionRegistry()
