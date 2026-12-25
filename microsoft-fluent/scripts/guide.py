"""Select whole sections from this skill. Offline, stdlib, Python 3.9+."""
from pathlib import Path
import argparse
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
SEPARATOR = re.compile(r'^## ([a-z][a-z0-9-]*) · (.+)$', re.M)

# Named shortcuts contain selectors only. Resolve text from one source.
SETS = {
    '@start': 'system/intent system/hierarchy',
    '@mica': 'material/choice material/fallback implementation/winui',
    '@title': 'windows/frame layout/dpi',
    '@nav': 'windows/nav layout/fit',
    '@compact': 'layout/fit layout/reflow command/priority',
    '@settings': 'settings/groups settings/save',
    '@files': 'explorer/files explorer/list',
    '@search': 'explorer/search access/keyboard',
    '@office': 'office/ribbon office/editor',
    '@teams': 'teams/messages teams/presence',
    '@copilot': 'copilot/composer copilot/stream copilot/action',
    '@data': 'data/grid data/telemetry',
    '@theme': 'visual/theme material/composite access/contrast',
    '@icons': 'visual/icons visual/geometry',
    '@motion': 'motion/flows motion/timing',
    '@async': 'feedback/status contracts/events',
    '@a11y': 'access/contrast access/keyboard access/inclusive',
    '@review': 'audit/evidence audit/matrix',
    '@web': 'implementation/react material/fallback',
    '@patch': 'contracts/scope samples/patch',
}

def catalog():
    modules = {}
    for file in sorted((ROOT / 'references').glob('*.md')):
        s = file.read_text(encoding='utf-8').strip()
        labels = list(SEPARATOR.finditer(s))
        if not labels or len(labels) != len(re.findall(r'^## ', s, re.M)):
            raise ValueError(f'bad headings in {file.name}')
        parts = {}
        for i, match in enumerate(labels):
            key = match[1]
            if key in parts:
                raise ValueError(f'duplicate section {file.stem}/{key}')
            end = labels[i + 1].start() if i + 1 < len(labels) else len(s)
            parts[key] = s[match.start():end].strip()
        modules[file.stem] = (s[:labels[0].start()].strip(), parts)
    if not modules:
        raise ValueError('no reference modules')
    return modules

def pick(modules, names):
    chosen = {}
    for name in (token for arg in names for token in SETS.get(arg, arg).split(' ')):
        module, slash, key = name.partition('/')
        if module not in modules or (slash and key not in modules[module][1]):
            raise ValueError(f'unknown selector {name!r}, use --list')
        slots = chosen.setdefault(module, {})
        parts = modules[module][1]
        slots.update({key: parts[key]} if slash else parts)
    return '\n\n'.join('\n\n'.join([modules[k][0], *v.values()]) for k, v in chosen.items()) + '\n'

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('selectors', nargs='*', metavar='MODULE[/SECTION]')
    p.add_argument('--list', action='store_true', help='list selectors and character sizes')
    p.add_argument('--count', action='store_true', help='only print character counts')
    p.add_argument('--max-chars', type=int, help='refuse oversized output, no truncation')
    args = p.parse_args()
    try:
        modules = catalog()
        if args.list or not args.selectors:
            if args.selectors or args.count or args.max_chars is not None:
                p.error('supply selectors for --count or --max-chars, use --list alone')
            for alias, selectors in SETS.items():
                print(f'{alias} [{len(pick(modules, [alias]))}] {selectors}')
            for name, (_, parts) in modules.items():
                labels = ' '.join(f'{k}({len(v)})' for k, v in parts.items())
                print(f'{name} [{len(pick(modules,[name]))}] {labels}')
            return
        content = pick(modules, args.selectors)
        if args.max_chars is not None and len(content) > args.max_chars:
            p.error(f'{len(content)} chars exceeds {args.max_chars}, choose fewer whole sections')
        if args.count:
            print(f'{len(content)} selected / {len(pick(modules, modules))} full reference characters')
        else:
            sys.stdout.write(content)
    except (OSError, ValueError) as exc:
        p.error(str(exc))

if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8', newline='\n')
    main()
