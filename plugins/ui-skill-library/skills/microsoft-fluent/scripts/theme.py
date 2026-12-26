"""Check opaque theme pairs, compute contrast, export local CSS. Python 3.9+."""
import argparse
import json
from pathlib import Path
import re
import sys
import math

DEFAULT=Path(__file__).resolve().parents[1]/'assets/theme.json'

def rgb(color):
    if not (isinstance(color,str) and re.fullmatch('#[0-9A-Fa-f]{6}',color)):
        raise ValueError('expected opaque #RRGGBB')
    return [int(color[i:i+2],16)/255 for i in (1,3,5)]

def luma(color):
    c=[v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in rgb(color)]
    return sum(a*b for a,b in zip(c,(.2126,.7152,.0722)))

def contrast(a,b):
    lo,hi=sorted((luma(a),luma(b)))
    return (hi+.05)/(lo+.05)

def check(data):
    template=json.loads(DEFAULT.read_text(encoding='utf-8'))
    if set(data['schemes']) != {'light','dark'}:
        raise ValueError('light and dark required')
    for group in ['geometry','type','curves','time']:
        if set(data[group]) != set(template[group]):
            raise ValueError('unexpected or missing scale key in '+group)
    for key, val in data['curves'].items():
        if not re.fullmatch(r'cubic-bezier\([0-9 .,-]+\)', val):
            raise ValueError('invalid easing in '+key)
        nums=[float(x) for x in val[13:-1].split(',')]
        if len(nums)!=4 or not all(math.isfinite(v) for v in nums) or not all(0<=nums[i]<=1 for i in [0,2]):
            raise ValueError('invalid easing in '+key)
    for value in [*data['geometry'].values(),*data['time'].values()]:
        if type(value) not in (float,int) or not math.isfinite(value) or value<0:
            raise ValueError('invalid geometry or time')
    for size, height, weight in data['type'].values():
        if not all(type(v) in (float,int) and math.isfinite(v) and v>0 for v in (size,height,weight)) or weight>1000:
            raise ValueError('invalid type scale')
    if not template['pairs'] or data['pairs']!=template['pairs']:
        raise ValueError('retain the original contrast matrix')
    errors=[]
    for mode, roles in data['schemes'].items():
        if set(roles)!=set(template['schemes']['light']):
            raise ValueError('missing or extra color roles in '+mode)
        for value in roles.values():
            rgb(value)
        ratios=[]
        for fgs,bgs,limit in data['pairs']:
            for fg in fgs.split():
                for bg in bgs.split():
                    r=contrast(roles[fg],roles[bg])
                    ratios.append((r/limit,r,limit,fg,bg))
                    if r<limit:
                        errors.append(f'{mode}: {fg}/{bg} {r:.5f} < {limit}')
        _,r,limit,fg,bg=min(ratios)
        print(f'{mode}: {len(ratios)} pairs, least margin {fg}/{bg} {r:.4f} vs {limit}',file=sys.stderr)
    return errors

def css(data):
    def block(selector, props):
        return selector+' {\n'+''.join(f'  --mf-{k}: {v};\n' for k,v in props.items())+'}'
    base={k:f'{v}px' for k,v in data['geometry'].items()}
    for name,(size,line,weight) in data['type'].items():
        base.update({name+'-size':f'{size/16:g}rem',name+'-line':f'{line/size:.4f}',name+'-weight':weight})
    base.update({'time-'+k:f'{v}ms' for k,v in data['time'].items()})
    base.update({'ease-'+k:v for k,v in data['curves'].items()})
    light,dark=data['schemes']['light'],data['schemes']['dark']
    reduced={'time-'+k:'0ms' for k in data['time']}
    forced={k:'Canvas' for k in light}
    for k in 'text secondary info-fg ok-fg warn-fg error-fg success warning error outline focus divider'.split():
        forced[k]='CanvasText'
    for k in 'brand brand-hover brand-pressed selected'.split():
        forced[k]='Highlight'
    forced.update({'on-brand':'HighlightText','on-selected':'HighlightText','link':'LinkText'})
    return '\n\n'.join([block('.mf',base),block('.mf, .mf[data-theme="light"]',light),
      block('.mf[data-theme="dark"]',dark),
      '@media (prefers-color-scheme: dark) {\n'+block('.mf:not([data-theme]), .mf[data-theme="auto"]',dark)+'\n}',
      '@media (prefers-reduced-motion: reduce) {\n'+block('.mf',reduced)+'\n}',
      '@media (forced-colors: active) {\n'+block('.mf, .mf[data-theme], .mf:not([data-theme])',forced)+'\n}'])+'\n'

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('mode',choices=['check','ratio','css'])
    p.add_argument('colors',nargs='*')
    p.add_argument('--theme',type=Path,default=DEFAULT)
    p.add_argument('--out',type=Path)
    args=p.parse_args()
    if args.mode=='ratio':
        if len(args.colors)!=2 or args.out:
            p.error("use ratio '#123456' '#ffffff'")
        print(f'{contrast(*args.colors):.6f}:1')
        return 0
    if args.colors or (args.out and args.mode!='css'):
        p.error('unexpected colors or output')
    data=json.loads(args.theme.read_text(encoding='utf-8'))
    errors=check(data)
    if errors:
        print('\n'.join(errors),file=sys.stderr)
        return 1
    if args.mode=='css':
        if args.out:
            with args.out.open('x',encoding='utf-8',newline='\n') as f:
                f.write(css(data))
        else:
            sys.stdout.write(css(data))
    return 0

if __name__=='__main__':
    try:
        sys.exit(main())
    except (ValueError,KeyError,OSError,TypeError,AttributeError) as exc:
        sys.exit(str(exc))
