import { darken, luminance, mixRgb, rgba } from './color'
import {
  LIT_BAND_ALPHA,
  NODE_SHAPE,
  ORB_DARKEN,
  RING_INNER,
  RING_PARAMS,
  TILT,
  WHITE,
  WHITEISH_SHEEN
} from './constants'
import { clamp, fitScale, nodeRadius, recencyInk, shapePath } from './geometry'
import { countLabel, ellipsize, metaBadges, nodeFooter, wrapText } from './text'
import type {
  FadeBuckets,
  MemoryCard,
  Palette,
  Rect,
  Rgb,
  Ring,
  RingLabelRect,
  SimLink,
  SimNode,
  Viewport
} from './types'

export interface Scene {
  adjacency: Map<string, Set<string>>
  byId: Map<string, SimNode>
  ctx: CanvasRenderingContext2D
  dpr: number
  fades: FadeBuckets
  focusId: null | string
  hoverId: null | string
  hoverLink: null | string
  hoverRing: null | number
  links: SimLink[]
  memById: Map<string, MemoryCard>
  nodes: SimNode[]
  palette: Palette
  // Time scrubber position: only nodes and routes whose recency has been reached get
  // painted. 1 = everything, the idle default; smaller values "build up" the map.
  reveal: number
  rings: Ring[]
  selectedRing: null | number
  size: { h: number; w: number }
  // Set by a scrub jump: every ease lands on its target this frame, so a fast drag
  // never replays births and fades.
  snapMotion?: boolean
  vp: Viewport
}

export interface DrawResult {
  animating: boolean
  ringLabelRects: RingLabelRect[]
}

// Hermite smoothstep. Slope 0 at both ends, which is what lets a star rise out of the
// core and settle without a visible kick at either end.
const easeInOut = (t: number): number => {
  const u = t < 0 ? 0 : t > 1 ? 1 : t

  return u * u * (3 - 2 * u)
}

// How deep toward the core a node launches from on arrival: the star streaks outward
// fast, then decelerates hard (exponential ease-out) and drops onto its ring — a ship
// coming out of warp.
const WARP_ORIGIN = 0.32

const warpArrival = (t: number): number => {
  const u = t < 0 ? 0 : t > 1 ? 1 : t

  return u >= 1 ? 1 : 1 - 2 ** (-9 * u)
}

// Birth speeds, layered so the scrubber gets parallax: rings open slowly and grandly
// behind, stars pop in quicker up front. Both stay well under the hover/focus rates, so
// a build-up reads as a cinematic settle rather than a flash.
const RING_GROW_RATES = { down: 0.055, up: 0.032 }
const NODE_GROW_RATES = { down: 0.11, up: 0.075 }

// Card metrics for the focused-node tooltip. Hoisted because they are fixed proportions
// of the card, not of the node it describes.
const CARD_PAD_X = 6
const CARD_PAD_Y = 4
const BADGE_H = 14
const CARD_ROW_GAP = 3
const CARD_LINE_H = 16
const CARD_ITEM_GAP = 8
const CARD_FOOTER_H = 13

const FONT_BADGE = '9px ui-sans-serif, system-ui, sans-serif'
const FONT_MONO = '9px ui-monospace, SFMono-Regular, Menlo, monospace'
const FONT_TITLE = '600 11px ui-sans-serif, system-ui, sans-serif'
const FONT_FOOTER = '9px ui-sans-serif, system-ui, sans-serif'

// The date badge (index 0) stays in the sans face; the remaining tags are IDs and counts,
// which read better monospaced.
const badgeFontAt = (i: number) => (i === 0 ? FONT_BADGE : FONT_MONO)

// Orb sprite atlas. A lit sphere is the same picture at every size, so each distinct
// (ink, sheen, darken) appearance is rasterized ONCE into an offscreen sprite and then
// blitted — scaled — per node, instead of building a fresh radial gradient for every star
// on every frame. Keyed by appearance rather than size on purpose: drawImage scales.
// Reference radius the sprite is rasterized at. Larger than a billboarded orb ever gets,
// so normal use always scales DOWN and stays crisp.
const ORB_REF_R = 96

const ORB_ATLAS = new Map<string, HTMLCanvasElement>()

