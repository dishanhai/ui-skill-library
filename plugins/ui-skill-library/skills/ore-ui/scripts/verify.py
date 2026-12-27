#!/usr/bin/env python3
"""Read-only structural smoke test, Python 3.8+. Browser tests remain separate."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
PAGES = "component-gallery settings machine-terminal motion-playground theme-preview".split()
FIELDS = "用途 结构 尺寸与间距 材质与描边 色彩层级 动效 交互 状态 键盘 手柄 无障碍 正例 反例 不适用 实现".split()
errors, urls, local, gallery = [], set(), set(), set()


def require(condition, message):
    if not condition:
        errors.append(message)


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def link(src, raw, offline=False):
    target = urlsplit(raw)
    here = src.relative_to(ROOT)
    if target.scheme or target.netloc:
        require(not offline and target.scheme == "https" and target.hostname,
                f"{here} unexpected remote reference {raw}")
        urls.add(raw)
        return
    dest = (src.parent / unquote(target.path)).resolve() if target.path else src
    if src == ROOT / "SKILL.md" and raw == "../vibe-ui-ux/references/audit.md":
        sibling = ROOT.parent / "vibe-ui-ux"
        package = ROOT.parent.parent
        packaged = ROOT.parent.name == "skills" and (
            package.name == "ui-skill-library" or (package / "plugin.json").is_file()
        )
        if packaged or sibling.exists() or (ROOT.parent / "MANIFEST.json").is_file():
            require(dest.is_file() and dest == sibling / "references" / "audit.md",
                    f"{here} broken shared audit path {raw}")
        return
    require(dest.is_file() and ROOT in dest.parents, f"{here} broken path {raw}")
    local.add((src, raw))


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.ids = set()
        self.targets = set()
        self.samples = set()

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        for name in ("src", "href"):
            if name in data:
                value = data[name]
                link(self.path, value, True)
                if value.startswith("#"):
                    self.targets.add(value[1:])
        if "id" in data:
            key = data["id"]
            require(key not in self.ids, f"{self.path.name} duplicate id {key}")
            self.ids.add(key)
        if "data-component" in data and self.path.stem == "component-gallery":
            gallery.add(data["data-component"])
        if "data-sample" in data:
            self.samples.add(data["data-sample"])
        if tag == "img":
            require("alt" in data, f"{self.path.name} image lacks alt")
        for name in ("for", "aria-controls", "aria-labelledby", "aria-describedby"):
            self.targets.update(data.get(name, "").split())


def main():
    entry = read("SKILL.md")
    require(entry.startswith("---\nname: ore-ui\ndescription:") and "\n---\n" in entry,
            "Check frontmatter and run the host YAML validator")
    prompt = read("agents/openai.yaml")
    require(re.search(r'(?m)^\s*default_prompt:.*\$(?:ui-skill-library:)?ore-ui(?=\s|")', prompt),
            "Wrong invocation name")
    for ref in (ROOT / "references").glob("*.md"):
        require("references/" + ref.name in entry, f"Unrouted reference {ref.name}")

    for path in ROOT.rglob("*.md"):
        text = re.sub(r"(?ms)^\s*```.*?^\s*```", "", read(path))
        for url in re.findall(r"\]\(([^)\s]+)\)", text):
            link(path, url)

    pages = [ROOT / "examples" / (stem + ".html") for stem in PAGES]
    pages.append(ROOT / "assets" / "pixel-art.html")
    for file in pages:
        page = Page(file)
        page.feed(read(file))
        page.close()
        missing = page.targets - page.ids
        require(not missing, f"{file.name} missing IDs {missing}")
        if file.stem == "component-gallery":
            require(len(page.samples) == 16, "Button state samples incomplete")

    for path in ROOT.rglob("*.css"):
        for raw in re.findall(r"""url\(\s*['"]?([^'")]+)""", read(path)):
            link(path, raw, True)

    vectors = list((ROOT / "assets").rglob("*.svg"))
    for path in vectors:
        svg = ET.parse(path).getroot()
        require(svg.get("shape-rendering") == "crispEdges", f"{path.name} sampling")
        for element in svg.iter():
            require(not element.tag.endswith(("script", "foreignObject")),
                    f"{path.name} unexpected executable content")
            for key, value in element.attrib.items():
                if key.endswith("href"):
                    link(path, value, True)

    sections = re.split(r"(?m)^### ", read("references/components.md"))[1:]
    matrix = read("references/interaction-states.md")
    names = set()
    for section in sections:
        name, content = section.split("\n", 1)
        names.add(name)
        for key in FIELDS:
            require("**" + key + "**" in content, f"{name} missing field {key}")
        rows = [s for s in matrix.splitlines() if s.startswith("| " + name + " |")]
        require(len(rows) == 1, f"{name} missing or duplicate matrix row")
        if rows:
            cells = [x.strip() for x in rows[0].strip("|").split("|")[1:]]
            require(len(cells) == 16 and set(cells) <= {"✓", "·"}, f"{name} invalid matrix")
    require(len(names) == len(sections) == 53, "Component count differs from 53")
    require(names == gallery, f"Gallery mismatch {names ^ gallery}")
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"PASS {len(pages)} pages, {len(names)} components, {len(names)*16} state cells, "
          f"{len(vectors)} SVGs, {len(local)} distinct source/local-link pairs")
    print(f"External references catalogued only: {len(urls)} URLs. No network access.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
