"""Build a searchable offline HTML reader for this local skill, stdlib only."""
import argparse
import html
import json
from pathlib import Path
import re
import sys

from guide import catalog, SETS, ROOT
from theme import check, css, DEFAULT

GROUPS={
    'Design foundations':dict(system='Design principles',material='Materials and depth',visual='Color and typography',motion='Motion and transitions'),
    'Windows desktop':dict(windows='Windows and navigation',layout='Layout and scaling',command='Commands and shortcuts',settings='Settings',explorer='File Explorer'),
    'Productivity':dict(office='Microsoft 365',teams='Teams',copilot='Copilot',data='Monitoring and diagnostics',feedback='Feedback and recovery'),
    'Implementation and testing':dict(implementation='Implementation',access='Accessibility',audit='UI review',contracts='Formal constraints',samples='Task examples',sources='Official references')
}
INLINE=re.compile(r'\[([^\]]+)\]\((https://[^\s)]+)\)|\x60([^\x60]+)\x60|\[([MWD])\]')
esc=html.escape

def inline(line):
    cursor=0
    out=[]
    labels={'M':'Microsoft guidance','W':'Web standards','D':'Design advice'}
    for match in INLINE.finditer(line):
        out.append(esc(line[cursor:match.start()]))
        if match[2]:
            out.append('<a target="_blank" rel="noreferrer noopener" href="'+esc(match[2])+'">'+esc(match[1])+'</a>')
        elif match[3]:
            out.append('<code>'+esc(match[3])+'</code>')
        else:
            out.append('<span class="source">'+labels[match[4]]+'</span>')
        cursor=match.end()
    out.append(esc(line[cursor:]))
    return ''.join(out)

def body(md):
    lines=md.splitlines()
    out=[]
    while lines:
        line=lines.pop(0)
        if not line:
            continue
        if line.startswith(chr(96)*3):
            code=[]
            while lines and not lines[0].startswith(chr(96)*3):
                code.append(lines.pop(0))
            if not lines:
                raise ValueError('unclosed fence')
            lines.pop(0)
            out.append('<pre tabindex="0"><code>'+esc('\n'.join(code))+'</code></pre>')
        elif line.startswith('|'):
            rows=[line]
            while lines and lines[0].startswith('|'):
                rows.append(lines.pop(0))
            if len(rows)<2 or not re.fullmatch(r'[|:\- ]+',rows[1]):
                raise ValueError('table missing separator')
            rows.pop(1)
            parts=[r.strip('|').split('|') for r in rows]
            if any(len(r)!=len(parts[0]) for r in parts):
                raise ValueError('inconsistent table columns')
            head=''.join('<th scope="col">'+inline(c.strip())+'</th>' for c in parts[0])
            values=''.join('<tr>'+''.join('<td>'+inline(c.strip())+'</td>' for c in r)+'</tr>' for r in parts[1:])
            out.append('<div class="table" tabindex="0" role="region" aria-label="Comparison table"><table><thead><tr>'+head+'</tr></thead><tbody>'+values+'</tbody></table></div>')
        elif re.match(r'^(- |\d+\. )',line):
            tag,pat=('ul',r'^- ') if line.startswith('- ') else ('ol',r'^\d+\. ')
            batch=[line]
            while lines and re.match(pat,lines[0]):
                batch.append(lines.pop(0))
            out.append('<'+tag+'>'+''.join('<li>'+inline(re.sub(pat,'',row))+'</li>' for row in batch)+'</'+tag+'>')
        else:
            out.append('<p>'+inline(line)+'</p>')
    return '\n'.join(out)

def build():
    modules=catalog()
    data=json.loads(DEFAULT.read_text(encoding='utf-8'))
    if check(data):
        raise ValueError('theme failed checks')
    sections=sum(len(parts) for _,parts in modules.values())
    nav=[]
    articles=[]
    seen=set()
    for group,entries in GROUPS.items():
        nav.append('<div class="group">'+esc(group)+'</div>')
        for key,name in entries.items():
            seen.add(key)
            title,parts=modules[key]
            nav.append(f'<a href="#{key}" data-page="{key}"><svg class="icon" aria-hidden="true"><use href="#i-{key}"/></svg>{esc(name)}</a>')
            articles.append(f'<article id="{key}" class="page" data-name="{esc(name)}"><div class="kicker">{esc(group)}</div><h1 tabindex="-1">{esc(name)}</h1>')
            for intro in title.splitlines()[1:]:
                articles.append('<p>'+inline(intro)+'</p>')
            for ident,content in parts.items():
                heading,_,md=content.partition('\n')
                heading=heading.split(' · ',1)[1]
                code=key+'/'+ident
                articles.append(f'<section id="{key}-{ident}" data-topic="{code}"><h2 tabindex="-1">{esc(heading)}</h2>'+body(md)+f'<button class="copy" data-copy="{code}">Copy section prompt</button></section>')
            articles.append('</article>')
    if seen!=set(modules):
        raise ValueError('module index out of sync')
    shortcuts=''.join(f'<option value="{esc(k)}">{esc(k)}</option>' for k in SETS)
    template=(ROOT/'assets'/'handbook.html').read_text(encoding='utf-8')
    for key,value in {'CSS':css(data),'NAV':'\n'.join(nav),'ARTICLES':'\n'.join(articles),'SETS':shortcuts,
                      'INDEX':json.dumps(SETS),'GEOMETRY':json.dumps(data['shell']),
                      'MODULES':str(len(modules)),'SECTIONS':str(sections),'SHORTCUTS':str(len(SETS))}.items():
        marker='%%'+key+'%%'
        if marker not in template:
            raise ValueError('missing template marker '+key)
        template=template.replace(marker,value)
    if re.search(r'%%[A-Z]+%%',template):
        raise ValueError('unresolved template marker')
    return template

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out',required=True,type=Path,help='new HTML file path')
    args=parser.parse_args()
    document=build()
    with args.out.open('x',encoding='utf-8',newline='\n') as f:
        f.write(document)
    print(f'Created {args.out} ({len(document.encode("utf-8"))} bytes)')

if __name__=='__main__':
    try:
        main()
    except (ValueError,KeyError,OSError) as exc:
        sys.exit(str(exc))