// Rasterize one orb appearance: an offset radial gradient running from a hot core through
// a darkened body to a translucent rim, clipped to the disk — which is what makes a flat
// circle read as volume. `strength` is how white the core is; `bodyDarken` darkens the
// body (0 for a highlighted node, so it pops at full brightness). A near-white ink skips
// the darkening and forces a near-full highlight, because a white body would otherwise
// swallow its own sheen.
function orbSprite(ink: Rgb, strength: number, bodyDarken: number): HTMLCanvasElement {
  const key = `${ink.r},${ink.g},${ink.b}|${strength}|${bodyDarken}`
  const cached = ORB_ATLAS.get(key)

  if (cached) {
    return cached
  }

  const r = ORB_REF_R
  // The gradient's rim reaches 1.15·r, so pad the canvas or the rim gets clipped.
  const pad = Math.ceil(r * 0.15) + 1
  const side = (r + pad) * 2
  const mid = r + pad
  const sprite = document.createElement('canvas')
  sprite.width = side
  sprite.height = side
  const sctx = sprite.getContext('2d')

  if (!sctx) {
    return sprite
  }

  const top = Math.max(ink.r, ink.g, ink.b)
  const low = Math.min(ink.r, ink.g, ink.b)
  const saturation = top ? (top - low) / top : 0
  // Whiteness gates both adjustments below: it only rises past a luminance that darkening
  // cannot help, and only for a desaturated ink — a saturated colour is never "white",
  // however bright it is.
  const whiteness = clamp((luminance(ink.r, ink.g, ink.b) - 0.7) / 0.3, 0, 1) * (1 - saturation)
  const core = strength + (WHITEISH_SHEEN - strength) * whiteness
  const highlight = mixRgb(ink, WHITE, 0.7 * core)
  const body = darken(ink, bodyDarken * (1 - whiteness))
  const glow = sctx.createRadialGradient(mid - r * 0.35, mid - r * 0.4, r * 0.05, mid, mid, r * 1.15)
  glow.addColorStop(0, rgba(highlight, 1))
  glow.addColorStop(0.5, rgba(body, 1))
  glow.addColorStop(1, rgba(body, 0.85))
  sctx.fillStyle = glow
  sctx.beginPath()
  sctx.arc(mid, mid, r, 0, Math.PI * 2)
  sctx.fill()
  ORB_ATLAS.set(key, sprite)

  return sprite
}

// Blit a lit orb of radius `r` centered at (x, y). drawImage multiplies the caller's
// globalAlpha, which is how a fading node fades its orb too. No path is built: the sprite
// already carries the disk and an antialiased rim.
function blitOrb(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  ink: Rgb,
  strength: number,
  bodyDarken: number
): void {
  const sprite = orbSprite(ink, strength, bodyDarken)
  const scale = r / ORB_REF_R
  const size = sprite.width * scale
  ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size)
}

// Axis-aligned overlap test for label placement: any separating axis means clear.
const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y

// Tooltip card for the focused node: a metadata row, an inverted title block, and an
// optional footer. Measured before anything is painted because the caller needs the rect
// for label avoidance; returns the rect it occupies.
function paintTooltip({
  ctx,
  glyphK,
  h,
  memById,
  palette,
  projectX,
  projectY,
  tip,
  w
}: {
  ctx: CanvasRenderingContext2D
  glyphK: number
  h: number
  memById: Map<string, MemoryCard>
  palette: Palette
  projectX: (wx: number) => number
  projectY: (wy: number) => number
  tip: SimNode
  w: number
}): Rect {
  const { base, inkInv } = palette
  const inkAt = (a: number) => rgba(base, a)

  const badges = metaBadges(tip)
  const useLabel = countLabel(tip)
  // A memory's title is the first line of its body; a skill's label already is its name.
  const titleText = tip.kind === 'memory' ? memById.get(tip.id)?.body.split('\n')[0]?.trim() || tip.label : tip.label

  const badgeW = badges.map((badge, i) => {
    ctx.font = badgeFontAt(i)

    return ctx.measureText(badge).width
  })

  const rowW = badgeW.reduce((sum, width) => sum + width, 0) + CARD_ITEM_GAP * Math.max(0, badges.length - 1)
  ctx.font = FONT_MONO
  const useW = useLabel ? ctx.measureText(useLabel).width : 0
  const metaW = rowW + (useLabel ? CARD_ITEM_GAP + useW : 0)

  ctx.font = FONT_TITLE
  const maxTitleW = Math.min(380, w - 16) - CARD_PAD_X * 2
  const titleLines = wrapText(ctx, titleText, maxTitleW)
  const titleW = Math.max(0, ...titleLines.map(line => ctx.measureText(line).width))
  const titleBoxW = titleW + CARD_PAD_X * 2
  const titleBoxH = titleLines.length * CARD_LINE_H + CARD_PAD_Y * 2

  const footerText = nodeFooter(tip)
  ctx.font = FONT_FOOTER
  const footerW = footerText ? ctx.measureText(footerText).width : 0

  // Width is the widest row, height stacks the rows with the very gaps used to paint them,
  // so the box can never disagree with its contents.
  const boxW = Math.max(metaW, footerW, titleBoxW)
  const boxH = BADGE_H + CARD_ROW_GAP + titleBoxH + (footerText ? CARD_ROW_GAP + CARD_FOOTER_H : 0)
  // Sits above the glyph, then clamped inside the canvas on all four sides.
  const x = clamp(projectX(tip.x) - boxW / 2, 4, Math.max(4, w - boxW - 4))
  const y = clamp(projectY(tip.y) - (nodeRadius(tip) * glyphK + 8) - boxH, 4, Math.max(4, h - boxH - 4))
  const rect: Rect = { h: boxH, w: boxW, x, y }

  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  const badgeMidY = y + BADGE_H / 2

  // Metadata row, flush at the left edge.
  ctx.fillStyle = inkAt(0.7)
  let cursor = x
  badges.forEach((badge, i) => {
    ctx.font = badgeFontAt(i)
    ctx.fillText(badge, cursor, badgeMidY)
    cursor += badgeW[i] + CARD_ITEM_GAP
  })

  if (useLabel) {
    ctx.font = FONT_MONO
    ctx.fillStyle = inkAt(0.5)
    ctx.fillText(useLabel, cursor, badgeMidY)
  }

  // Title block, inverted (fg/bg swapped) so the focused card is unmistakable.
  const titleY = y + BADGE_H + CARD_ROW_GAP
  ctx.fillStyle = inkAt(1)
  ctx.fillRect(x, titleY, titleBoxW, titleBoxH)
  ctx.font = FONT_TITLE
  ctx.fillStyle = inkInv
  titleLines.forEach((line, i) => {
    ctx.fillText(line, x + CARD_PAD_X, titleY + CARD_PAD_Y + CARD_LINE_H * i + CARD_LINE_H / 2)
  })

  if (footerText) {
    ctx.font = FONT_FOOTER
    ctx.fillStyle = inkAt(0.45)
    ctx.fillText(footerText, x, titleY + titleBoxH + CARD_ROW_GAP + CARD_FOOTER_H / 2)
  }

  ctx.textBaseline = 'alphabetic'

  return rect
}

