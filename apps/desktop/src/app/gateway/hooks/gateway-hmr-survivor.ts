// The primary gateway socket has to outlive a Vite HMR pass: otherwise every
// save while editing UI drops the live agent session. So the socket is parked on
// dispose and re-adopted when the module comes back. The slot lives on
// globalThis under a process-stable Symbol, and this module self-accepts, which
// is what keeps its own reload from wiping the cache it manages. Production
// strips import.meta.hot, leaving the unmount path byte-for-byte unchanged.

import type { OpenAmerConnection } from '@/global'
import type { OpenAmerGateway } from '@/openamer'

export interface GatewaySurvivor {
  gateway: OpenAmerGateway
  profile: string
  connection: OpenAmerConnection | null
}

// Keyed by Symbol.for (not Symbol) so every import instance in this process —
// including the one created after a hot reload — resolves the same slot.
const SURVIVOR_KEY = Symbol.for('openamer.desktop.gatewaySurvivor')

interface SurvivorGlobal {
  [SURVIVOR_KEY]?: GatewaySurvivor | null
}

/** globalThis viewed as the one-slot store. */
function survivorSlot(): SurvivorGlobal {
  return globalThis as unknown as SurvivorGlobal
}

/** Park the live gateway so the next module instance can re-adopt it. */
export function stashGatewaySurvivor(survivor: GatewaySurvivor): void {
  survivorSlot()[SURVIVOR_KEY] = survivor
}

/**
 * Take the parked gateway, if any. Single-shot: reading clears the slot.
 *
 * A socket that died while parked (backend restarted between two edits) is
 * still returned — the slot is not in a position to know whether the session is
 * worth resuming, so the caller decides with `survivorIsStale`: adopt it, or
 * close it and boot fresh.
 */
export function takeGatewaySurvivor(): GatewaySurvivor | null {
  const store = survivorSlot()
  const parked = store[SURVIVOR_KEY] ?? null
  store[SURVIVOR_KEY] = null

  return parked
}

/**
 * A parked survivor whose socket is neither open nor still handshaking — the
 * caller should discard it instead of adopting it.
 */
export function survivorIsStale(survivor: GatewaySurvivor): boolean {
  const state = survivor.gateway.connectionState

  return state !== 'open' && state !== 'connecting'
}

// Self-accept so editing THIS module does not blow away the cache it owns.
if (import.meta.hot) {
  import.meta.hot.accept()
}
