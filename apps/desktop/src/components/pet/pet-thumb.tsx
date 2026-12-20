import { useEffect, useRef, useState } from 'react'

import { PawPrint } from '@/lib/icons'

// petdex frames all share one 192×208 grid, so a thumb box just preserves that
// aspect ratio at whatever width the caller asks for.
const FRAME_WIDTH = 192
const FRAME_HEIGHT = 208
const DEFAULT_WIDTH = 40

export type PetThumbLoader = (slug: string, url?: string) => Promise<string | null>

/**
 * Idle-frame preview for a single pet. The backend crops and caches the frame
 * and hands it back as a same-origin data URI (`pet.thumb`); a direct
 * `<img src=cdn>` would trip the renderer CSP and the R2 hotlink rules instead.
 */
export function PetThumb({
  slug,
  url,
  alt,
  load,
  size = DEFAULT_WIDTH
}: {
  slug: string
  url?: string
  alt: string
  load: PetThumbLoader
  /** Width in px; height follows the petdex frame aspect. */
  size?: number
}) {
  const [src, setSrc] = useState<string | null>(null)
  const boxRef = useRef<HTMLSpanElement | null>(null)
  const height = Math.round((size * FRAME_HEIGHT) / FRAME_WIDTH)

  useEffect(() => {
    const box = boxRef.current

    // Nothing to observe once the frame is in, or while the box is unmounted.
    if (!box || src) {
      return
    }

    // Fetch a little before the thumb is on screen so a long gallery fills in as
    // the user scrolls instead of firing one request per pet when it opens.
    const observer = new IntersectionObserver(
      entries => {
        if (!entries.some(entry => entry.isIntersecting)) {
          return
        }

        observer.disconnect()
        void load(slug, url).then(uri => {
          if (uri) {
            setSrc(uri)
          }
        })
      },
      { rootMargin: '120px' }
    )

    observer.observe(box)

    return () => observer.disconnect()
  }, [slug, url, src, load])

  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden rounded-md bg-(--ui-bg-tertiary) text-(--ui-text-tertiary)"
      ref={boxRef}
      style={{ height, width: size }}
    >
      {src ? (
        <img
          alt={alt}
          aria-hidden
          className="pointer-events-none size-full object-contain"
          src={src}
          style={{ imageRendering: 'pixelated' }}
        />
      ) : (
        <PawPrint className="size-4" />
      )}
    </span>
  )
}
