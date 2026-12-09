#!/usr/bin/env python3
"""Verify the shipped theme catalog. Exit 0 = every palette is shippable.

    python scripts/skins/verify_catalog.py [DIR]

Checks, per skin file:
  * parses, carries a name and >= 28 TUI keys, every value #rrggbb
  * dark palettes clear the TUI floors (3.9 strong / 2.8 soft, #101014 pole)
  * light palettes clear AA (4.5) for body AND muted text, measured against
    their own background -- the floor that the white pole hides
  * a generator-owned theme rebuilds byte-identically (no drift)
  * an oa27-style light_colors overlay is complete and inside the TUI key set
"""
from __future__ import annotations

import sys
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).parent))
import build_theme_catalog as G  # noqa: E402

TUI_KEYS = {
    "banner_accent", "banner_border", "banner_dim", "banner_text", "banner_title",
    "completion_menu_bg", "completion_menu_current_bg", "input_rule", "prompt",
    "response_border", "selection_bg", "session_border", "session_label",
    "shell_dollar", "status_bar_bad", "status_bar_bg", "status_bar_critical",
    "status_bar_dim", "status_bar_good", "status_bar_strong", "status_bar_text",
    "status_bar_warn", "ui_accent", "ui_error", "ui_label", "ui_ok", "ui_warn",
    "voice_status_bg",
}

HEX = set("0123456789abcdef")
DEFAULT_DIR = Path(__file__).resolve().parents[2] / "skins"
problems: list[str] = []


def check(path: Path) -> None:
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001
        problems.append(f"{path.name}: unreadable ({exc})")
        return
    if not isinstance(data, dict):
        problems.append(f"{path.name}: not a mapping")
        return

    name, colors = str(data.get("name") or ""), data.get("colors") or {}
    light = data.get("light_colors") or {}
    dark = data.get("dark_colors") or {}
    if not name or len(colors) < 28:
        problems.append(f"{path.name}: name={name!r} keys={len(colors)} (<28)")
        return

    for key, val in list(colors.items()) + list(light.items()) + list(dark.items()):
        if not (isinstance(val, str) and len(val) == 7 and val[0] == "#"
                and set(val[1:].lower()) <= HEX):
            problems.append(f"{path.name}: {key}={val!r} is not #rrggbb")

    # Either pole may ship as the overlay; `background` is allowed on top of the
    # TUI set because it is what declares which pole the block is.
    for block_name, block in (("light_colors", light), ("dark_colors", dark)):
        if not block:
            continue
        missing = TUI_KEYS - set(block)
        extra = set(block) - (TUI_KEYS | {"background"})
        if missing or extra:
            problems.append(f"{path.name}: {block_name} missing={sorted(missing)} extra={sorted(extra)}")

    # Contrast floors, measured against the surface each role sits on.
    pole = G.LIGHT_POLE if G.lum(colors["background"]) > 0.5 else G.DARK_POLE
    if pole == G.DARK_POLE:
        for key in ("banner_text", "banner_title", "ui_label", "prompt", "status_bar_text"):
            if key in colors and G.contrast(colors[key], pole) < G.STRONG_MIN:
                problems.append(f"{path.name}: {key} below {G.STRONG_MIN} on dark pole")
        for key in ("banner_dim", "ui_border", "banner_border", "session_border"):
            if key in colors and G.contrast(colors[key], pole) < G.SOFT_MIN:
                problems.append(f"{path.name}: {key} below {G.SOFT_MIN} on dark pole")
    else:
        for key in ("banner_text", "banner_title", "ui_label", "prompt", "banner_dim"):
            if key in colors and G.contrast(colors[key], colors["background"]) < G.TEXT_MIN:
                problems.append(f"{path.name}: {key} below AA {G.TEXT_MIN} on its own ground")

    # A generator-owned theme must rebuild to the same bytes.
    if name in G.THEMES:
        built = G.build(G.THEMES[name])
        drift = [k for k, v in built.items() if colors.get(k) != v]
        if drift:
            problems.append(f"{path.name}: drift vs generator on {drift[:4]}")


def main() -> int:
    # Same default the generator writes to (build_theme_catalog.main).
    root = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_DIR
    files = sorted(root.glob("*.yaml"))
    if not files:
        print(f"no skins in {root}")
        return 1
    for path in files:
        check(path)
    for line in problems:
        print("FAIL", line)
    print(f"{len(files)} skins checked | {len(problems)} problems")
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
