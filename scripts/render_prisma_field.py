#!/usr/bin/env python3
"""Render the Prisma deep field: a 3D-looking backdrop for the Prisma skin.

Pure numpy + PIL, no dependencies beyond what the app venv already ships. The
image is deliberately a *space*, not a gradient: a floor grid running to a
vanishing point, volumetric light shafts from a single source high and left,
three colour masses (violet / cyan / magenta) that pool at different depths, a
horizon glow, vignette and grain. Everything additive, so the light behaves the
way light does instead of looking painted on.

    python scripts/render_prisma_field.py out.png
"""
from __future__ import annotations

import sys

import numpy as np
from PIL import Image, ImageFilter

W, H = 2560, 1600
VANISH = (W * 0.54, H * 0.42)   # where the floor grid converges
LIGHT = (W * 0.18, H * 0.04)    # the single light source, above the frame edge

VIOLET = np.array([0.56, 0.49, 1.00])
CYAN = np.array([0.37, 0.89, 0.96])
MAGENTA = np.array([1.00, 0.42, 0.84])
INK = np.array([0.016, 0.024, 0.098])


def _grid() -> tuple[np.ndarray, np.ndarray]:
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    return x, y


def soft_mass(x: np.ndarray, y: np.ndarray, cx: float, cy: float, rx: float, ry: float) -> np.ndarray:
    """Elliptical falloff, 1 at the centre and 0 well outside."""
    d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2
    return np.exp(-d * 2.1).astype(np.float32)


def floor_grid(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    """Perspective grid below the vanishing point, fading with distance."""
    vx, vy = VANISH
    horizon = vy
    below = np.clip((y - horizon) / (H - horizon), 0.0, 1.0)  # 0 at horizon, 1 at the bottom
    depth = np.power(below, 0.55)

    # Converging verticals: angle around the vanishing point.
    ang = np.arctan2(y - vy, x - vx)
    lines_v = np.abs(np.sin(ang * 26.0)) ** 34

    # Horizontals: denser near the horizon, spreading toward the viewer.
    span = np.maximum(depth, 1e-4)
    lines_h = np.abs(np.sin((1.0 / span) * 7.5)) ** 30

    grid = np.clip(lines_v + lines_h, 0.0, 1.0) * np.clip(below * 3.2, 0.0, 1.0)
    grid *= np.clip(1.0 - np.abs(x - vx) / (W * 0.62), 0.0, 1.0)
    return grid.astype(np.float32)


def light_shafts(x: np.ndarray, y: np.ndarray) -> np.ndarray[tuple[int, ...], np.dtype[np.float32]]:
    """Additive volumetric beams radiating from LIGHT."""
    lx, ly = LIGHT
    ang = np.arctan2(y - ly, x - lx)
    dist = np.sqrt((x - lx) ** 2 + (y - ly) ** 2) / W
    beams = np.zeros_like(ang)
    for period, width, gain in ((0.62, 0.036, 1.00), (0.29, 0.020, 0.62), (1.13, 0.055, 0.45)):
        beams += gain * np.exp(-((np.mod(ang + period / 2, period) - period / 2) / width) ** 2)
    falloff = np.exp(-dist * 1.25).astype(np.float32)
    return (beams * falloff).astype(np.float32)


def render() -> Image.Image:
    x, y = _grid()

    img = np.zeros((H, W, 3), dtype=np.float32)
    img[:] = INK

    # Depth pools: each mass sits at its own depth so the eye reads a volume.
    pools = (
        (VIOLET, 0.30, 0.42, 0.55, 0.52, 0.52),
        (CYAN, 0.80, 0.28, 0.42, 0.40, 0.26),
        (MAGENTA, 0.62, 0.86, 0.50, 0.34, 0.20),
    )
    for colour, cx, cy, rx, ry, gain in pools:
        img += soft_mass(x, y, W * cx, H * cy, W * rx, H * ry)[..., None] * colour * gain

    # Horizon glow: a thin bright band at the vanishing height.
    horizon = np.exp(-(((y - VANISH[1]) / (H * 0.055)) ** 2)).astype(np.float32)
    horizon *= np.clip(1.0 - np.abs(x - VANISH[0]) / (W * 0.75), 0.0, 1.0)
    img += horizon[..., None] * np.array([0.45, 0.40, 0.85]) * 0.30

    # Floor.
    grid = floor_grid(x, y)
    img += grid[..., None] * np.array([0.42, 0.66, 1.00]) * 0.55

    # Beams, tinted toward the light's own colour.
    shafts = light_shafts(x, y)
    img += shafts[..., None] * np.array([0.78, 0.72, 1.00]) * 0.32

    # Vignette + a soft bloom around the source.
    r = np.sqrt(((x - W / 2) / (W / 2)) ** 2 + ((y - H / 2) / (H / 2)) ** 2)
    vignette = np.clip(1.0 - 0.72 * np.clip(r - 0.35, 0, None) ** 1.6, 0.0, 1.0)
    img *= vignette[..., None]
    bloom = np.exp(-(((x - LIGHT[0]) ** 2 + (y - LIGHT[1]) ** 2) / (W * 0.30) ** 2)).astype(np.float32)
    img += bloom[..., None] * np.array([0.55, 0.50, 0.95]) * 0.28

    # Filmic: soft shoulder, then grain.
    img = img / (1.0 + img * 0.72)
    img = np.clip(img, 0.0, 1.0) ** 1.12
    out = Image.fromarray((img * 255).astype(np.uint8))

    # Bloom pass: blur a bright copy and add it back — light bleeds, it does not
    # stop at a pixel edge.
    bright = np.clip(img - 0.55, 0.0, None)
    glow = Image.fromarray((np.clip(bright * 2.4, 0, 1) * 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(radius=42)
    )
    out = Image.fromarray(np.clip(np.asarray(out, dtype=np.float32) + np.asarray(glow, dtype=np.float32) * 0.5, 0, 255).astype(np.uint8))

    grain = (np.random.default_rng(7).normal(0, 2.6, (H, W, 1))).astype(np.float32)
    out = Image.fromarray(np.clip(np.asarray(out, dtype=np.float32) + grain, 0, 255).astype(np.uint8))
    return out


def main() -> int:
    out = sys.argv[1] if len(sys.argv) > 1 else "prisma-field.png"
    render().save(out, optimize=True)
    print(f"wrote {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
