#!/usr/bin/env python3
"""Mirror a light palette into another skin's light_colors overlay.

The desktop app is single-mode, but the TUI follows a light terminal through
light_colors (SkinConfig). Those overlays may only carry the 28 TUI keys the
palette suite audits, so this filters to them.
"""
import sys
import yaml

# Mirrors test_skin_palettes.REQUIRED_KEYS; an overlay with any other key is
# rejected by test_overlay_keys_and_fill_polarity.
KEYS = """banner_accent banner_border banner_dim banner_text banner_title
completion_menu_bg completion_menu_current_bg input_rule prompt response_border
selection_bg session_border session_label shell_dollar status_bar_bad
status_bar_bg status_bar_critical status_bar_dim status_bar_good status_bar_strong
status_bar_text status_bar_warn ui_accent ui_error ui_label ui_ok ui_warn
voice_status_bg""".split()


def block(palette):
    rows = ["light_colors:"]
    for key in KEYS:
        rows.append(f'  {key}: "{palette[key]}"')
    return rows


def upsert(text, rows):
    lines = text.split("\n")
    start = next((i for i, l in enumerate(lines) if l.startswith("light_colors:")), None)
    if start is None:
        at = next((i for i, l in enumerate(lines) if l.startswith("branding:")), len(lines))
        return "\n".join(lines[:at] + rows + [""] + lines[at:])
    end = start + 1
    while end < len(lines) and (not lines[end].strip() or lines[end][0] == " "):
        end += 1
    return "\n".join(lines[:start] + rows + [""] + lines[end:])


def main(src, dst):
    palette = yaml.safe_load(open(src, encoding="utf-8"))["colors"]
    missing = [k for k in KEYS if k not in palette]
    if missing:
        raise SystemExit(f"{src} lacks overlay keys: {missing}")
    path = open(dst, encoding="utf-8").read()
    open(dst, "w", encoding="utf-8", newline="\n").write(upsert(path, block(palette)))
    back = yaml.safe_load(open(dst, encoding="utf-8"))
    assert len(back["light_colors"]) == len(KEYS), "overlay key count drifted"
    print(f"attached {len(KEYS)} light keys from {src} into {dst}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
