// ── Loadout share codes ───────────────────────────────────────────────────────
//
// A shareable "loadout" (a saved skill set, a map code, an ability build) is
// packed as *bits and small indices*, never JSON: fields are fixed-width, string
// tables are interned, and the body is DEFLATE-compressed. The compressed body is
// then framed — one version byte and a 16-bit checksum — and encoded as
// clipboard-safe base64url behind a namespacing prefix.
//
// Domain code owns only the body schema, expressed as `write`/`read` over
// BitWriter/BitReader. Everything a share code has to get right regardless of
// domain (framing, integrity, compression, whitespace tolerance, typed errors)
// lives in `createLoadout`, so a new shareable thing is a new schema — not a new
// serialization format.

import { deflateSync, inflateSync } from 'fflate'

import { capitalize } from '@/lib/text'

/** One byte of packed output. */
const BITS_PER_BYTE = 8

/** Payload bits per varint group; the eighth bit says "another group follows". */
const VARINT_GROUP_BITS = 7

const VARINT_RADIX = 2 ** VARINT_GROUP_BITS
const VARINT_MASK = VARINT_RADIX - 1

const VERSION_BITS = 8
const CHECKSUM_BITS = 16

/** Version byte + checksum, both written before the compressed body. */
const HEAD_BYTES = 3

const DEFLATE_LEVEL = 9

const WHITESPACE_RE = /\s+/g

/**
 * Packs `bits` into bytes in stream order: the first bit taken is the
 * least-significant bit of the first byte. Fixed-width fields therefore occupy
 * contiguous low bits, and a 7-bit varint group stays readable across a byte
 * boundary without any shifting dance at the call site.
 */
function packBits(bits: readonly number[]): Uint8Array {
  const bytes = new Uint8Array(Math.ceil(bits.length / BITS_PER_BYTE))

  for (let at = 0; at < bits.length; at += 1) {
    if (bits[at]) {
      bytes[at >> 3]! |= 1 << (at & (BITS_PER_BYTE - 1))
    }
  }

  return bytes
}

export class BitWriter {
  private readonly bits: number[] = []

  bit(v: 0 | 1 | boolean): void {
    this.bits.push(v ? 1 : 0)
  }

  /** Writes `width` bits of `value`, least-significant first. Values larger than
   *  the field are truncated to `width`. */
  uint(value: number, width: number): void {
    let rest = value >>> 0

    for (let written = 0; written < width; written += 1) {
      this.bits.push(rest & 1)
      rest >>>= 1
    }
  }

  /** LEB128-style length/ordinal: 7 payload bits per group, and the continuation
   *  bit travels *ahead* of its group so a reader knows to keep going. */
  varint(value: number): void {
    let rest = Math.max(0, Math.floor(value))
    let continues = true

    while (continues) {
      const group = rest & VARINT_MASK
      rest = Math.floor(rest / VARINT_RADIX)
      continues = rest > 0

      this.bit(continues ? 1 : 0)
      this.uint(group, VARINT_GROUP_BITS)
    }
  }

  /** UTF-8 string, length-prefixed so the reader knows where it ends. */
  str(s: string): void {
    const bytes = new TextEncoder().encode(s)

    this.varint(bytes.length)

    for (const byte of bytes) {
      this.uint(byte, BITS_PER_BYTE)
    }
  }

  bytes(): Uint8Array {
    return packBits(this.bits)
  }
}

export class BitReader {
  private pos = 0

  constructor(private readonly buf: Uint8Array) {}

  bit(): number {
    if (this.pos >= this.buf.length * BITS_PER_BYTE) {
      throw new RangeError('loadout truncated')
    }

    const at = this.pos
    this.pos += 1

    return (this.buf[at >> 3]! >> (at & (BITS_PER_BYTE - 1))) & 1
  }

  uint(width: number): number {
    let value = 0

    for (let read = 0; read < width; read += 1) {
      value |= this.bit() << read
    }

    return value >>> 0
  }

  varint(): number {
    let value = 0
    let shift = 0

    for (;;) {
      const continues = this.bit()

      value += this.uint(VARINT_GROUP_BITS) * 2 ** shift
      shift += VARINT_GROUP_BITS

      if (!continues) {
        return value
      }
    }
  }

  str(): string {
    const length = this.varint()
    const bytes = new Uint8Array(length)

    for (let at = 0; at < length; at += 1) {
      bytes[at] = this.uint(BITS_PER_BYTE)
    }

    return new TextDecoder().decode(bytes)
  }
}

/**
 * String table. Repeated labels and categories are interned to a varint ordinal,
 * so a hundred records sharing thirty labels cost a hundred small ids instead of
 * a hundred strings; DEFLATE then squeezes the table itself.
 */
export class Dict {
  private readonly ordinals = new Map<string, number>()

  readonly list: string[] = []

  id(s: string): number {
    const known = this.ordinals.get(s)

    if (known !== undefined) {
      return known
    }

    const ordinal = this.list.length

    this.ordinals.set(s, ordinal)
    this.list.push(s)

    return ordinal
  }
}

/** Position of `value` in a fixed enum table. An unknown value decodes to slot 0
 *  (the table's default) instead of throwing — an old code must not fail to open
 *  just because a newer build removed a member. */
export const idxOf = <T extends readonly string[]>(table: T, value: string): number => {
  const at = table.indexOf(value as T[number])

  return at < 0 ? 0 : at
}

