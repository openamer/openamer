'use client'

import DOMPurify from 'dompurify'
import { useMemo } from 'react'

import type { RichFenceProps } from './types'

/**
 * The svg profile keeps shapes and filters and drops everything that can act:
 * scripts, event handler attributes and foreignObject. Model output is not
 * trusted, so the markup is sanitised before it reaches the DOM.
 */
const SVG_PROFILE = { USE_PROFILES: { svg: true, svgFilters: true } } as const

/** Large intrinsic SVGs scale down instead of filling the column. */
const FRAME_CLASS =
  'my-2 [&_svg]:block [&_svg]:h-auto [&_svg]:w-auto [&_svg]:max-h-[33dvh] [&_svg]:max-w-full'

// Lazy chunk (pulls in DOMPurify) behind a ```svg fence.
export default function SvgRenderer({ code }: RichFenceProps) {
  const markup = useMemo(() => DOMPurify.sanitize(code, SVG_PROFILE), [code])

  return markup.trim() === '' ? null : <div className={FRAME_CLASS} dangerouslySetInnerHTML={{ __html: markup }} />
}
