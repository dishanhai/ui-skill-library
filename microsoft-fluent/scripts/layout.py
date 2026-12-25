"""Compute candidate pane allocations in a single logical coordinate space."""
from pathlib import Path
import argparse
import json

DEFAULT = json.loads((Path(__file__).resolve().parents[1]/'assets/theme.json').read_text(encoding='utf-8'))['shell']

def fit(width, values, priority='detail'):
    if width <= 0 or any(a < 0 for a in values.values()):
        raise ValueError('positive width and non-negative parameters required')
    if values['main'] == 0 or values['rail'] == 0 or values['nav'] < values['rail']:
        raise ValueError('main > 0 and nav >= rail > 0 required')
    navs = [('expanded', values['nav']), ('rail', values['rail'])]
    candidates = [(name, nav, detail) for name, nav in navs for detail in (values['detail'], 0)]
    if priority == 'detail':
        candidates.sort(key=lambda x: -x[2])
    if priority == 'hidden':
        candidates = [c for c in candidates if c[-1] == 0]
    candidates.append(('overlay', 0, 0))
    trials = []
    for mode, nav, detail in candidates:
        inset = values['margin'] if nav else min(values['compactMargin'], (width-1)//2)
        gaps = ((nav > 0) + (detail > 0))*values['gap']
        free = width - 2*inset - gaps - nav - detail
        floor = width - free + values['main']
        trials.append({'navigation':mode, 'inspector':detail,'needs':floor})
        if free >= values['main'] or mode == 'overlay':
            assert 2*inset+gaps+free+nav+detail == width
            return {'available':width, 'mode':mode, 'nav':nav,'main':free,'detail':detail,
                    'marginEach':inset,'gapsTotal':gaps,'reflow':free < values['main'],
                    'tried':trials}

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('widths', type=int, nargs='+', help='available widths after host reservations')
    p.add_argument('--priority', choices=['detail','nav','hidden'], default='detail',
                   help='keep the inspector when possible, favor expanded nav, or omit the inspector')
    for key in DEFAULT:
        p.add_argument('--'+key, type=int, default=DEFAULT[key])
    args=p.parse_args()
    values={key:vars(args)[key] for key in DEFAULT}
    try:
        print(json.dumps([fit(w,values,args.priority) for w in args.widths], indent=2))
    except ValueError as e:
        p.error(str(e))

if __name__=='__main__':
    main()
