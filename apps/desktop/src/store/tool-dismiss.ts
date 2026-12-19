import { atom, computed, type ReadableAtom } from 'nanostores'

type DismissedToolRows = Record<string, true>

// Tool rows the user has hidden from the thread with a row's dismiss control.
// Hiding is view-only: the tool call itself stays in the stored transcript, the
// row just stops being painted once the turn has settled.
//
// This is deliberately module memory, not localStorage. The thread is
// virtualized, so a row's component unmounts and remounts as it scrolls; local
// component state would forget the click and the row would reappear. Module
// memory survives those remounts for as long as the app runs, while a reload
// brings every row back instead of letting one stray click rewrite history.
export const $dismissedToolRows = atom<DismissedToolRows>({})

// One computed atom per row id. The read happens during render, so the atom is
// memoized: handing out a fresh computed each time would resubscribe the row on
// every frame and defeat the point of the store.
const rowAtoms = new Map<string, ReadableAtom<boolean>>()

export function $toolRowDismissed(id: string): ReadableAtom<boolean> {
  const known = rowAtoms.get(id)

  if (known) {
    return known
  }

  const rowAtom = computed($dismissedToolRows, rows => Boolean(rows[id]))
  rowAtoms.set(id, rowAtom)

  return rowAtom
}

export function dismissToolRow(id: string) {
  // No id means there is nothing to key an entry on; already dismissed means the
  // store is correct as-is and publishing again would only churn subscribers.
  if (!id || $dismissedToolRows.get()[id]) {
    return
  }

  $dismissedToolRows.set({ ...$dismissedToolRows.get(), [id]: true })
}

export function clearDismissedToolRows() {
  if (Object.keys($dismissedToolRows.get()).length === 0) {
    return
  }

  $dismissedToolRows.set({})
}
