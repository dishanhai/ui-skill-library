# UI Skill Library

A portable Codex skill bundle for GTSH interface work. The package keeps the two source skills intact and adds one routing skill:

- `gtsh-ui-style-library/` — combined entrypoint and current GTSH routing rules.
- `star-lifter-ui/` — Star Lifter machine-terminal, observation, recipe, and diagnostic language (copied from the local skill source without edits).
- `humanistic-editorial-ui/` — Humanistic Editorial UI, type, ink illustration, composition, organic motion, and [Anthropic-inspired writing guidance](humanistic-editorial-ui/references/voice.md) for page copy, controls and status messages.
- `artwork/` — two completed long-form PNG references and provenance notes. Artwork is optional reference material, not a claim of live-runtime acceptance.

## Install

Copy the three skill folders under `.codex/skills/`:

```text
.codex/skills/gtsh-ui-style-library/
.codex/skills/star-lifter-ui/
.codex/skills/humanistic-editorial-ui/
```

Then invoke `$gtsh-ui-style-library`, `$star-lifter-ui`, or `$humanistic-editorial-ui` by name. The combined skill routes a task to Star Lifter, Humanistic Editorial, or a deliberate shell/content composition.

## Style boundary

Star Lifter owns machine-terminal hierarchy, 3D observation, production data, recipes, diagnostics, and operator actions. Humanistic Editorial owns warm-dark editorial content, hand-drawn/ink assets, long-form announcements, image-text composition, and quiet organic motion. Explicit user direction wins. Current GTSH defaults are recorded in the combined skill: deep-space silver-blue/cold white, restrained lavender, amber warnings only, no new green/cyan, native host fonts, no fake glass or full-screen blur, and no invented telemetry.

## Validation

`MANIFEST.json` records the byte size and SHA-256 of each published file except the manifest itself. Verify against Git blobs before checkout line-ending conversion. The package excludes videos, ZIPs, fonts, and large project/build trees.