/** Bits needed to address `n` items positionally. Never zero: a table with one
 *  entry still spends a bit, which keeps the schema width-stable as it grows. */
export const indexBits = (n: number): number => (n <= 1 ? 1 : Math.ceil(Math.log2(n)))

/** Raw bytes → URL-safe base64 with the `=` padding removed. Both the URL and the
 *  clipboard care about `+`, `/` and `=`. */
function encodeBase64Url(buf: Uint8Array): string {
  let binary = ''

  for (const byte of buf) {
    binary += String.fromCharCode(byte)
  }

  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function decodeBase64Url(code: string): Uint8Array {
  const standard = code.replace(/-/g, '+').replace(/_/g, '/')
  const padding = (4 - (standard.length % 4)) % 4
  const binary = atob(standard + '='.repeat(padding))
  const out = new Uint8Array(binary.length)

  for (let at = 0; at < binary.length; at += 1) {
    out[at] = binary.charCodeAt(at)
  }

  return out
}

/**
 * FNV-1a over the body, truncated to 16 bits.
 *
 * This is a corruption gate, not a signature: it turns a truncated paste or a
 * mangled character into "this code is damaged" instead of a half-readable
 * loadout. It is not a defence against a code someone deliberately rewrote.
 */
function fnv1a16(buf: Uint8Array): number {
  let hash = 0x811c9dc5

  for (const byte of buf) {
    hash ^= byte
    hash = Math.imul(hash, 0x01000193)
  }

  return (hash >>> 0) & 0xffff
}

/** Appends `tail` after `head` in one buffer (the framed code is written in one
 *  pass so no intermediate string ever holds the body). */
function concatBytes(head: Uint8Array, tail: Uint8Array): Uint8Array {
  const merged = new Uint8Array(head.length + tail.length)

  merged.set(head, 0)
  merged.set(tail, head.length)

  return merged
}

export class LoadoutError extends Error {}

export interface Loadout<T> {
  decode(code: string): T
  encode(value: T): string
}

export interface LoadoutSpec<T> {
  /** Namespacing prefix the code starts with, e.g. 'HML'. */
  prefix: string
  /** Bumped whenever the body schema changes incompatibly. */
  version: number
  /** Write the domain body; framing/compression/checksum are added around it. */
  write: (w: BitWriter, value: T) => void
  /** Read the domain body back. May throw — it's wrapped as a LoadoutError. */
  read: (r: BitReader) => T
  /** Noun for user-facing error messages, e.g. 'map code'. Default: 'code'. */
  noun?: string
  /** Error subclass to throw, so callers can `instanceof` their own type. */
  error?: new (message: string) => LoadoutError
}

/**
 * Builds an encode/decode pair for one domain type.
 *
 * The two directions are written as small named steps rather than one long
 * function each, because decoding is where share codes go wrong and each failure
 * has to produce the right sentence: not-a-code, too-short, wrong-version,
 * corrupted, malformed body.
 */
export function createLoadout<T>(spec: LoadoutSpec<T>): Loadout<T> {
  const Err = spec.error ?? LoadoutError
  const noun = spec.noun ?? 'code'
  const Noun = capitalize(noun)

  const notACode = () => new Err(`That doesn't look like a ${noun}.`)

  /** Version byte + checksum, both ahead of the compressed body. */
  const frame = (payload: Uint8Array): Uint8Array => {
    const head = new BitWriter()

    head.uint(spec.version, VERSION_BITS)
    head.uint(fnv1a16(payload), CHECKSUM_BITS)

    return concatBytes(head.bytes(), payload)
  }

  /** base64url → verified body bytes, or the typed error explaining which check
   *  failed. Version is checked before the checksum: a code from another build is
   *  a version problem even if it also happens to be damaged. */
  const unframe = (raw: string): Uint8Array => {
    let framed: Uint8Array

    try {
      framed = decodeBase64Url(raw)
    } catch {
      throw notACode()
    }

    if (framed.length <= HEAD_BYTES) {
      throw new Err(`${Noun} is too short to be valid.`)
    }

    const head = new BitReader(framed.subarray(0, HEAD_BYTES))
    const version = head.uint(VERSION_BITS)
    const storedSum = head.uint(CHECKSUM_BITS)

    if (version !== spec.version) {
      throw new Err(`${Noun} is version ${version}; this build reads version ${spec.version}.`)
    }

    const payload = framed.subarray(HEAD_BYTES)

    if (fnv1a16(payload) !== storedSum) {
      throw new Err(`${Noun} looks corrupted (checksum mismatch).`)
    }

    return payload
  }

  const encode = (value: T): string => {
    const body = new BitWriter()

    spec.write(body, value)

    return spec.prefix + encodeBase64Url(frame(deflateSync(body.bytes(), { level: DEFLATE_LEVEL })))
  }

  const decode = (code: string): T => {
    // Strip ALL whitespace, not just the ends: a pasted code usually arrives with
    // soft wraps or newlines baked in, and base64 rejects every one of them.
    const cleaned = code.replace(WHITESPACE_RE, '')
    const raw = cleaned.startsWith(spec.prefix) ? cleaned.slice(spec.prefix.length) : cleaned

    if (!raw) {
      throw notACode()
    }

    const payload = unframe(raw)

    try {
      return spec.read(new BitReader(inflateSync(payload)))
    } catch (err) {
      throw new Err(err instanceof Error ? `${Noun} is malformed: ${err.message}` : `${Noun} is malformed.`)
    }
  }

  return { decode, encode }
}
