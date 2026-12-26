"""Print complete GitHub UI sections. No writes, external calls, or third-party imports."""
import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "references"
PRESETS = {
    "repo": "layout/shell code/repo code/tree",
    "file": "code/blob code/history content/markdown",
    "issues": "issues/list query/filter layout/narrow",
    "batch": "issues/selection feedback/batch feedback/async",
    "thread": "issues/detail issues/timeline content/editor",
    "pr": "review/diff review/thread review/merge",
    "submit": "review/header review/submit feedback/async",
    "ci": "actions/runs actions/jobs actions/log actions/rerun",
    "search": "query/search query/suggest query/results",
    "settings": "settings/shell settings/save settings/danger",
    "access": "access/focus access/keys access/targets access/announce access/contrast",
    "theme": "color/pairs color/states color/themes access/contrast",
    "motion": "motion/timing motion/transitions motion/reduce",
    "board": "projects/board motion/drag access/keys",
    "release": "release/index release/detail release/assets",
    "patch": "brief/map visual/surface audit/traps",
    "audit": "audit/inspect audit/matrix audit/evidence",
    "prompt": "brief/output brief/examples",
    "shell": "layout/shell layout/nav layout/split layout/narrow",
    "visual": "color/roles visual/type visual/surface layout/density",
    "dialog": "controls/dialog access/focus motion/reduce",
    "form": "controls/fields controls/choices settings/save feedback/message",
    "cn": "content/cjk content/voice content/editor",
    "game": "platform/game platform/canvas",
    "canvas": "platform/canvas platform/scale access/focus",
    "web": "platform/primer platform/web access/targets",
    "copilot": "surfaces/assistant content/markdown feedback/async",
    "marketing": "surfaces/marketing visual/type motion/reduce",
    "command": "surfaces/command query/suggest access/keys",
    "desktop": "surfaces/desktop platform/native review/diff",
    "inbox": "inbox/triage inbox/subscriptions feedback/batch",
    "profile": "community/profile charts/activity visual/avatar",
    "publish": "release/publish release/assets feedback/async",
    "danger": "settings/permissions settings/danger controls/dialog",
    "projects": "projects/views projects/table projects/board projects/roadmap",
    "diff": "review/diff review/thread code/blob",
    "mobile": "layout/narrow access/targets content/cjk",
    "editor": "content/editor content/markdown feedback/async",
}

def catalog():
    result = {}
    for path in sorted(ROOT.glob("*.md")):
        raw = path.read_text(encoding="utf-8")
        headings = list(re.finditer(r"^## ([a-z][a-z0-9-]*)[ \t]*$", raw, re.M))
        for i, head in enumerate(headings):
            end = headings[i+1].start() if i+1 < len(headings) else len(raw)
            key = path.stem + "/" + head.group(1)
            body = raw[head.end():end].strip()
            if not body or key in result:
                raise ValueError("Empty or duplicate section " + key)
            result[key] = "## " + key + "\n\n" + body
    return result

def main():
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("keys", nargs="*", help="@preset, module/section or module")
    parser.add_argument("--list", action="store_true", help="print preset and section index")
    parser.add_argument("--find", metavar="TEXT", help="literal search, section names only in output")
    parser.add_argument("--compact", action="store_true", help="only emit section IDs and one-line rules")
    parser.add_argument("--count", action="store_true", help="count Unicode characters with LF line endings")
    parser.add_argument("--max-chars", type=int, help="fail without partial output if over budget")
    args = parser.parse_args()
    try:
        data = catalog()
    except (OSError, ValueError) as error:
        parser.error(str(error))
    if not data:
        parser.error("Missing references")
    if args.list or args.find is not None:
        if args.keys or args.count or args.compact or args.max_chars is not None or (args.list and args.find is not None):
            parser.error("Use --find or --list separately")
        if args.list:
            for name, spec in PRESETS.items():
                print("@"+name, spec)
            for mod in sorted({key.split("/")[0] for key in data}):
                print(mod, " ".join(k.split("/")[1] for k in data if k.startswith(mod+"/")))
        else:
            print(" ".join(k for k,v in data.items() if args.find.casefold() in v.casefold()))
        return
    if not args.keys:
        parser.error("Select sections or use --list")
    selected = {}
    for token in args.keys:
        if token.startswith("@") and token[1:] in PRESETS:
            keys = PRESETS[token[1:]].split()
        elif token in data:
            keys = [token]
        else:
            keys = [k for k in data if k.startswith(token + "/")]
        if not keys:
            parser.error("Unknown selection " + token)
        for key in keys:
            if key not in data:
                parser.error("Missing section " + key)
            selected[key] = data[key]
    if args.compact:
        for key, section in selected.items():
            first = section.splitlines()[2]
            if not first.startswith("> "):
                parser.error("Missing short rule " + key)
            selected[key] = key + " · " + first[2:]
    out = ("\n" if args.compact else "\n\n").join(selected.values()) + "\n"
    sizes = " ".join(f"{k}={len(v)}" for k,v in selected.items())
    if args.max_chars is not None and len(out) > args.max_chars:
        parser.error(f"{len(out)} > --max-chars {args.max_chars}. Select fewer sections. {sizes}")
    if args.count:
        print(sizes, "total", len(out))
    else:
        sys.stdout.write(out)

if __name__ == "__main__":
    main()
