#!/usr/bin/env python3
"""Build the OpenAmer theme catalog — 10 curated skins, audit-clean by construction.

Each theme is a *design identity* (background structure + one signal hue + a
deliberate secondary), not a hue rotation of its neighbour. Everything the
identity does not name (hairlines, fills, tints, syntax roles) is derived, then
pushed through the same contrast floors the TUI enforces, so no theme can ship a
silently invisible border or an unreadable muted label.

Floors mirror tests/openamer_cli/test_skin_palettes.py:
  STRONG_FG >= 3.9 on the polarity pole, SOFT_FG >= 2.8, status-bar pair
  >= 2.8 / 3.9 against status_bar_bg, dark fills lum <= 0.35 (light >= 0.40),
  selection chip distinguishable from the menu surface (>= 1.15).

Usage:
    python build_theme_catalog.py [--out DIR] [--report] [--write]
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

STRONG_MIN = 3.9
SOFT_MIN = 2.8
# Muted text is still text. On a light ground the eye needs AA (4.5) or secondary
# labels read as ghosts; dark palettes already land ~5:1 from the same mix.
TEXT_MIN = 4.5
CHIP_MIN = 1.15
DARK_POLE = "#101014"
LIGHT_POLE = "#FFFFFF"

# Required by the TUI (fromSkin) and the classic CLI.
REQUIRED_KEYS = frozenset({
    "banner_border", "banner_title", "banner_accent", "banner_dim", "banner_text",
    "ui_accent", "ui_label", "ui_ok", "ui_error", "ui_warn", "prompt", "input_rule",
    "response_border", "status_bar_bg", "status_bar_text", "status_bar_strong",
    "status_bar_dim", "status_bar_good", "status_bar_warn", "status_bar_bad",
    "status_bar_critical", "session_label", "session_border", "completion_menu_bg",
    "completion_menu_current_bg", "selection_bg", "shell_dollar", "voice_status_bg",
})
STRONG_FG = ("banner_title", "banner_accent", "banner_text", "ui_accent", "ui_label",
             "ui_ok", "ui_error", "prompt", "status_bar_strong", "status_bar_good",
             "status_bar_bad", "status_bar_critical", "shell_dollar")
SOFT_FG = ("banner_dim", "banner_border", "ui_warn", "input_rule", "response_border",
           "status_bar_dim", "status_bar_warn", "session_label", "session_border")
FILLS = ("status_bar_bg", "completion_menu_bg", "completion_menu_current_bg",
         "selection_bg", "voice_status_bg")


# ---------------------------------------------------------------- color maths
def rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def hexs(c: tuple[float, float, float]) -> str:
    return "#%02X%02X%02X" % tuple(max(0, min(255, round(v))) for v in c)


def _ch(v: float) -> float:
    c = v / 255
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4


def lum(h: str) -> float:
    r, g, b = rgb(h)
    return 0.2126 * _ch(r) + 0.7152 * _ch(g) + 0.0722 * _ch(b)


def contrast(a: str, b: str) -> float:
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


def mix(a: str, b: str, t: float) -> str:
    """Mix `a` toward `b` by t (0..1)."""
    ca, cb = rgb(a), rgb(b)
    return hexs(tuple(ca[i] + (cb[i] - ca[i]) * t for i in range(3)))


def toward_pole(color: str, against: str, floor: float) -> str:
    """Push `color` AWAY from `against` until contrast(color, against) >= floor.

    Away matters: mixing toward the reference surface moves the colour *into*
    the surface, which lowers contrast (the bug this replaced). We mix toward
    whichever end of the ramp is opposite the reference instead.
    """
    if contrast(color, against) >= floor:
        return color
    target = "#FFFFFF" if lum(against) < 0.5 else "#000000"
    for i in range(1, 101):
        cand = mix(color, target, i / 100)
        if contrast(cand, against) >= floor:
            return cand
    return target


# ---------------------------------------------------------------- themes
# bg: base surface. fg: body text. accent: the one signal hue.
# secondary: numbers/secondary labels. tertiary: reasoning + keywords.
# title: headline. ok/warn/error: semantic, tinted to the palette but legible.
THEMES: dict[str, dict] = {
    "meridian": dict(
        label="Meridian", light=False, bg="#0B0C0E", fg="#E8EAED", title="#FFFFFF",
        accent="#FF5A5F", secondary="#93A3B5", tertiary="#7C8CFF",
        ok="#3DD68C", warn="#F0B45A", error="#FF5A5F",
        prompt_symbol="❯", tool_prefix="▎",
        desc="Swiss editorial — signal red on near-neutral graphite, nothing decorative"),
    "halide": dict(
        label="Halide", light=False, bg="#0C0A09", fg="#D8D4CE", title="#F5F2EC",
        accent="#4FD1E0", secondary="#B9B2A6", tertiary="#C9A227",
        ok="#8CC63F", warn="#D9A05B", error="#E05C4B",
        prompt_symbol="›", tool_prefix="╎",
        desc="Darkroom — warm black, silver paper, one cold cyan safelight"),
    "terra": dict(
        label="Terra", light=False, bg="#12100D", fg="#E5DED3", title="#FBF6EE",
        accent="#E8734A", secondary="#A89B8A", tertiary="#8FB08A",
        ok="#8FB08A", warn="#E0A44E", error="#DC5B4A",
        prompt_symbol="▸", tool_prefix="┃",
        desc="Clay and sage — terracotta signal on burnt earth, calm and organic"),
    "cobalt": dict(
        label="Cobalt", light=False, bg="#080C14", fg="#DCE4F0", title="#FFFFFF",
        accent="#4C7DFF", secondary="#8FA3C0", tertiary="#5AD1E6",
        ok="#42C88A", warn="#E7A94E", error="#F2606A",
        prompt_symbol="◆", tool_prefix="▏",
        desc="Corporate precision — cobalt signal on midnight navy, engineered"),
    "graphite": dict(
        label="Graphite", light=False, bg="#101011", fg="#D6D6D6", title="#F7F7F7",
        accent="#F5C518", secondary="#9B9B9B", tertiary="#B9B4A0",
        ok="#9BCB3E", warn="#F5C518", error="#E5544B",
        prompt_symbol="▮", tool_prefix="│",
        desc="Brutalist monochrome — one saffron accent, everything else is structure"),
    "verdant": dict(
        label="Verdant", light=False, bg="#070F0B", fg="#D9E7DC", title="#F2FBF4",
        accent="#A3E635", secondary="#7E9A88", tertiary="#53D3C0",
        ok="#A3E635", warn="#E8B14C", error="#E8574F",
        prompt_symbol="◇", tool_prefix="┆",
        desc="Bio-lab — chartreuse signal on deep forest ink, clinical not cozy"),
    "vesper": dict(
        label="Vesper", light=False, bg="#100A14", fg="#E7DCEA", title="#FBF3FC",
        accent="#F0B45A", secondary="#9C8AA6", tertiary="#C98CE0",
        ok="#7FD1A0", warn="#F0B45A", error="#EE6A78",
        prompt_symbol="✦", tool_prefix="▍",
        desc="Nocturne — amber lamplight on aubergine, quiet luxury"),
    "nebula": dict(
        label="Nebula", light=False, bg="#0A0818", fg="#E4E2F5", title="#F6F4FF",
        accent="#E45BFF", secondary="#8B93C7", tertiary="#7C8CFF",
        ok="#5AD6B0", warn="#F2B05E", error="#FF5F8A",
        prompt_symbol="◆", tool_prefix="┊",
        desc="Holographic — magenta/iris split on deep indigo, spectral not neon"),
    "arctic": dict(
        label="Arctic", light=True, bg="#F7FAFC", fg="#26313F", title="#0E1723",
        accent="#1F6FEB", secondary="#5A6C82", tertiary="#0FA3B1",
        ok="#1A7F4B", warn="#9A6200", error="#C22A3A",
        prompt_symbol="❯", tool_prefix="▎",
        desc="Ice light — cool paper white, frost blue signal, high-altitude clarity"),
    "paper": dict(
        label="Paper", light=True, bg="#FBF8F2", fg="#2A2620", title="#14110C",
        accent="#3546D6", secondary="#6B6152", tertiary="#B4522A",
        ok="#256B3E", warn="#8A5A00", error="#B02A22",
        prompt_symbol="❯", tool_prefix="▏",
        desc="Editorial paper — warm stock, ink text, ultramarine signal"),
    # ---- second wave: one per working context, not a hue rotation ----
    "obsidian": dict(
        label="Obsidian", light=False, bg="#08090B", fg="#D5D9DE", title="#FFFFFF",
        accent="#7FB2FF", secondary="#9098A3", tertiary="#9AE6F0",
        ok="#4ECB8E", warn="#E0A34E", error="#F2606A",
        prompt_symbol="◆", tool_prefix="▏",
        desc="Platinum on true black — hardware-minimal, ice-blue signal"),
    "kupfer": dict(
        label="Kupfer", light=False, bg="#14100D", fg="#E3D9CC", title="#FBF2E6",
        accent="#C87B4A", secondary="#9C8B78", tertiary="#4FB3A8",
        ok="#7FBE72", warn="#D9A24B", error="#D9563F",
        prompt_symbol="▮", tool_prefix="┃",
        desc="Industrial copper and petrol — machine-shop warmth, patina accents"),
    "sakura": dict(
        label="Sakura", light=False, bg="#0F0D10", fg="#E8E0E6", title="#FFF5FA",
        accent="#F08BA8", secondary="#A894A2", tertiary="#9CC49A",
        ok="#8FCB9B", warn="#E5B06A", error="#E5677E",
        prompt_symbol="✦", tool_prefix="│",
        desc="Japanese restraint — blossom pink with matcha secondary, quiet and precise"),
    "polarlicht": dict(
        label="Polarlicht", light=False, bg="#060B12", fg="#D6E4EE", title="#F2FBFF",
        accent="#4BE3A2", secondary="#7E9BB5", tertiary="#A78BFA",
        ok="#4BE3A2", warn="#E8B44E", error="#F0606E",
        prompt_symbol="✦", tool_prefix="╎",
        desc="Aurora — arctic green and violet over a polar night sky"),
    "tinte": dict(
        label="Tinte", light=False, bg="#0A0B0E", fg="#D9D6CE", title="#F5F2E9",
        accent="#5B8FD6", secondary="#8D8A80", tertiary="#C8A05A",
        ok="#6FB98C", warn="#C89A4E", error="#D05B52",
        prompt_symbol="▸", tool_prefix="▎",
        desc="Ink and sepia — writing-room blue, letterpress restraint"),
    "burgund": dict(
        label="Burgund", light=False, bg="#12080C", fg="#E8DDE0", title="#FBEEF1",
        accent="#C9566B", secondary="#A08A90", tertiary="#C9A227",
        ok="#7FBF95", warn="#C9A227", error="#D9566B",
        prompt_symbol="◆", tool_prefix="▍",
        desc="Library wine — burgundy and brass, old-money calm"),
    "mint": dict(
        label="Mint", light=True, bg="#F6FBF9", fg="#1E2A26", title="#0B1512",
        accent="#0E9F6E", secondary="#5A6E66", tertiary="#0E7C86",
        ok="#0E9F6E", warn="#8A6200", error="#B22A2A",
        prompt_symbol="❯", tool_prefix="▎",
        desc="Clinical mint — bright, sterile, zero decoration"),
    "sandstein": dict(
        label="Sandstein", light=True, bg="#FAF5EC", fg="#2E2619", title="#171208",
        accent="#A9662A", secondary="#6E6250", tertiary="#4A6B52",
        ok="#35682F", warn="#8A5A00", error="#A82F26",
        prompt_symbol="❯", tool_prefix="▏",
        desc="Sandstone — warm daylight stock, ochre signal, matte finish"),
    "highcontrast": dict(
        label="High Contrast", light=True, bg="#FFFFFF", fg="#000000", title="#000000",
        accent="#0043CE", secondary="#3C3C3C", tertiary="#7A1FA2", tint=0.0,
        ok="#0E6027", warn="#7A4A00", error="#A2191F",
        prompt_symbol="❯", tool_prefix="▎",
        desc="Maximum legibility — pure black on white, single blue signal, AAA"),
    "monochrom": dict(
        label="Monochrom", light=True, bg="#FAFAFA", fg="#1C1C1C", title="#000000",
        accent="#444444", secondary="#6A6A6A", tertiary="#2E2E2E",
        ok="#2E5E3A", warn="#6A5320", error="#7A2A2A",
        prompt_symbol="▪", tool_prefix="│",
        desc="Pure greyscale — no chroma at all, only weight and value"),
    # The signature theme. It lives here like every other identity so its light
    # pole is derived and repaired by the same code path — a hand-maintained
    # signature is the one that quietly loses the fixes.
    "oa27": dict(
        label="OpenAmer 2027", light=False, bg="#070B0A", fg="#DCEAE3", title="#F2FBF6",
        accent="#5BE7A9", secondary="#6E8579", tertiary="#A78BFA",
        ok="#46D68F", warn="#FFB86B", error="#FF6B6B",
        prompt_symbol="❯", tool_prefix="▏",
        desc="Signal Ink — acid mint on deep ink, the OpenAmer 2027 signature",
        branding={
            "agent_name": "OpenAmer 2027",
            "response_label": " ✦ OpenAmer 2027 ",
            "welcome": "Willkommen bei OpenAmer 2027 — Signal Ink",
            "goodbye": "Bis zum nächsten Mal",
            "help_header": "❯ OpenAmer 2027 — Commands",
        }),
}


def build(t: dict) -> dict[str, str]:
    """Derive the full 45-key palette for one theme, contrast-repaired."""
    light = t["light"]
    pole = LIGHT_POLE if light else DARK_POLE
    away = "#000000" if light else "#FFFFFF"   # direction that increases contrast
    bg, fg, accent = t["bg"], t["fg"], t["accent"]
    sec, ter, title = t["secondary"], t["tertiary"], t["title"]

    # Surface ladder: chrome sits slightly off the base toward the text side.
    bar_bg = mix(bg, away, 0.05)
    menu_bg = mix(bg, away, 0.07)
    menu_sel = mix(bg, accent, 0.30)
    sel_bg = mix(bg, accent, 0.14)

    border_raw = mix(bg, fg, 0.22)
    border = toward_pole(border_raw, pole, SOFT_MIN)
    # Measured against the surface it sits on, not the pole: a light ground makes
    # the same mix look far paler than on black.
    dim_floor = TEXT_MIN if light else SOFT_MIN
    dim = toward_pole(mix(bg, fg, 0.48), bg if light else pole, dim_floor)

    p = {
        "background": bg,
        "ui_accent": toward_pole(accent, pole, STRONG_MIN),
        "banner_accent": toward_pole(accent, pole, STRONG_MIN),
        "ui_tool": toward_pole(mix(accent, away, 0.18), pole, STRONG_MIN),
        "banner_title": toward_pole(title, pole, STRONG_MIN),
        "banner_text": toward_pole(fg, pole, STRONG_MIN),
        "ui_text": toward_pole(fg, pole, STRONG_MIN),
        "ui_label": toward_pole(sec, pole, STRONG_MIN),
        "ui_primary": toward_pole(title, pole, STRONG_MIN),
        "ui_thinking": toward_pole(ter, pole, STRONG_MIN),
        "banner_dim": dim,
        "ui_border": border,
        "banner_border": border,
        "ui_ok": toward_pole(t["ok"], pole, STRONG_MIN),
        "ui_warn": toward_pole(t["warn"], pole, SOFT_MIN),
        "ui_error": toward_pole(t["error"], pole, STRONG_MIN),
        "prompt": toward_pole(fg, pole, STRONG_MIN),
        "input_rule": toward_pole(accent, pole, SOFT_MIN),
        "response_border": border,
        "session_label": toward_pole(ter, pole, SOFT_MIN),
        "session_border": border,
        "status_bar_bg": bar_bg,
        "status_bar_text": fg,
        "status_bar_strong": accent,
        "status_bar_dim": dim,
        "status_bar_good": t["ok"],
        "status_bar_warn": t["warn"],
        "status_bar_bad": t["error"],
        "status_bar_critical": t["error"],
        "diff_added": mix(bg, t["ok"], 0.18),
        "diff_removed": mix(bg, t["error"], 0.18),
        "diff_added_word": toward_pole(t["ok"], pole, STRONG_MIN),
        "diff_removed_word": toward_pole(t["error"], pole, STRONG_MIN),
        "syntax_string": toward_pole(mix(accent, away, 0.22), pole, STRONG_MIN),
        "syntax_number": toward_pole(sec, pole, STRONG_MIN),
        "syntax_keyword": toward_pole(ter, pole, STRONG_MIN),
        "syntax_comment": dim,
        "completion_menu_bg": menu_bg,
        "completion_menu_current_bg": menu_sel,
        "completion_menu_meta_bg": bg,
        "completion_menu_meta_current_bg": menu_sel,
        "selection_bg": sel_bg,
        "shell_dollar": toward_pole(mix(accent, fg, 0.25), pole, STRONG_MIN),
        "spinner": accent,
        "voice_status_bg": bar_bg,
    }

    # status-bar keys render on bar_bg, so repair against that surface.
    p["status_bar_text"] = toward_pole(fg, bar_bg, SOFT_MIN)
    p["status_bar_strong"] = toward_pole(accent, bar_bg, STRONG_MIN)
    p["status_bar_dim"] = toward_pole(dim, bar_bg, dim_floor)
    # The semantic trio carries the same colours as ui_ok/warn/error but sits on
    # the bar, which is its own surface — un-repaired seeds only looked fine on
    # the dark originals and collapse on a mirrored palette.
    p["status_bar_good"] = toward_pole(t["ok"], bar_bg, STRONG_MIN)
    p["status_bar_warn"] = toward_pole(t["warn"], bar_bg, SOFT_MIN)
    p["status_bar_bad"] = toward_pole(t["error"], bar_bg, STRONG_MIN)
    p["status_bar_critical"] = toward_pole(t["error"], bar_bg, STRONG_MIN)

    # Fills must stay on the palette's side of the polarity.
    if not light:
        for k in ("diff_added", "diff_removed", "selection_bg", "completion_menu_current_bg"):
            if lum(p[k]) > 0.35:
                p[k] = mix(p[k], bg, 0.5)
    else:
        for k in ("diff_added", "diff_removed", "selection_bg", "completion_menu_current_bg"):
            if lum(p[k]) < 0.40:
                p[k] = mix(p[k], bg, 0.5)

    # Selection chip must be distinguishable from the menu surface it sits on —
    # measured against that surface, not the pole.
    if contrast(p["completion_menu_current_bg"], p["completion_menu_bg"]) < CHIP_MIN:
        p["completion_menu_current_bg"] = toward_pole(
            mix(menu_bg, accent, 0.45), p["completion_menu_bg"], CHIP_MIN)

    return p


def audit(p: dict[str, str], light: bool) -> list[str]:
    pole = LIGHT_POLE if light else DARK_POLE
    problems: list[str] = []

    missing = REQUIRED_KEYS - p.keys()
    if missing:
        problems.append(f"missing keys: {sorted(missing)}")

    if not light:
        for k in STRONG_FG:
            r = contrast(p[k], pole)
            if r < STRONG_MIN:
                problems.append(f"{k}={p[k]} {r:.2f} < {STRONG_MIN}")
        for k in SOFT_FG:
            r = contrast(p[k], pole)
            if r < SOFT_MIN:
                problems.append(f"{k}={p[k]} {r:.2f} < {SOFT_MIN}")

    sb = p["status_bar_bg"]
    for k, floor in (("status_bar_text", SOFT_MIN), ("status_bar_strong", STRONG_MIN),
                     ("status_bar_dim", SOFT_MIN)):
        r = contrast(p[k], sb)
        if r < floor:
            problems.append(f"{k} on bar {r:.2f} < {floor}")

    for k in FILLS:
        v = lum(p[k])
        if light and v < 0.40:
            problems.append(f"{k} dark fill in light palette (lum {v:.2f})")
        if not light and v > 0.35:
            problems.append(f"{k} light fill in dark palette (lum {v:.2f})")

    chip = contrast(p["completion_menu_current_bg"], p["completion_menu_bg"])
    if chip < CHIP_MIN:
        problems.append(f"selection chip indistinguishable ({chip:.2f})")

    # WCAG AA for real body text on the app background (stronger than the floor).
    for k in ("banner_text", "ui_text"):
        r = contrast(p[k], p["background"])
        if r < 4.5:
            problems.append(f"{k} body text only {r:.2f}:1 on background (< AA 4.5)")

    return problems


def mirror(t: dict) -> dict:
    """The same identity on the opposite pole.

    The hue is what makes a theme recognisable, so it is carried over rather
    than replaced: a dark ground becomes the ink of the light variant, and vice
    versa. Accents are left untouched — `build` re-repairs their contrast
    against the new pole, which is the one thing that must not be mirrored
    blindly (a mint that reads on black usually fails on paper).
    """
    m = dict(t)
    # The ground of the mirrored pole is tinted with the theme's ACCENT, not with
    # its old background: a near-black background has almost no hue to carry over,
    # which is how a mirrored "Signal Ink" ended up as anonymous #EEEEEE. Themes
    # that must stay pure (AAA white) set tint=0.
    tint = t.get("tint", 0.05)
    if t["light"]:  # light -> dark: bright ground becomes the foreground
        m["light"] = False
        m["bg"] = mix("#080A0B", t["accent"], tint)
        m["fg"] = mix(t["bg"], "#FFFFFF", 0.12)
        m["title"] = mix(t["bg"], "#FFFFFF", 0.34)
    else:  # dark -> light: the dark ground is the ink, the paper takes the hue
        m["light"] = True
        m["bg"] = mix("#FFFFFF", t["accent"], tint)
        m["fg"] = mix(t["bg"], "#000000", 0.25)
        m["title"] = mix(t["bg"], "#000000", 0.55)
    return m


def yaml_for(name: str, t: dict, p: dict[str, str], alt: dict[str, str]) -> str:
    light = t["light"]
    polarity = "light" if light else "dark"
    # One skin file carries BOTH poles: the desktop app pairs colors/darkColors
    # for its light-dark-system toggle, and the TUI reads the same overlay for a
    # light terminal. `background` rides along because it is what tells a
    # consumer which pole the block is.
    overlay_key = "dark_colors" if light else "light_colors"
    overlay = ["background"] + sorted(REQUIRED_KEYS)
    out = [
        f"# OpenAmer {t['label']} — {polarity} theme",
        f"# {t['desc']}",
        "# Generated by scripts/skins/build_theme_catalog.py — audit-clean by construction.",
        "",
        f"name: {name}",
        f"description: {t['label']} - {t['desc']}",
        "",
        "colors:",
    ]
    out += [f'  {k}: "{v}"' for k, v in p.items()]
    out += ["", f"{overlay_key}:"]
    out += [f'  {k}: "{alt[k]}"' for k in overlay]
    # A theme may carry its own voice (the signature skin does); everything else
    # gets the label-derived default.
    b = t.get("branding") or {}
    lbl = t["label"]
    agent_name = b.get("agent_name", f"OpenAmer {lbl}")
    welcome = b.get("welcome", f"OpenAmer {lbl}")
    out += [
        "",
        "branding:",
        f'  agent_name: "{agent_name}"',
        f'  prompt_symbol: "{t["prompt_symbol"]}"',
        f'  response_label: "{b.get("response_label", "")}"',
        f'  welcome: "{welcome}"',
        f'  goodbye: "{b.get("goodbye", "Bis zum nächsten Mal")}"',
        f'  help_header: "{b.get("help_header", "OpenAmer Commands")}"',
        "",
        f'tool_prefix: "{t["tool_prefix"]}"',
        "",
    ]
    return "\n".join(out)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=None, help="output skins dir")
    ap.add_argument("--report", action="store_true")
    ap.add_argument("--write", action="store_true")
    args = ap.parse_args()

    out_dir = Path(args.out) if args.out else Path(__file__).resolve().parents[2] / "skins"
    report, bad = {}, 0

    for name, t in THEMES.items():
        p = build(t)
        alt = build(mirror(t))
        # Both poles are shippable or the theme is not: a skin that fails on
        # paper is exactly the half-finished thing this catalog must not ship.
        problems = audit(p, t["light"]) + audit(alt, not t["light"])
        report[name] = {
            "label": t["label"], "light": t["light"], "keys": len(p),
            "background": p["background"], "accent": p["ui_accent"],
            "body_contrast": round(contrast(p["banner_text"], p["background"]), 2),
            "accent_contrast": round(contrast(p["ui_accent"], p["background"]), 2),
            "problems": problems,
        }
        if problems:
            bad += 1
        if args.write and not problems:
            d = out_dir / f"{name}.yaml"
            d.parent.mkdir(parents=True, exist_ok=True)
            d.write_text(yaml_for(name, t, p, alt), encoding="utf-8", newline="\n")

    if args.report:
        for name, r in report.items():
            status = "OK " if not r["problems"] else "FAIL"
            pol = "light" if r["light"] else "dark "
            print(f"{status} {name:9s} {pol} bg={r['background']} accent={r['accent']} "
                  f"body={r['body_contrast']:>5}:1 accent_c={r['accent_contrast']:>5}:1 keys={r['keys']}")
            for pr in r["problems"]:
                print(f"       - {pr}")
    else:
        print(json.dumps(report, indent=2))

    if args.write and bad == 0:
        print(f"\nwrote {len(THEMES)} skins to {out_dir}")

    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
