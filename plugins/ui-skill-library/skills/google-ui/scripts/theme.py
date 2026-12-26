"""Validate this skill's role pairs or export scoped CSS. Python 3.9+, stdlib."""
from pathlib import Path
import argparse
import json
import re
import sys

DEFAULT = Path(__file__).resolve().parents[1] / 'assets' / 'theme.json'

def luminance(hex_value):
    if not isinstance(hex_value, str) or not re.fullmatch(r'#[0-9a-fA-F]{6}', hex_value):
        raise ValueError(f'expected opaque #RRGGBB, got {hex_value!r}')
    channels = [int(hex_value[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    linear = [c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in channels]
    return sum(a * b for a, b in zip(linear, (.2126, .7152, .0722)))

def ratio(x, y):
    lo, hi = sorted((luminance(x), luminance(y)))
    return (hi + .05) / (lo + .05)

def check(theme):
    schemes = theme['schemes']
    if set(schemes) != {'light', 'dark'} or set(schemes['light']) != set(schemes['dark']):
        raise ValueError('light and dark must share keys')
    if not theme['checks']:
        raise ValueError('no pairs to check')
    bad = []
    for scheme, roles in schemes.items():
        for color in roles.values():
            luminance(color)
        results = []
        for foregrounds, backgrounds, threshold in theme['checks']:
            for fg in foregrounds.split():
                for bg in backgrounds.split():
                    r = ratio(roles[fg], roles[bg])
                    results.append((r / threshold, fg, bg, r, threshold))
                    if r < threshold:
                        bad.append(f'{scheme} {fg}/{bg} {r:.5f} < {threshold}')
        _, fg, bg, r, minimum = min(results)
        print(f'{scheme}: {len(results)} pairs, least margin {fg}/{bg} {r:.3f} (need {minimum})', file=sys.stderr)
    return bad

def css(theme):
    def rule(selector, pairs):
        body = '\n'.join(f'  --gu-{key}: {val};' for key, val in pairs.items())
        return f'{selector} {{\n{body}\n}}'
    scale = {k: f'{v}px' for k, v in theme['px'].items()}
    scale.update({f't-{k}': f'{v}ms' for k, v in theme['ms'].items()})
    scale.update({f'ease-{k}': v for k, v in theme['curves'].items()})
    for name, (size, height, weight) in theme['typePx'].items():
        scale[f'{name}-size'] = f'{size / 16:g}rem'
        scale[f'{name}-lh'] = f'{height / size:.4f}'
        scale[f'{name}-weight'] = weight
    blocks = [rule('.gu', scale), rule('.gu, .gu[data-theme="light"]', theme['schemes']['light']),
              rule('.gu[data-theme="dark"]', theme['schemes']['dark'])]
    blocks.append('@media (prefers-color-scheme: dark) {\n' +
                  rule('.gu:not([data-theme]), .gu[data-theme="auto"]', theme['schemes']['dark']) + '\n}')
    blocks.append('@media (prefers-reduced-motion: reduce) {\n' +
                  rule('.gu', {f't-{name}': '0ms' for name in theme['ms']}) + '\n}')
    return '\n\n'.join(blocks)

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('mode', choices=['check', 'css', 'demo', 'ratio'])
    p.add_argument('colors', nargs='*', help='two quoted hex colors in ratio mode')
    p.add_argument('--theme', type=Path, default=DEFAULT, help='trusted copy of the token file')
    p.add_argument('--out', type=Path, help='create a new CSS or demo HTML file, refuses overwrite')
    args = p.parse_args()
    if args.mode == 'ratio':
        if len(args.colors) != 2 or args.out:
            p.error("use ratio '#111111' '#ffffff'")
        print(f'{ratio(*args.colors):.6f}:1')
        return 0
    if args.colors or (args.out and args.mode == 'check'):
        p.error('invalid positional colors or output option')
    data = json.loads(args.theme.read_text(encoding='utf-8'))
    errors = check(data)
    if errors:
        print('\n'.join(errors), file=sys.stderr)
        return 1
    if args.mode in ('css', 'demo'):
        result = css(data)
        if args.mode == 'demo':
            template = (DEFAULT.parent / 'workspace.html').read_text(encoding='utf-8')
            marker = '/* INSERT_THEME */'
            if template.count(marker) != 1:
                raise ValueError('missing demo theme marker')
            result = template.replace(marker, result)
        if args.out:
            with args.out.open('x', encoding='utf-8', newline='\n') as f:
                f.write(result + '\n')
        else:
            print(result)
    return 0

if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8', newline='\n')
    try:
        sys.exit(main())
    except (OSError, ValueError, KeyError, TypeError) as exc:
        sys.exit(f'Invalid theme or output: {exc}')
