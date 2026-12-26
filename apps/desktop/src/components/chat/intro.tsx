import { type CSSProperties, useState } from 'react'

import { useI18n } from '@/i18n'
import type { IntroCopyBlock, IntroPersona } from '@/i18n/types'
import { capitalize, normalize } from '@/lib/text'

/**
 * The greeting is one sentence, so it is resolved rather than composed: look up
 * the block for this personality, unzip it into headline/body pairs, then take
 * one. Both the lookup and the pick are keyed off stable inputs (the personality
 * string and a per-mount seed) so a re-render never swaps the line under the
 * reader's eyes mid-sentence.
 */

/** A headline paired with the body line rendered beneath it. */
type CopyPair = {
  body: string
  headline: string
}

export type IntroProps = {
  personality?: string
  seed?: number
}

// Persona names that mean "none chosen". They collapse onto the neutral block so
// an empty or placeholder personality still gets real copy instead of nothing.
const PERSONALITY_ALIASES = new Set(['', 'default', 'none', 'neutral'])

const WORDMARK = 'OPENAMER'

/** Persona keys are slugs (`warm-helper`); the copy wants them spelled `Warm Helper`. */
function titleize(value: string): string {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map(capitalize)
    .join(' ')
}

/**
 * The block translated for `key`, or `undefined` when no translation defines it —
 * the caller then falls back. `hasOwnProperty` rather than a truthiness test, so
 * an inherited key cannot masquerade as a persona the copy was written for.
 */
function personaBlock(key: string, personas: Record<IntroPersona, IntroCopyBlock>): IntroCopyBlock | undefined {
  return Object.prototype.hasOwnProperty.call(personas, key) ? personas[key as IntroPersona] : undefined
}

/** Fill the `${label}` holes the persona-mode templates leave for the name. */
function withLabel(template: string, label: string): string {
  return template.replaceAll('${label}', label)
}

/**
 * Unzip a translated block into parallel pairs. Headlines and bodies are zipped
 * by index, and a block that ships fewer bodies than headlines repeats the
 * headline rather than rendering a blank line. Passing a `label` switches on
 * persona mode: the name is substituted into both halves.
 */
function expand(block: IntroCopyBlock | undefined, label?: string): CopyPair[] {
  if (!block || block.headlines.length === 0) {
    return []
  }

  return block.headlines.map((headline, index) => {
    const body = block.bodies[index] ?? headline

    return label === undefined
      ? { body, headline }
      : { body: withLabel(body, label), headline: withLabel(headline, label) }
  })
}

/** Seeded pick: the same seed keeps the same line for the life of one mount. */
function pickCopy(copies: CopyPair[], seed: number): CopyPair | undefined {
  return copies[Math.abs(seed) % copies.length]
}

export function Intro({ personality, seed }: IntroProps) {
  const { t } = useI18n()
  const [mountSeed] = useState(() => Math.floor(Math.random() * 100000))

  const intro = t.intro
  const personalityKey = normalize(personality)
  const neutralKey = PERSONALITY_ALIASES.has(personalityKey) ? 'none' : personalityKey

  // Translated lines for this persona, else the neutral block, else the persona-mode
  // templates with the unknown name spelled out — an unrecognised personality must
  // stay visible in the greeting rather than silently degrade to a generic one.
  const translated = expand(personaBlock(neutralKey, intro.personas) ?? intro.fallback)

  const resolved =
    translated.length > 0 ? translated : expand(intro.personaMode, titleize(neutralKey) || titleize('default'))

  const copy = pickCopy(resolved, mountSeed + (seed ?? 0)) ?? {
    headline: WORDMARK,
    body: ''
  }

  return (
    <div
      className="pointer-events-none flex w-full min-w-0 flex-col items-center justify-center px-0.5 py-6 text-center text-muted-foreground sm:px-6 lg:px-8"
      data-slot="aui_intro"
    >
      <div className="w-full min-w-0">
        <p
          aria-label={WORDMARK}
          className="fit-text mx-auto mb-1 w-[calc(100%-1rem)] font-['Inter_Variable'] font-extrabold uppercase leading-[0.9] tracking-[0.08em] text-midground mix-blend-plus-lighter dark:text-foreground/90"
          style={{ '--fit-min': '2.75rem' } as CSSProperties}
        >
          <span>
            <span>{WORDMARK}</span>
          </span>
          <span aria-hidden="true">{WORDMARK}</span>
        </p>

        <p className="m-0 text-center leading-normal tracking-tight">{copy.body}</p>
      </div>
    </div>
  )
}
