import type { RefObject, UIEvent } from 'react'
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'

export interface LineChunk<T> {
  lines: T[]
  start: number
}

export interface TextLineChunk extends LineChunk<string> {
  text: string
}

interface FixedRowWindowOptions {
  overscanRows: number
  rowPx: number
  rowsPerChunk: number
  totalRows: number
}

export interface FixedRowWindow {
  afterRows: number
  beforeRows: number
  endChunk: number
  onScroll: (event: UIEvent<HTMLDivElement>) => void
  scrollerRef: RefObject<HTMLDivElement | null>
  startChunk: number
}

export function chunkLines<T>(lines: T[], perChunk: number): Array<LineChunk<T>> {
  // The whole-array case hands the caller's own array back (not a copy): callers
  // treat chunk identity as a cheap "nothing moved" signal.
  if (lines.length <= perChunk) {
    return [{ lines, start: 0 }]
  }

  const chunks: Array<LineChunk<T>> = []

  for (let start = 0; start < lines.length; start += perChunk) {
    chunks.push({ lines: lines.slice(start, start + perChunk), start })
  }

  return chunks
}

export function chunkTextLines(text: string, perChunk: number): TextLineChunk[] {
  return chunkLines(text.split('\n'), perChunk).map(chunk => ({
    ...chunk,
    text: chunk.lines.join('\n')
  }))
}

/** The four boundaries that decide which chunks mount; nothing else is worth re-rendering for. */
type ChunkWindow = Pick<FixedRowWindow, 'afterRows' | 'beforeRows' | 'endChunk' | 'startChunk'>

/** Row geometry the window math reads. Any change here invalidates a measured window. */
interface RowGeometry {
  overscanRows: number
  rowPx: number
  rowsPerChunk: number
  totalRows: number
}

/** The scroller's two numbers: viewport height and scroll offset. */
interface ScrollMetrics {
  height: number
  scrollTop: number
}

// Before the first layout pass there is no node to measure, so the initial window
// is derived from this assumed viewport height instead of a zero-height one.
const UNMEASURED_VIEWPORT_PX = 800

function readMetrics(node: HTMLDivElement | null): ScrollMetrics {
  return { height: node?.clientHeight || UNMEASURED_VIEWPORT_PX, scrollTop: node?.scrollTop ?? 0 }
}

/**
 * Translate scroll position into the chunk range that must be mounted. Pure and
 * total: it takes plain numbers, so the caller can diff two results instead of
 * trusting a DOM read.
 */
function windowFor(geometry: RowGeometry, metrics: ScrollMetrics): ChunkWindow {
  const { overscanRows, rowPx, rowsPerChunk, totalRows } = geometry
  const firstRow = Math.max(0, Math.floor(metrics.scrollTop / rowPx) - overscanRows)
  const lastRow = Math.min(totalRows, Math.ceil((metrics.scrollTop + metrics.height) / rowPx) + overscanRows)
  const startChunk = Math.floor(firstRow / rowsPerChunk)
  const endChunk = Math.max(startChunk, Math.floor(Math.max(firstRow, lastRow - 1) / rowsPerChunk))

  return {
    afterRows: Math.max(0, totalRows - Math.min(totalRows, (endChunk + 1) * rowsPerChunk)),
    beforeRows: Math.min(totalRows, startChunk * rowsPerChunk),
    endChunk,
    startChunk
  }
}

function sameWindow(a: ChunkWindow, b: ChunkWindow): boolean {
  return (
    a.startChunk === b.startChunk &&
    a.endChunk === b.endChunk &&
    a.beforeRows === b.beforeRows &&
    a.afterRows === b.afterRows
  )
}

export function useFixedRowWindow({
  overscanRows,
  rowPx,
  rowsPerChunk,
  totalRows
}: FixedRowWindowOptions): FixedRowWindow {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<number | null>(null)

  // Identity changes exactly when one of the four numbers does, which is what
  // makes the measure callback and therefore the re-sync effect re-run.
  const geometry = useMemo<RowGeometry>(
    () => ({ overscanRows, rowPx, rowsPerChunk, totalRows }),
    [overscanRows, rowPx, rowsPerChunk, totalRows]
  )

  const measure = useCallback((node: HTMLDivElement | null) => windowFor(geometry, readMetrics(node)), [geometry])

  const [win, setWin] = useState<ChunkWindow>(() => measure(null))

  // Commit only when a boundary moved: scrolling inside the current chunk span is
  // the common case (once per rAF) and must not re-render, so the previous window
  // object is returned by identity and React bails out.
  const commitWindow = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) {
        return
      }

      const next = measure(node)

      setWin(prev => (sameWindow(prev, next) ? prev : next))
    },
    [measure]
  )

  const dropPendingFrame = useCallback(() => {
    if (frameRef.current == null) {
      return
    }

    cancelAnimationFrame(frameRef.current)
    frameRef.current = null
  }, [])

  // Scroll fires far more often than layout changes, so coalesce to one measure
  // per frame and always against the freshest geometry — a burst of scroll events
  // must not queue a burst of measures.
  const onScroll = useCallback(
    (event: UIEvent<HTMLDivElement>) => {
      const node = event.currentTarget

      dropPendingFrame()
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = null
        commitWindow(node)
      })
    },
    [commitWindow, dropPendingFrame]
  )

  // Re-measure on mount, on resize, and whenever the row geometry changes (a new
  // file or diff reaches us as a new `measure` identity).
  useLayoutEffect(() => {
    const node = scrollerRef.current

    if (!node) {
      return
    }

    commitWindow(node)

    if (typeof ResizeObserver === 'undefined') {
      return dropPendingFrame
    }

    const observer = new ResizeObserver(() => commitWindow(node))

    observer.observe(node)

    return () => {
      observer.disconnect()
      dropPendingFrame()
    }
  }, [commitWindow, dropPendingFrame])

  return { ...win, onScroll, scrollerRef }
}
