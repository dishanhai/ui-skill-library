#!/usr/bin/env python3
"""Check the Ore UI opaque palette contract or print its generated CSS block.

Python 3.8+, standard library only. No writes or network calls.
"""
import argparse
import json
from pathlib import Path
import re
import sys

ASSETS = Path(__file__).resolve().parents[1] / "assets"
KEYS = """
background surface surface-raised surface-recessed border highlight shadow
primary secondary destructive warning success disabled focus selected
text-primary text-secondary text-disabled ink on-action edge primary-rim
primary-base danger-rim danger-base error secondary-base wash
""".split()
BUILTINS = ("classic", "industrial", "cosmic")
SURFACES = ("background", "surface", "surface-raised", "surface-recessed")
DARK = SURFACES + ("wash",)
# Thresholds are the package's chosen constraints, not a WCAG conformance test.
GROUPS = (
    (4.5, ("text-primary", "text-secondary", "success", "warning", "selected"), DARK),
    (4.5, ("error",), SURFACES),
    (4.5, ("text-disabled",), ("disabled",)),
    (4.5, ("ink",), ("secondary", "selected", "success", "warning", "error")),
    (4.5, ("on-action",), ("primary", "destructive")),
    (3.0, ("edge",), DARK),
    (3.0, ("focus",), DARK + ("border",)),
    (3.0, ("selected",), ("primary",)),
    (3.0, ("primary",), ("secondary",)),
)
PAIRS = tuple((fg, bg, limit) for limit, fronts, backs in GROUPS
              for fg in fronts for bg in backs)
BEVELS = (
    ("primary-rim", "primary", "primary-base"),
    ("highlight", "secondary", "secondary-base"),
    ("danger-rim", "destructive", "danger-base"),
    ("highlight", "selected", "shadow"),
)
HEADER = "/* Generated color block from tokens.json. See scripts/audit.py. */"


def unique_object(items):
    result = {}
    for key, value in items:
        if key in result:
            raise ValueError(f"duplicate JSON key {key!r}")
        result[key] = value
    return result


def read_themes(path):
    data = json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=unique_object)
    if not isinstance(data, dict) or type(data.get("version")) is not int or data["version"] != 1:
        raise ValueError("expected tokens version 1")
    if data.get("defaultTheme") != "classic":
        raise ValueError("defaultTheme must remain classic")
    themes = data.get("themes")
    if not isinstance(themes, dict) or not set(BUILTINS).issubset(themes):
        raise ValueError("themes must include classic, industrial, cosmic")
    for name, colors in themes.items():
        if not re.fullmatch(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*", name):
            raise ValueError(f"unsafe or invalid theme id {name!r}")
        if not isinstance(colors, dict):
            raise ValueError(f"{name}: expected a color object")
        if set(colors) != set(KEYS):
            missing = sorted(set(KEYS) - colors.keys())
            extra = sorted(colors.keys() - set(KEYS))
            raise ValueError(f"{name}: missing={missing!r} extra={extra!r}")
        for key, value in colors.items():
            if not isinstance(value, str) or not re.fullmatch(r"#[0-9A-Fa-f]{6}", value):
                raise ValueError(f"{name}.{key}: expected opaque #RRGGBB")
    return themes


def luminance(hex_color):
    def linear(channel):
        c = channel / 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = (linear(int(hex_color[i:i+2], 16)) for i in (1, 3, 5))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    return (max(a, b) + 0.05) / (min(a, b) + 0.05)


def check_colors(themes, details):
    problems = []
    for name, colors in themes.items():
        values = {key: luminance(color) for key, color in colors.items()}
        for fg, bg, threshold in PAIRS:
            ratio = contrast(values[fg], values[bg])
            line = f"{name} {fg} / {bg}: {ratio:.4f}:1 (min {threshold:g}:1)"
            if ratio < threshold:
                problems.append(line)
            elif details:
                print("PASS", line)
        for rim, face, base in BEVELS:
            if not values[rim] > values[face] > values[base]:
                problems.append(f"{name}: expected luminance {rim} > {face} > {base}")
    return problems


def css_block(themes, only=None):
    lines = [] if only else [HEADER]
    for name, colors in themes.items():
        if only and only != name:
            continue
        prefix = ":root, " if name == "classic" else ""
        lines.append(prefix + '[data-theme="' + name + '"] {')
        lines.extend(f"  --ore-{key}: {colors[key]};" for key in KEYS)
        lines.append("}")
    return "\n".join(lines) + "\n"


def check_css(path, themes):
    # Compare the deterministic generated prefix, never parse arbitrary stylesheets.
    css = path.read_text(encoding="utf-8-sig")
    expected = css_block(themes)
    if not css.startswith(expected):
        lines = css.splitlines(keepends=True)
        for number, wanted in enumerate(expected.splitlines(keepends=True), 1):
            if number > len(lines) or lines[number-1] != wanted:
                return [f"{path}:{number}: generated block mismatch, expected {wanted.strip()!r}"]
    rest = re.sub(r"/\*.*?\*/", "", css[len(expected):], flags=re.S)
    duplicate = re.search(r"--ore-(?:" + "|".join(KEYS) + r")\s*:", rest)
    if duplicate:
        return [f"{path}: duplicate color declaration outside header: {duplicate[0]}"]
    return []


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tokens", type=Path, default=ASSETS / "tokens.json")
    parser.add_argument("--css", type=Path, help="stylesheet to check (default: assets/ore-ui.css)")
    outputs = parser.add_mutually_exclusive_group()
    outputs.add_argument("--details", action="store_true", help="list all checked ratios")
    outputs.add_argument("--emit-css", action="store_true",
                         help="print generated color block instead of checking CSS")
    parser.add_argument("--theme", help="with --emit-css, print only this theme's selector")
    args = parser.parse_args()
    if args.theme is not None and not args.emit_css:
        parser.error("--theme requires --emit-css")
    if args.css is not None and args.emit_css:
        parser.error("--css is only used in check mode")
    try:
        themes = read_themes(args.tokens)
        if args.theme is not None and args.theme not in themes:
            raise ValueError(f"unknown theme {args.theme!r}")
        problems = check_colors(themes, args.details)
        if not args.emit_css:
            problems.extend(check_css(args.css or ASSETS / "ore-ui.css", themes))
    except (ValueError, OSError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2
    if problems:
        for problem in problems:
            print(f"FAIL: {problem}", file=sys.stderr)
        return 1
    if args.emit_css:
        sys.stdout.write(css_block(themes, args.theme))
    else:
        print(f"PASS: {len(themes)} themes x {len(KEYS)} colors, "
              f"{len(themes)*len(PAIRS)} contrast pairs, "
              f"{len(themes)*len(BEVELS)} bevel orders, CSS header in sync")
    return 0


if __name__ == "__main__":
    sys.exit(main())