// Paint one full frame of the star map. Pure with respect to its inputs — it draws to the
// canvas and advances the fade buckets — and reports whether anything is still easing plus
// the ring-date hit rects the pointer needs.
export function drawScene(scene: Scene): DrawResult {
  const {
    adjacency,
    byId,
    ctx,
    dpr,
    fades,
    focusId,
    hoverId,
    hoverLink,
    hoverRing,
    links,
    memById,
    nodes,
    palette,
    reveal,
    rings,
    selectedRing,
    size,
    snapMotion = false,
    vp
  } = scene

  // Epsilon so a node sitting exactly on the playhead counts as reached.
  const hasIgnited = (rec: number) => rec <= reveal + 1e-3
  // Ages are judged against the newest revealed node — the map's "present" — not against
  // the playhead itself. Otherwise a lone frontier star would read as ancient (dim, tiny)
  // merely because empty space separates it from the scrubber. At reveal = 1 the two
  // coincide and this collapses back to raw recency.
  let frontier = 0

  for (const node of nodes) {
    if (node.rec <= reveal + 1e-3 && node.rec > frontier) {
      frontier = node.rec
    }
  }

  const ageRec = (rec: number) => (frontier > 0 ? clamp(rec / frontier, 0, 1) : 1)
  const { h, w } = size
  const { bandInk, base, bg, c, chipBg, darkTheme, inkInv, memoryInk, skillInk } = palette
  const { bandAlpha, lightSize, ringAlpha, sheen } = RING_PARAMS[darkTheme ? 'dark' : 'light']

  let animating = false
  const ringLabelRects: RingLabelRect[] = []

  // Opacity easing shared by every layer. A newly highlighted element snaps to its target
  // (a selection has to feel instant); everything else lerps. `rates` lets the slow birth
  // animations pass their own gentler speeds.
  const easedAlpha = (
    bucket: Map<string, number>,
    key: string,
    target: number,
    snapUp = false,
    rates?: { down: number; up: number }
  ) => {
    const wanted = clamp(target, 0, 1)
    const previous = bucket.get(key)

    // A scrub jump lands on the target instead of replaying the whole ease.
    if (snapMotion) {
      bucket.set(key, wanted)

      return wanted
    }

    if (previous == null || (snapUp && wanted > previous)) {
      bucket.set(key, wanted)

      return wanted
    }

    const rise = rates?.up ?? 0.22
    const fall = rates?.down ?? 0.32
    const step = wanted > previous ? rise : fall
    const next = previous + (wanted - previous) * step

    // Close enough is exactly equal: snapping the last percent keeps a fade from
    // asymptotically animating forever.
    if (Math.abs(next - wanted) < 0.01) {
      bucket.set(key, wanted)

      return wanted
    }

    animating = true
    bucket.set(key, next)

    return next
  }

  const inkAt = (a: number) => rgba(base, a)
  const projectX = (wx: number) => wx * vp.k + vp.x
  const projectY = (wy: number) => wy * vp.k * TILT + vp.y
  // Baseline glyph scale: the rested fit, held steady while the playback camera dives into
  // the core, so nodes near t≈0 do not balloon (see fitScale).
  const glyphK = fitScale(w, h, rings)

  // Two composable layers: the node layer lights the focused node plus its neighbours at
  // full ink, while a selected ring only shifts alpha. Two additive switches beat one
  // four-way state.
  const neighbours = focusId ? (adjacency.get(focusId) ?? new Set<string>()) : null
  const ringIdx = selectedRing
  const selected = ringIdx != null ? (rings[ringIdx] ?? null) : null
  // A selected ring owns the band it caps, i.e. previous ring → this ring. Ring 0 is the
  // visual core and carries no date, so the first selectable date naturally owns shell 0→1.
  const bandLo = selected && ringIdx != null ? (rings[ringIdx - 1]?.ratio ?? 0) - 1e-3 : 0
  const bandHi = selected ? selected.ratio + 1e-3 : 1

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  ctx.globalAlpha = 1

  // Tilted world transform for the disk structure.
  ctx.setTransform(vp.k * dpr, 0, 0, vp.k * TILT * dpr, vp.x * dpr, vp.y * dpr)

  // The "lit" date: hovered (a preview) or selected (locked). It only flattens a band to a
  // plain wash; the outline reacts to selection alone.
  const litRing = hoverRing ?? ringIdx

  // A ring is laid one band AHEAD of the playhead: it appears the moment the scrubber
  // enters the band beneath it (its inner neighbour's date), so the gridline capping a
  // region is always on screen before any star inside that region. Ring 0 is only the
  // visual core, and still needs a non-zero playhead so a replay starts on an empty disk
  // instead of a pre-laid shell.
  const ringIsLaid = (i: number) => {
    const threshold = rings[i - 1]?.ratio ?? 0

    return i === 0 || (threshold <= 0 ? reveal > 1e-3 : reveal + 1e-3 >= threshold)
  }

  // Grow-out progress per ring, advanced once per frame and reused by bands, outlines and
  // labels: a laid ring eases its radius from its inner neighbour out to its resting
  // radius, so it expands into place instead of popping.
  const ringGrow = rings.map((_, i) =>
    easeInOut(easedAlpha(fades.appear, `ring:${i}`, ringIsLaid(i) ? 1 : 0, false, RING_GROW_RATES))
  )

  // Direction-aware origin for that grow: a ring coming IN expands from its inner
  // neighbour — never from the dead centre — while one fading OUT collapses all the way to
  // the core. ringIsLaid is the tell: true means revealing/at rest, false means receding.
  const ringRadii = rings.map((ring, i) => {
    const from = ringIsLaid(i) ? (rings[i - 1]?.r ?? ring.r) : RING_INNER

    return from + (ring.r - from) * (ringGrow[i] ?? 1)
  })

  // Opacity envelope that holds near-full through most of the travel and only fades in the
  // final stretch, so the radius change stays VISIBLE (the ring visibly shrinks back into
  // place) instead of it merely dimming where it stands.
  const ringOpacity = ringGrow.map(grow => clamp(grow / 0.55, 0, 1))

  // Inter-ring bands: a theme-tinted wash on the outer sliver; the lit date's band
  // flattens into an even wash instead.
  if (bandAlpha > 0 || litRing != null) {
    for (let i = 0; i < rings.length - 1; i += 1) {
      const isLit = litRing != null && i + 1 === litRing

      if (!isLit && bandAlpha <= 0) {
        continue
      }

      // A band lives and dies with the ring that caps it.
      if ((ringGrow[i + 1] ?? 1) <= 0.01) {
        continue
      }

      const inner = ringRadii[i] ?? 0
      const outer = ringRadii[i + 1] ?? 0

      if (isLit) {
        ctx.fillStyle = rgba(bandInk, LIT_BAND_ALPHA)
      } else {
        const wash = ctx.createRadialGradient(0, 0, inner, 0, 0, outer)

        if (darkTheme) {
          // Dark: the light wash sits on the band's OUTER rim, so each shell reads as a
          // raised edge — depth.
          wash.addColorStop(0, rgba(bandInk, 0))
          wash.addColorStop(clamp(1 - lightSize, 0.01, 0.99), rgba(bandInk, 0))
          wash.addColorStop(1, rgba(bandInk, bandAlpha))
        } else {
          // Light: mirrored, so the darker wash sits on the INNER edge and fades outward.
          // Each shell then reads as recessed toward the core rather than mounded.
          wash.addColorStop(0, rgba(bandInk, bandAlpha))
          wash.addColorStop(clamp(lightSize, 0.01, 0.99), rgba(bandInk, 0))
          wash.addColorStop(1, rgba(bandInk, 0))
        }

        ctx.fillStyle = wash
      }

      ctx.beginPath()
      ctx.arc(0, 0, outer, 0, Math.PI * 2)
      ctx.arc(0, 0, inner, 0, Math.PI * 2, true)
      ctx.fill()
    }
  }

  // Ring outlines brighten on selection only, for the selected ring and the one beneath it
  // — the pair bounding the lit band.
  ctx.lineWidth = c.ringWidth / vp.k
  ctx.setLineDash(c.ringDashed ? [c.ringDash / vp.k, c.ringDash / vp.k] : [])
  rings.forEach((ring, i) => {
    const emphasized = ringIdx != null && (i === ringIdx || i === ringIdx - 1)
    // Reveal in/out rides the slow grow envelope, so a ring leaves as gently as it arrived;
    // the alpha bucket carries only the snappy selection emphasis.
    const emphasis = emphasized ? clamp(LIT_BAND_ALPHA * 2, 0, 1) : ringAlpha
    // The core ring fades in over the first sliver of reveal, so the scramble orb starts
    // unboxed and gains its shell as playback begins.
    const coreIn = i === 0 ? clamp(reveal / 0.08, 0, 1) : 1
    const strokeAlpha = easedAlpha(fades.rings, String(i), emphasis, emphasized) * (ringOpacity[i] ?? 1) * coreIn

    if (strokeAlpha < 0.004) {
      return
    }

    ctx.strokeStyle = inkAt(strokeAlpha)
    ctx.beginPath()
    ctx.arc(0, 0, ringRadii[i] ?? ring.r, 0, Math.PI * 2)
    ctx.stroke()
  })
  ctx.setLineDash([])

  // Screen space for jump routes and glyphs: crisp, and easy to trim. The empty core's
  // scramble is deliberately NOT painted here — it is the one perpetually moving layer, so
  // drawScramble() adds it live each frame on top of this cached scene. Everything above is
  // static until an input changes, which is why `animating` only tracks in-flight fades.
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  // Jump routes. A focused node's routes stop short of it, at its selection ring.
  const hub = focusId ? (byId.get(focusId) ?? null) : null
  const hubClearance = hub ? nodeRadius(hub) * glyphK + 4 : 0

  for (const link of links) {
    const from = typeof link.source === 'object' ? link.source : byId.get(String(link.source))
    const to = typeof link.target === 'object' ? link.target : byId.get(String(link.target))

    if (!from || !to) {
      continue
    }

    // A route exists only once both of its ends have ignited.
    const drawn = hasIgnited(from.rec) && hasIgnited(to.rec)

    const lit =
      drawn &&
      !!focusId &&
      (from.id === focusId || to.id === focusId || (!!neighbours && neighbours.has(from.id) && neighbours.has(to.id)))

    let x1 = projectX(from.x)
    let y1 = projectY(from.y)
    let x2 = projectX(to.x)
    let y2 = projectY(to.y)

    // Pull the end that touches the focused node out to the rim of its selection ring, so a
    // route reads as radiating from the glyph rather than running under it.
    if (from.id === focusId) {
      const span = Math.hypot(x2 - x1, y2 - y1) || 1
      x1 += ((x2 - x1) / span) * hubClearance
      y1 += ((y2 - y1) / span) * hubClearance
    }

    if (to.id === focusId) {
      const span = Math.hypot(x1 - x2, y1 - y2) || 1
      x2 += ((x1 - x2) / span) * hubClearance
      y2 += ((y1 - y2) / span) * hubClearance
    }

    const key = `${from.id}->${to.id}`
    const ambient = recencyInk(ageRec((from.rec + to.rec) / 2)) * c.lineAlpha

    // Hovering a route lifts it a little (×2, capped) — enough to confirm the pick, never
    // enough to pass for a selected one.
    const wanted = !drawn
      ? 0
      : lit
        ? 1
        : key === hoverLink
          ? clamp(ambient * 2, 0, 0.7)
          : focusId || selected
            ? 0.025
            : ambient

    const lineAlpha = easedAlpha(fades.links, key, wanted, lit)

    if (lineAlpha < 0.004) {
      continue
    }

    ctx.strokeStyle = inkAt(lineAlpha)
    ctx.setLineDash(lit || !c.lineDashed ? [] : [c.lineDash, c.lineDash])
    ctx.lineWidth = lit ? 1.5 : c.lineWidth
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }

  ctx.setLineDash([])

  // Node layer. Glyphs paint pure ink (focused node plus neighbours) while the selected
  // band only shifts alpha, so the two states compose. Collected on the way: every ring
  // that holds at least one revealed node, so a date never floats over an empty band.
  const populatedRings = new Set<number>()

  for (const node of nodes) {
    // Ground before star: a node waits for the ring that CAPS its region to grow in, so the
    // gridline is always drawn before anything inside it.
    const landLaid = (ringGrow[node.outerRingIndex] ?? 1) >= 0.5
    const revealed = hasIgnited(node.rec) && landLaid

    if (revealed) {
      populatedRings.add(node.outerRingIndex)
    }

    const isHub = revealed && node.id === focusId
    const isNeighbour = revealed && !!neighbours && neighbours.has(node.id)
    const inBand = !!selected && node.rec >= bandLo && node.rec < bandHi
    const highlighted = isHub || isNeighbour
    const age = ageRec(node.rec)
    // Demoted glyphs shrink as well as dim, and recency buys that size back: a node at the
    // frontier keeps a third of its radius even while the focus dims everything else.
    const ageScale = highlighted || inBand ? 1 : 0.34 + Math.min(1, age / 0.4) * 0.66
    // Screen-space radius against the RESTED fit, not the live camera, so a full-map view
    // keeps its honest density while the t≈0 spore zoom no longer inflates nodes.
    const r = nodeRadius(node) * glyphK * ageScale

    const baseAlpha = highlighted
      ? 1
      : selected
        ? inBand
          ? focusId
            ? 0.55
            : 1
          : 0.16
        : focusId
          ? 0.16
          : recencyInk(age)

    const alpha = easedAlpha(fades.nodes, node.id, revealed ? baseAlpha : 0, highlighted || inBand)

    // Birth fade and warp rise share the slow rates, so a star grows in rather than
    // flashing; focus snaps instead of drifting.
    const rawBorn = easedAlpha(fades.appear, node.id, revealed ? 1 : 0, highlighted || inBand, NODE_GROW_RATES)
    const born = easeInOut(rawBorn)
    const vis = alpha * born

    if (vis < 0.004) {
      continue
    }

    // Arrival: streak outward from WARP_ORIGIN·radius and decelerate hard onto the ring.
    const travel = WARP_ORIGIN + (1 - WARP_ORIGIN) * warpArrival(rawBorn)
    const sx = projectX(node.x * travel)
    const sy = projectY(node.y * travel)

    ctx.globalAlpha = vis
    const ink = highlighted ? base : node.kind === 'memory' ? memoryInk : skillInk
    const shape = NODE_SHAPE[node.kind]

    if (shape === 'circle') {
      // Circles are the orb: the sprite carries the disk and its rim, so no path is built.
      // A highlighted orb blits at full sheen; the rest darken so the highlight reads.
      blitOrb(ctx, sx, sy, r, ink, sheen, highlighted ? 0 : ORB_DARKEN)
    } else {
      shapePath(ctx, shape, sx, sy, r)
      ctx.fillStyle = rgba(ink, 1)
      ctx.fill()
    }

    if (isHub) {
      ctx.globalAlpha = 1
      ctx.strokeStyle = rgba(ink, 1)
      ctx.lineWidth = 1.4
      shapePath(ctx, shape, sx, sy, r + 4)
      ctx.stroke()
    }
  }

  ctx.globalAlpha = 1
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  // Ring dates, parked at the top of their ellipse so they can be hovered to focus the
  // ring. Adaptive rings can stack a lot of these along the top, so labels thin out: one
  // that would land within LABEL_GAP of the previous is skipped (its gridline still shows).
  ctx.font = '10px ui-sans-serif, system-ui, sans-serif'
  ctx.textAlign = 'center'
  const LABEL_GAP = 15
  let lastLabelY = Number.POSITIVE_INFINITY
  // A date appears only once its ring holds a revealed node — no floating date over a blank
  // disk at t=0, and none over a lone empty ring.
  rings.forEach((ring, i) => {
    if (!ring.label || !populatedRings.has(i)) {
      return
    }

    const sx = projectX(0)
    // Track the growing radius so the date rides its ring as it expands outward.
    const sy = projectY(-(ringRadii[i] ?? ring.r))

    if (sy < 8 || sy > h - 8 || lastLabelY - sy < LABEL_GAP) {
      return
    }

    lastLabelY = sy
    const textW = ctx.measureText(ring.label).width
    const boxW = textW + 6
    const isThis = ringIdx === i || hoverRing === i
    const dimmed = (focusId != null || ringIdx != null) && !isThis
    // The date rides the same slow grow envelope as its ring, so it recedes as gently as it
    // appeared; the bucket carries only the snappy focus/selection dim.
    const emphasis = dimmed ? 0.33 : 1
    const labelAlpha = easedAlpha(fades.labels, String(i), emphasis, isThis) * (ringOpacity[i] ?? 1)

    if (labelAlpha < 0.01) {
      return
    }

    ctx.globalAlpha = labelAlpha
    ctx.fillStyle = rgba(bg, 1)
    ctx.fillRect(sx - boxW / 2, sy - 6, boxW, 13)
    ctx.fillStyle = inkAt(isThis ? 1 : 0.2)
    ctx.fillText(ring.label, sx, sy + 3)
    ctx.globalAlpha = 1
    // The hit rect is a little wider than the painted box, and only exists for labels that
    // actually drew — a date that has faded out drops out of hit-testing.
    ringLabelRects.push({ h: 18, i, w: boxW + 6, x: sx - boxW / 2 - 3, y: sy - 10 })
  })

  // Tooltip on the focused node, measured first so its rect can join the avoidance set and
  // the neighbour labels route around it.
  const tipNode = focusId ? byId.get(focusId) : null
  const tip = tipNode && hasIgnited(tipNode.rec) ? tipNode : null
  let tipRect: null | Rect = null

  if (tip) {
    tipRect = paintTooltip({ ctx, glyphK, h, memById, palette, projectX, projectY, tip, w })
  }

  // Neighbour constellation labels: greedy placement, clamped to the overlay and dodging
  // everything already placed (ring dates and the tooltip), so nothing overlaps or clips.
  ctx.font = '11px ui-sans-serif, system-ui, sans-serif'
  ctx.textAlign = 'center'
  const LBL_MARGIN = 6
  const LBL_H = 15
  const placed: Rect[] = ringLabelRects.map(rect => ({ h: rect.h, w: rect.w, x: rect.x, y: rect.y }))

  if (tipRect) {
    placed.push(tipRect)
  }

  for (const id of neighbours ?? []) {
    if (id === hoverId) {
      continue
    }

    const node = byId.get(id)

    if (!node || !hasIgnited(node.rec)) {
      continue
    }

    const label = ellipsize(ctx, node.label, Math.min(180, w * 0.32))
    const boxW = ctx.measureText(label).width + 8
    const x = clamp(projectX(node.x) - boxW / 2, LBL_MARGIN, Math.max(LBL_MARGIN, w - boxW - LBL_MARGIN))
    const anchorY = projectY(node.y) - (nodeRadius(node) * glyphK + 7) - LBL_H + 4
    const clampY = (v: number) => clamp(v, LBL_MARGIN, Math.max(LBL_MARGIN, h - LBL_H - LBL_MARGIN))
    const step = LBL_H + 3
    let y: null | number = null

    // Above the node first, then fan outward in both directions; give up rather than print
    // over something, because a label on top of the tooltip reads worse than no label.
    for (let k = 0; k <= 7 && y == null; k += 1) {
      for (const dy of k === 0 ? [0] : [-k * step, k * step]) {
        const candidate = { h: LBL_H, w: boxW, x, y: clampY(anchorY + dy) }

        if (!placed.some(rect => overlaps(candidate, rect))) {
          y = candidate.y

          break
        }
      }
    }

    if (y == null) {
      continue
    }

    placed.push({ h: LBL_H, w: boxW, x, y })
    ctx.fillStyle = chipBg
    ctx.fillRect(x, y, boxW, LBL_H)
    ctx.fillStyle = inkAt(0.85)
    ctx.fillText(label, x + boxW / 2, y + 11)
  }

  return { animating, ringLabelRects }
}

