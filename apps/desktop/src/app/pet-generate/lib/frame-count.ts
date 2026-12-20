import { type PetInfo } from '@/store/pet'

// Sprite sheets name their rows inconsistently: directional walk rows and the
// "-ing" aliases are the same animation as a base state. Each row that is not
// already a base state points at the state whose frame count describes it.
const ROW_ALIASES: Record<string, string> = {
  idle: 'idle',
  wave: 'wave',
  waving: 'wave',
  jump: 'jump',
  jumping: 'jump',
  run: 'run',
  running: 'run',
  'running-right': 'run',
  'running-left': 'run',
  failed: 'failed',
  review: 'review',
  waiting: 'waiting'
}

// Resolve the frame count for one sheet row, narrowing at every step: a count
// recorded for the concrete row, then one filed under the row name, then the
// count of the state the row aliases, then the sheet-wide default. A sheet that
// carries none of these plays no frames, hence 0 rather than undefined.
export function frameCountForRow(pet: PetInfo, row: string): number {
  const alias = ROW_ALIASES[row]

  return (
    pet.framesByRow?.[row] ??
    pet.framesByState?.[row] ??
    (alias ? pet.framesByState?.[alias] : undefined) ??
    pet.framesPerState ??
    0
  )
}
