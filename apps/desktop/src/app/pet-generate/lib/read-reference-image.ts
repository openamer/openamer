// Guard against handing a multi-hundred-megabyte photo to the decoder: the
// reference image is only ever downscaled, so an absurd input is a mistake.
const DEFAULT_MAX_INPUT_BYTES = 16 * 1024 * 1024

function decodeImage(url: string): Promise<HTMLImageElement> {
  const img = new Image()

  return new Promise((resolve, reject) => {
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('unreadable image'))
    img.src = url
  })
}

// Read an image file as a downscaled PNG data URL.
//
// The decode goes through an object URL rather than readAsDataURL on purpose: the
// data-URL route would first inflate the whole file into a base64 string, and the
// image is scaled down for generation anyway, so that memory would be wasted.
export async function readReferenceImage(
  file: File,
  max = 1024,
  maxInputBytes = DEFAULT_MAX_INPUT_BYTES
): Promise<string> {
  if (file.size > maxInputBytes) {
    throw new Error('reference image too large')
  }

  const objectUrl = URL.createObjectURL(file)

  try {
    const img = await decodeImage(objectUrl)

    // Downscale only: never upscale a small image past its own pixels.
    const scale = Math.min(1, max / Math.max(img.width, img.height))
    const width = Math.max(1, Math.round(img.width * scale))
    const height = Math.max(1, Math.round(img.height * scale))

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height

    const ctx = canvas.getContext('2d')

    if (!ctx) {
      throw new Error('could not create canvas context')
    }

    ctx.drawImage(img, 0, 0, width, height)

    return canvas.toDataURL('image/png')
  } finally {
    // Released even when decoding or drawing throws, otherwise the blob stays
    // pinned for the page's lifetime.
    URL.revokeObjectURL(objectUrl)
  }
}