// Glyph cells from the core's centre to its rim — the target density. Across the mid range
// the field is this many cells wide (a constant "amount of text") while the glyph size
// tracks the camera. Raise it for a denser field, lower it for a sparser one.
const GLYPHS_TO_RIM = 6

// Glyph size (px) is clamped into this band: the font grows with the camera but never
// balloons on a big or zoomed-in core — past the ceiling the core packs MORE, smaller
// glyphs rather than fewer huge ones — and it stays legible when the core is tiny.
const GLYPH_MIN_PX = 5
const GLYPH_MAX_PX = 13

// Glyph pool for the scramble: half-width katakana plus a few digits and symbols, the
// vocabulary that makes a field read as "decoding" rather than as missing content.
const GLYPH_POOL = 'ﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾜﾝｦｱｳｴｵｶｷｹｺｻｼｽｾﾀﾁﾂﾃﾅﾆﾇﾈ0123456789:.=*+<>Ξ╳'

// The empty-core scramble: a tilted field of decoding glyphs laid on the disk plane (rows
// squashed by TILT, clipped to the core ellipse) so the empty centre reads as computing
// rather than absent. PURELY decorative — the glyphs are a seeded PRNG field and are never
// derived from nodes or memories. Painted live each frame on top of the cached static
// scene, because it is the only layer that never stops moving.
export function drawScramble({
  ctx,
  dpr,
  palette,
  rings,
  vp
}: {
  ctx: CanvasRenderingContext2D
  dpr: number
  palette: Palette
  rings: Ring[]
  vp: Viewport
}): void {
  const { bg, darkTheme, primary } = palette
  const projectX = (wx: number) => wx * vp.k + vp.x
  const projectY = (wy: number) => wy * vp.k * TILT + vp.y

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const coreX = projectX(0)
  const coreY = projectY(0)
  // Scales with the world like the rings, but ~1.25× the bare inner shell so the core still
  // reads as prominent at the rested fit.
  const coreRx = (rings[0]?.r ?? RING_INNER) * vp.k * 1.25

  if (coreRx <= 0) {
    return
  }

  // Backdrop wash: a background-coloured radial that dims the core ellipse, so on a busy map
  // the nodes and routes crossing the centre recede behind the orb. It masks itself —
  // background over empty background is invisible — so a sparse map shows no disc at all.
  const washR = coreRx * 1.15
  ctx.save()
  ctx.translate(coreX, coreY)
  ctx.scale(1, TILT)
  const wash = ctx.createRadialGradient(0, 0, 0, 0, 0, washR)
  // Near-opaque across the whole core (a busy graph effectively vanishes behind the orb)
  // with the falloff held back to the rim, so there is no hard disc edge.
  wash.addColorStop(0, rgba(bg, darkTheme ? 0.9 : 0.93))
  wash.addColorStop(0.62, rgba(bg, darkTheme ? 0.84 : 0.88))
  wash.addColorStop(1, rgba(bg, 0))
  ctx.fillStyle = wash
  ctx.beginPath()
  ctx.arc(0, 0, washR, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // Aim for ~GLYPHS_TO_RIM cells to the rim, but clamp the glyph SIZE so a big or zoomed-in
  // core scales the font DOWN — more, smaller glyphs instead of a few giant ones — and a
  // tiny one stays legible.
  const cell = clamp(coreRx / GLYPHS_TO_RIM, GLYPH_MIN_PX, GLYPH_MAX_PX)
  // Aspect handling on the tilt: rows are spaced by the full glyph height (square cells, no
  // vertical squish) while the FIELD is clipped to the disk's ellipse, whose vertical extent
  // is coreRx * TILT. So the glyphs sit un-squished on the tilted plane and simply fewer rows
  // fit.
  const coreRy = coreRx * TILT
  const rimRows = Math.max(3, Math.round(coreRx / cell))
  const now = performance.now()
  const seconds = now / 1000

  ctx.save()
  ctx.font = `${cell}px "JetBrains Mono", "Hiragino Sans", "Noto Sans JP", ui-monospace, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  for (let row = -rimRows; row <= rimRows; row += 1) {
    // Per-row flow: half the rows drift left, half right, each at its own speed. The drift is
    // a continuous pixel scroll (not a per-cell swap) and each glyph is bound to its slot
    // index, so characters visibly slide across instead of the row flickering in place.
    // Combined with the tilt squash and the opposing directions, the field reads as a turning
    // surface.
    const rowSeed = (row * 19349663) >>> 0 || 1
    const direction = rowSeed & 1 ? 1 : -1
    const speed = 8 + (rowSeed % 16) // px/sec
    const scroll = (now / 1000) * speed * direction
    const ny = (row * cell) / coreRy
    // Latitude dimming: rows away from the equator fade, which sells the sphere.
    const rowDim = 1 - 0.5 * Math.min(1, Math.abs(ny))
    const firstCol = Math.floor((-coreRx - scroll) / cell) - 1
    const lastCol = Math.ceil((coreRx - scroll) / cell) + 1

    for (let col = firstCol; col <= lastCol; col += 1) {
      const sx = col * cell + scroll // screen-space x relative to the core centre
      const nx = sx / coreRx
      const d2 = nx * nx + ny * ny

      if (d2 > 1) {
        continue
      }

      const seed = (rowSeed ^ ((col >>> 0) * 73856093)) >>> 0
      const glyph = GLYPH_POOL[seed % GLYPH_POOL.length] ?? '0'
      // Mostly flat brightness, faded only near the rim.
      const edge = clamp((1 - Math.sqrt(d2)) / 0.4, 0, 1)
      const flicker = 0.7 + 0.3 * (((seed >>> 5) % 100) / 100)
      // Travelling glow: two crossing sine waves, drifting in time, light a lattice of bright
      // spots that ripples ACROSS the orb — so the shimmer moves and twinkles instead of being
      // a fixed random set. The per-glyph phase keeps neighbours from pulsing in lockstep.
      const phase = (seed & 7) * 0.35
      const glow = Math.sin(nx * 4.5 + seconds * 1.3 + phase) * Math.sin(ny * 4.5 - seconds * 0.9 + phase)
      const pop = 1 + clamp((glow - 0.25) / 0.75, 0, 1) * 2.6
      const alpha = clamp((darkTheme ? 0.22 : 0.3) * edge * flicker * rowDim * pop, 0, 0.9)

      if (alpha < 0.02) {
        continue
      }

      ctx.fillStyle = rgba(primary, alpha)
      ctx.fillText(glyph, coreX + sx, coreY + row * cell)
    }
  }

  ctx.restore()
  ctx.globalAlpha = 1
}
