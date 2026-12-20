import { Button } from '@/components/ui/button'

interface EmptyHintProps {
  onExample: (prompt: string) => void
}

/**
 * Seed prompts for an empty pet generator.
 *
 * Deliberately specific: a concrete subject ("bubble-tea otter") yields a better pet
 * than a category word, which is the advice the generator itself gives. Six short
 * chips wrap into two tight rows inside the capped width.
 */
const EXAMPLE_PROMPTS = [
  'bubble-tea otter',
  'sock elf',
  'pixel dragon',
  'office cat',
  'neon axolotl',
  'moss golem'
]

/** The chip row's container: capped so the chips form one centred cluster. */
const CLUSTER = 'flex max-w-[300px] flex-wrap place-content-center place-items-center gap-2'

/** A chip: full text, no fixed height, fully rounded. */
const CHIP = 'h-auto w-fit rounded-full font-normal'

export function EmptyHint({ onExample }: EmptyHintProps) {
  return (
    <div className={CLUSTER}>
      {EXAMPLE_PROMPTS.map(example => (
        <Button
          className={CHIP}
          key={example}
          onClick={() => onExample(`a ${example}`)}
          size="xs"
          variant="outline"
        >
          {example}
        </Button>
      ))}
    </div>
  )
}
