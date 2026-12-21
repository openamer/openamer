import { normalizeProfileKey } from '@/store/profile'

export interface ProfileGroupSeed {
  id: string
  total: number
}

// ALL-profiles view: the rail builds one group per profile from the LOADED
// rows. A profile whose sessions all sit below the loaded window therefore had
// a known on-disk total but no row — and vanished from the rail entirely
// (measured 20.12.26: ling 10 + work 12 = exactly the gap between the 1272
// grouped rows and the 1294 header total). This returns those profiles so the
// caller can seed an empty group whose header carries the remainder and whose
// "load more" pages that profile in.
export function profileGroupSeeds(
  totals: Record<string, number>,
  loadedProfileKeys: Iterable<string>
): ProfileGroupSeed[] {
  const seen = new Set<string>()

  for (const key of loadedProfileKeys) {
    seen.add(normalizeProfileKey(key))
  }

  const seeds: ProfileGroupSeed[] = []

  for (const [key, total] of Object.entries(totals)) {
    const id = normalizeProfileKey(key)

    if (total > 0 && !seen.has(id)) {
      seen.add(id)
      seeds.push({ id, total })
    }
  }

  return seeds
}
