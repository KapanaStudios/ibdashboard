#!/usr/bin/env python3
"""
IB Teaching Hub — Automated Per-Class Color System & WCAG AA Validator

Verifies:
1. Every class in ib-teaching-hub/classes.json defines a valid `color` palette slot
   present in shared/tokens.css across all 4 theme modes (Warm Light/Dark, Classic Light/Dark)
   and a corresponding SVG icon key in shared/icons.js.
2. Every named palette slot across all 4 theme modes meets WCAG 2.1 AA (>= 4.5:1)
   contrast against --surface, --bg, and --accent-ink.
3. All active classes in classes.json maintain >= 28 deg OKLCH perceptual hue separation
   in every theme mode and do not collide with semantic status colors (--warn / --danger).
"""

from __future__ import annotations

import json
import math
import re
import sys
from pathlib import Path
from typing import Dict, List, Tuple

HUB_ROOT = Path(__file__).resolve().parent.parent
TOKENS_PATH = HUB_ROOT / "shared" / "tokens.css"
ICONS_PATH = HUB_ROOT / "shared" / "icons.js"
CLASSES_PATH = HUB_ROOT / "classes.json"

MODES = {
    "Warm Light": {
        "surface": "#fffdf9",
        "bg": "#f6f3ec",
        "ink": "#fffdf9",
        "prefix": "",
        "warn": "#a16207",
        "danger": "#9f2c2c",
    },
    "Warm Dark": {
        "surface": "#1d1b18",
        "bg": "#151412",
        "ink": "#151412",
        "prefix": '[data-theme="dark"] ',
        "warn": "#e0b05c",
        "danger": "#df8282",
    },
    "Classic Light": {
        "surface": "#ffffff",
        "bg": "#f6f7fb",
        "ink": "#ffffff",
        "prefix": '[data-style="classic"] ',
        "warn": "#d97706",
        "danger": "#dc2626",
    },
    "Classic Dark": {
        "surface": "#111827",
        "bg": "#0b1120",
        "ink": "#0b1120",
        "prefix": '[data-style="classic"][data-theme="dark"] ',
        "warn": "#fbbf24",
        "danger": "#f87171",
    },
}

MIN_CONTRAST_AA = 4.5
MIN_ACTIVE_HUE_GAP_DEG = 28.0


def hex_to_rgb01(h: str) -> Tuple[float, float, float]:
    h = h.lstrip("#")
    return (int(h[0:2], 16) / 255.0, int(h[2:4], 16) / 255.0, int(h[4:6], 16) / 255.0)


def rgb255_to_hex(rgb: Tuple[int, int, int]) -> str:
    return "#{:02x}{:02x}{:02x}".format(*rgb)


