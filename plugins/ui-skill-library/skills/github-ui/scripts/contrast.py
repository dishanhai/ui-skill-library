"""WCAG contrast of opaque sRGB pairs or the bundled example's declared pair set."""
import argparse
from pathlib import Path
import re

def lum(color):
    if not re.fullmatch(r"#[0-9A-Fa-f]{6}", color):
        raise ValueError("Expected #RRGGBB (opaque sRGB)")
    def linear(x):
        return x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4
    return sum(w * linear(int(color[i:i+2],16)/255)
               for i,w in zip((1,3,5),(.2126,.7152,.0722)))

def ratio(a,b):
    lo,hi = sorted((lum(a),lum(b)))
    return (hi+.05)/(lo+.05)

def verify():
    css = (Path(__file__).resolve().parents[1]/"assets/theme.css").read_text(encoding="utf-8")
    groups = [
        ("ink muted link good warn bad done", "canvas subtle inset float", 4.5),
        ("ink", "control hover press", 4.5),
        ("on-primary", "primary primary-hover primary-press", 4.5),
        ("link edge", "canvas subtle inset float", 3.0),
    ]
    bad = 0
    for name in ("light","dark"):
        found = re.findall(r'\[data-ghui="'+name+r'"\]\s*\{([^}]*)\}',css)
        if len(found) != 1:
            raise ValueError("Expected one bundled theme block for " + name)
        entries = re.findall(r"--gh-([\w-]+):\s*(#[a-fA-F0-9]{6});",found[0])
        value = dict(entries)
        if len(value) != len(entries):
            raise ValueError("Duplicate theme value")
        count = errors = 0
        for fgs,bgs,target in groups:
            for fg in fgs.split():
                for bg in bgs.split():
                    number = ratio(value[fg],value[bg])
                    count += 1
                    if number < target:
                        print(f"FAIL {name} {fg}/{bg} {number:.4f} < {target}")
                        errors += 1
        print(name, "FAIL" if errors else "PASS", count-errors, "/", count)
        bad += errors
    return int(bool(bad))

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("pair", nargs="*", help="two quoted #RRGGBB values, or none for assets/theme.css")
    args = p.parse_args()
    try:
        if not args.pair:
            return verify()
        if len(args.pair) != 2:
            p.error("Provide exactly two colors")
        result = ratio(*args.pair)
        print(f"{result:.4f}:1", *(f"{t}: {'PASS' if result >= t else 'FAIL'}" for t in (3,4.5,7)))
        return 0
    except (OSError, ValueError, KeyError) as error:
        p.error(str(error))

if __name__ == "__main__":
    raise SystemExit(main())
