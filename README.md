# UI Skill Library

A portable Codex skill bundle for Apple UI design and GTSH interface work.

- [`apple-ui/`](apple-ui/SKILL.md) — standalone English rules for Apple platform design, implementation and review. Includes a [HIG reference](apple-ui/references/hig.md) and [worked examples](apple-ui/references/examples.md) for native and other hosts.
- `gtsh-ui-style-library/` — combined entrypoint and current GTSH routing rules.
- `star-lifter-ui/` — Star Lifter machine-terminal, observation, recipe, and diagnostic language (copied from the local skill source without edits).
- `humanistic-editorial-ui/` — Humanistic Editorial UI, type, ink illustration, composition, organic motion, and [Anthropic-inspired writing guidance](humanistic-editorial-ui/references/voice.md) for page copy, controls and status messages.
- `artwork/` — two completed long-form PNG references and provenance notes. Artwork is optional reference material, not a claim of live-runtime acceptance.

### Sonora · Apple UI example

![Sonora playing Blue Hour with a live sound meter](apple-ui/assets/sonora/preview.jpg)

Open [Sonora](apple-ui/assets/sonora/index.html) from a local copy of the complete folder. Play a scene, swipe across the photo, or change the toolbar material and text size in settings. The demo uses Web Audio and five local photographs. See the [interaction checks](apple-ui/references/examples.md#sonora) for keyboard, touch and reduced motion.

## Install

For Apple UI alone, copy the entire `apple-ui/` folder into `.codex/skills/`. For the GTSH router, install the other three skill folders together. A complete install has this layout.

```text
.codex/skills/apple-ui/
.codex/skills/gtsh-ui-style-library/
.codex/skills/star-lifter-ui/
.codex/skills/humanistic-editorial-ui/
```

Try `Use $apple-ui to review this iPad layout at narrow widths and large text sizes.` The skill translates Apple design guidance to web or game interfaces when requested. It leaves GTSH defaults unchanged.

Invoke `$gtsh-ui-style-library`, `$star-lifter-ui`, or `$humanistic-editorial-ui` for GTSH work. The combined skill routes a task to Star Lifter, Humanistic Editorial, or a deliberate shell/content composition.

## Style boundary

Star Lifter owns machine-terminal hierarchy, 3D observation, production data, recipes, diagnostics, and operator actions. Humanistic Editorial owns warm-dark editorial content, hand-drawn/ink assets, long-form announcements, image-text composition, and quiet organic motion. Explicit user direction wins. Current GTSH defaults are recorded in the combined skill: deep-space silver-blue/cold white, restrained lavender, amber warnings only, no new green/cyan, native host fonts, no fake glass or full-screen blur, and no invented telemetry.

## Validation

`MANIFEST.json` records the byte size and SHA-256 of each published file except the manifest itself. Verify against Git blobs before checkout line-ending conversion. The package excludes videos, ZIPs, fonts, and large project/build trees.