def srgb_to_linear(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def rel_luminance(h: str) -> float:
    r, g, b = (srgb_to_linear(c) for c in hex_to_rgb01(h))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast_ratio(h1: str, h2: str) -> float:
    l1, l2 = rel_luminance(h1), rel_luminance(h2)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def hex_to_oklch(h: str) -> Tuple[float, float, float]:
    r, g, b = (srgb_to_linear(c) for c in hex_to_rgb01(h))
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = l ** (1 / 3), m ** (1 / 3), s ** (1 / 3)
    L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
    a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
    b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    return L, math.hypot(a, b_), (math.degrees(math.atan2(b_, a)) + 360.0) % 360.0


def hue_diff(h1: float, h2: float) -> float:
    d = abs(h1 - h2)
    return min(d, 360.0 - d)


def parse_tokens(css: str) -> Dict[str, Dict[str, Tuple[int, int, int]]]:
    """Parse `[prefix][data-color="slot"] ... { --accent-rgb: R, G, B; }` rules."""
    result: Dict[str, Dict[str, Tuple[int, int, int]]] = {m: {} for m in MODES}
    rule_re = re.compile(r"^([^{\n]+)\{\s*--accent-rgb:\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*;\s*\}", re.MULTILINE)
    for match in rule_re.finditer(css):
        selectors = [s.strip() for s in match.group(1).split(",")]
        rgb = (int(match.group(2)), int(match.group(3)), int(match.group(4)))
        for sel in selectors:
            m_color = re.search(r'\[data-color="([a-z0-9-]+)"\]', sel)
            if not m_color:
                continue
            slot = m_color.group(1)
            prefix = sel[: m_color.start()]
            for mode_name, mode_cfg in MODES.items():
                if prefix == mode_cfg["prefix"]:
                    result[mode_name][slot] = rgb
    return result


def parse_icon_keys(js: str) -> set[str]:
    m = re.search(r"const\s+PATHS\s*=\s*\{(.*?)\n  \};", js, re.DOTALL)
    if not m:
        return set()
    block = m.group(1)
    return {a or b for a, b in re.findall(r"^\s*(?:'([a-z0-9-]+)'|([a-z0-9-]+))\s*:\s*`", block, re.MULTILINE)}


def main() -> int:
    errors: List[str] = []
    tokens_css = TOKENS_PATH.read_text(encoding="utf-8")
    icons_js = ICONS_PATH.read_text(encoding="utf-8")
    classes_cfg = json.loads(CLASSES_PATH.read_text(encoding="utf-8"))

    slots_by_mode = parse_tokens(tokens_css)
    icon_keys = parse_icon_keys(icons_js)
    all_slots = sorted({slot for mode_map in slots_by_mode.values() for slot in mode_map})

    if not all_slots:
        print("ERROR: No [data-color] slots parsed from shared/tokens.css", file=sys.stderr)
        return 1

    print(f"Found {len(all_slots)} palette slots in shared/tokens.css: {', '.join(all_slots)}")

    # 1. Verify every slot exists in all 4 modes and meets WCAG 2.1 AA
    for mode_name, mode_cfg in MODES.items():
        mode_map = slots_by_mode[mode_name]
        print(f"\n[{mode_name}]")
        for slot in all_slots:
            if slot not in mode_map:
                errors.append(f"Missing slot '{slot}' in {mode_name}")
                continue
            hx = rgb255_to_hex(mode_map[slot])
            c_surf = contrast_ratio(hx, mode_cfg["surface"])
            c_bg = contrast_ratio(hx, mode_cfg["bg"])
            c_ink = contrast_ratio(hx, mode_cfg["ink"])
            L, C, H = hex_to_oklch(hx)
            status = "PASS"
            if min(c_surf, c_bg, c_ink) < MIN_CONTRAST_AA:
                status = "FAIL"
                errors.append(
                    f"{mode_name} slot '{slot}' ({hx}) failed WCAG AA: "
                    f"surface={c_surf:.2f}, bg={c_bg:.2f}, ink={c_ink:.2f}"
                )
            print(
                f"  {slot:10s} {hx}  OKLCH({L:.2f}, {C:.2f}, {H:5.1f}°)  "
                f"surf={c_surf:5.2f} bg={c_bg:5.2f} ink={c_ink:5.2f}  [{status}]"
            )

    # 2. Verify classes.json registrations, icons, and active-class hue separation
    active_classes = classes_cfg.get("classes", [])
    print(f"\nValidating {len(active_classes)} registered classes in classes.json...")
    active_slots: List[Tuple[str, str]] = []
    for cls in active_classes:
        slug = cls.get("slug", "")
        color = cls.get("color", "")
        icon = cls.get("icon", slug)
        if not color:
            errors.append(f"Class '{slug}' is missing a 'color' palette slot in classes.json")
        elif color not in all_slots:
            errors.append(f"Class '{slug}' references unknown color slot '{color}'")
        else:
            active_slots.append((slug, color))
        if icon not in icon_keys:
            errors.append(f"Class '{slug}' icon '{icon}' not found in shared/icons.js PATHS")
        if slug not in icon_keys and icon == slug:
            errors.append(f"Class '{slug}' slug icon not found in shared/icons.js PATHS")

    # Check duplicate slots among active classes
    seen_slots: Dict[str, str] = {}
    for slug, slot in active_slots:
        if slot in seen_slots:
            errors.append(f"Active classes '{seen_slots[slot]}' and '{slug}' share the same color slot '{slot}'")
        seen_slots[slot] = slug

    # Check perceptual OKLCH hue gaps and status-color collisions
    for mode_name, mode_cfg in MODES.items():
        mode_map = slots_by_mode[mode_name]
        active_hues: List[Tuple[str, str, float]] = []
        for slug, slot in active_slots:
            if slot not in mode_map:
                continue
            hx = rgb255_to_hex(mode_map[slot])
            _, _, H = hex_to_oklch(hx)
            active_hues.append((slug, hx, H))
            if hx.lower() == mode_cfg["warn"].lower():
                errors.append(f"{mode_name}: class '{slug}' ({hx}) collides exactly with --warn")
            if hx.lower() == mode_cfg["danger"].lower():
                errors.append(f"{mode_name}: class '{slug}' ({hx}) collides exactly with --danger")

        min_gap = 360.0
        min_pair = ("", "")
        for i in range(len(active_hues)):
            for j in range(i + 1, len(active_hues)):
                gap = hue_diff(active_hues[i][2], active_hues[j][2])
                if gap < min_gap:
                    min_gap = gap
                    min_pair = (active_hues[i][0], active_hues[j][0])
                if gap < MIN_ACTIVE_HUE_GAP_DEG:
                    errors.append(
                        f"{mode_name}: active classes '{active_hues[i][0]}' and '{active_hues[j][0]}' "
                        f"are only {gap:.1f}° apart in OKLCH (min {MIN_ACTIVE_HUE_GAP_DEG:.0f}°)"
                    )
        print(f"  {mode_name:14s} min active OKLCH hue gap: {min_gap:5.1f}° ({min_pair[0]} vs {min_pair[1]})")

    if errors:
        print("\nVALIDATION FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print("\nALL COLOR TOKEN CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
