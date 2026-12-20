// Idea pool behind the new-project dialog: each entry becomes one pill, and a
// pill prefills IDEA.md. Only a random handful of the pool is ever on screen
// (re-drawn on open and by the dice button), which is why the order here is
// deliberately meaningless — nothing reads it.
//
// The pool is authored as positional seeds and projected into objects once.
// Keeping the source data positional makes the wall of copy easy to scan and
// edit; the exported array is still plain `{ emoji, label, idea }` objects, so
// consumers cannot tell the difference.

export interface ProjectIdeaTemplate {
  emoji: string
  label: string
  idea: string
}

type IdeaSeed = readonly [emoji: string, label: string, idea: string]

const IDEA_SEEDS: readonly IdeaSeed[] = [
  [
    '🎮',
    'Game jam',
    'A tiny browser game built in a weekend.\n\n- One core mechanic, juicy feedback\n- No build step — single HTML/JS file\n- Playable in under 60 seconds'
  ],
  [
    '📚',
    'Novel',
    'A novel-in-progress.\n\n- Track chapters, characters, and timeline\n- Daily word-count goal\n- Keep research notes beside the draft'
  ],
  [
    '🤖',
    'Discord bot',
    'A Discord bot for a small community.\n\n- Slash commands + a fun daily ritual\n- Lightweight persistence\n- Deploy somewhere free'
  ],
  [
    '📊',
    'Data viz',
    'An interactive visualization of a dataset I care about.\n\n- Pick the dataset and the one question it answers\n- Clean → chart → annotate\n- Shareable as a single page'
  ],
  [
    '🎨',
    'Generative art',
    'A generative art piece.\n\n- One algorithm, lots of seeds\n- Export high-res stills\n- A gallery of the best outputs'
  ],
  [
    '🍳',
    'Recipe box',
    'A personal recipe collection.\n\n- Searchable by ingredient and mood\n- Scale servings on the fly\n- Auto-build a shopping list'
  ],
  [
    '🧪',
    'Research log',
    'A research notebook for an open question.\n\n- Log experiments, results, and dead ends\n- Cite sources inline\n- Weekly synthesis of what I learned'
  ],
  [
    '💸',
    'Budget tracker',
    'A no-nonsense budget tracker.\n\n- Import transactions, tag them fast\n- Monthly burn vs. plan\n- One chart that tells the truth'
  ],
  [
    '🌱',
    'Habit tracker',
    'A habit tracker that actually sticks.\n\n- A handful of daily checkboxes\n- Streaks without guilt\n- A calm weekly review'
  ],
  [
    '🗺️',
    'Trip planner',
    'A trip planner for an upcoming adventure.\n\n- Day-by-day itinerary\n- Map of pins + notes\n- Packing + budget checklist'
  ],
  [
    '🎵',
    'Music toy',
    'A little music-making toy.\n\n- One instrument or sequencer\n- Web Audio, no installs\n- Record + share a loop'
  ],
  [
    '🧩',
    'Puzzle maker',
    'A generator for a puzzle I love.\n\n- Procedurally make solvable puzzles\n- Difficulty dial\n- Printable + playable'
  ],
  [
    '📝',
    'Digital garden',
    'A digital garden / personal wiki.\n\n- Atomic notes that link to each other\n- Grows over time, never "done"\n- Publish the public ones'
  ],
  [
    '🛰️',
    'API wrapper',
    'A clean wrapper around an API I keep reaching for.\n\n- Typed client + sensible defaults\n- One example per endpoint\n- Publish it'
  ],
  [
    '🏋️',
    'Workout plan',
    'A workout planner / logger.\n\n- Build a weekly split\n- Log sets fast on mobile\n- Track progress over months'
  ],
  [
    '🧠',
    'Flashcards',
    'A spaced-repetition flashcard app.\n\n- Quick card capture\n- Simple SM-2 scheduling\n- A daily review that fits in 5 minutes'
  ],
  [
    '✍️',
    'Screenplay',
    'A short screenplay.\n\n- Logline → beats → scenes\n- Proper format, distraction-free\n- A table read by the end'
  ],
  [
    '🔭',
    'Learn-by-building',
    "A project to learn a thing I've been avoiding.\n\n- Smallest real thing that teaches it\n- Notes on every gotcha\n- A writeup when it works"
  ]
]

export const PROJECT_IDEA_TEMPLATES: ProjectIdeaTemplate[] = IDEA_SEEDS.map(([emoji, label, idea]) => ({
  emoji,
  label,
  idea
}))

/** How many pills the dialog shows unless a caller asks for another count. */
const DEFAULT_IDEA_COUNT = 6

/**
 * A uniformly random subset of the pool, in random order.
 *
 * Partial Fisher–Yates: walk the array from the end and swap each slot with a
 * random earlier one. Every permutation of the pool is equally likely, so the
 * prefix is an unbiased sample — the reason the last `count` items are simply
 * sliced off rather than removed one by one.
 */
export function randomIdeaTemplates(count = DEFAULT_IDEA_COUNT): ProjectIdeaTemplate[] {
  const pool = [...PROJECT_IDEA_TEMPLATES]

  for (let slot = pool.length - 1; slot > 0; slot -= 1) {
    const other = Math.floor(Math.random() * (slot + 1))
    const held = pool[slot]!

    pool[slot] = pool[other]!
    pool[other] = held
  }

  return pool.slice(0, Math.min(count, pool.length))
}
