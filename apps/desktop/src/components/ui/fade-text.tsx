import type { ComponentProps, CSSProperties } from 'react'
import { memo, useCallback, useRef, useState } from 'react'

import { useResizeObserver } from '@/hooks/use-resize-observer'
import { cn } from '@/lib/utils'

interface FadeTextProps extends Omit<ComponentProps<'span'>, 'children'> {
  children: React.ReactNode
  /**
   * Width of the fade region on the trailing edge. Accepts any CSS length.
   * Defaults to 3rem so long strings clearly trail off — short enough to
   * preserve readable content, long enough to feel like a deliberate fade
   * rather than a clipped ellipsis.
   */
  fadeWidth?: string
}

/** Fallback trailing-edge fade. */
const DEFAULT_FADE_WIDTH = '3rem'

/** One CSS pixel of slack in the overflow test: fractional layout means text
 *  that fits exactly can still measure a hair wider than its box. */
const OVERFLOW_SLACK_PX = 1

/**
 * Equal when both sides expose the same own keys with the same values.
 *
 * Kept generic rather than style-shaped: the invariant the comparator needs is
 * "same keys, same values", not anything about CSS. A style object merely
 * happens to be the one prop that a parent rebuilds as a fresh literal on
 * nearly every render, which is why identity comparison is useless for it.
 */
function shallowEqual(a: object | undefined, b: object | undefined): boolean {
  if (a === b) {
    return true
  }

  if (!a || !b) {
    return false
  }

  const aKeys = Object.keys(a)

  if (aKeys.length !== Object.keys(b).length) {
    return false
  }

  const aRecord = a as Record<string, unknown>
  const bRecord = b as Record<string, unknown>

  return aKeys.every(key => aRecord[key] === bRecord[key])
}

/**
 * The trailing-edge mask. Expressed as a mask rather than an overlay gradient
 * because a mask composites against whatever the parent already painted: the
 * caller never has to hand over the surface colour, and there is no pseudo
 * element that can fall out of sync with it.
 */
function fadeMask(fadeWidth: string): CSSProperties {
  // Chromium still resolves the prefixed form, so both properties carry the
  // same gradient instead of relying on one alias.
  const gradient = `linear-gradient(to right, black calc(100% - ${fadeWidth}), transparent)`

  return { maskImage: gradient, WebkitMaskImage: gradient }
}

/**
 * Single-line text that fades out instead of truncating with an ellipsis.
 *
 * The mask is applied only while the text actually overflows, so a short string
 * stays plain text rather than carrying a gradient on its tail.
 *
 * Layout reads (`el.scrollWidth`) force a reflow. Measuring once per parent
 * render would mean one reflow per streaming token, so measurement is driven by
 * the ResizeObserver — real size changes only, never a `children` change.
 */
function FadeTextImpl({ children, className, fadeWidth = DEFAULT_FADE_WIDTH, style, ...rest }: FadeTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [overflowing, setOverflowing] = useState(false)

  const measureOverflow = useCallback((entries: readonly ResizeObserverEntry[]) => {
    const el = ref.current

    if (!el) {
      return
    }

    // Prefer the entry's content width, which the observer already computed.
    // scrollWidth is not part of the entry and can only be read off the
    // element, but under ResizeObserver timing layout is clean so it is cheap.
    const boxWidth = entries.find(entry => entry.target === el)?.contentRect?.width ?? el.clientWidth

    // setState compares by value, so repeated observer fires that reach the
    // same verdict cost no render.
    setOverflowing(el.scrollWidth - boxWidth > OVERFLOW_SLACK_PX)
  }, [])

  useResizeObserver(measureOverflow, ref)

  const maskStyle: CSSProperties = overflowing ? { ...fadeMask(fadeWidth), ...style } : (style ?? {})

  return (
    <span
      {...rest}
      className={cn('block min-w-0 max-w-full overflow-hidden whitespace-nowrap', className)}
      ref={ref}
      style={maskStyle}
    >
      {children}
    </span>
  )
}

/** Props whose identity alone answers "would this render differently?". */
const IDENTITY_PROPS = ['className', 'fadeWidth', 'children'] as const

/**
 * Memo comparator. `children` is compared by identity: a new JSX node is a real
 * change, and the common case — a scalar string — survives parent re-renders
 * untouched. `style` is the exception that needs its own comparison, because
 * parents rebuild it constantly and only its keys are meaningful.
 */
function sameRender(prev: FadeTextProps, next: FadeTextProps): boolean {
  if (!IDENTITY_PROPS.every(prop => prev[prop] === next[prop])) {
    return false
  }

  return shallowEqual(prev.style, next.style)
}

export const FadeText = memo(FadeTextImpl, sameRender)
