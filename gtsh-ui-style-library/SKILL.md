---
name: gtsh-ui-style-library
description: "Route and compose GTSH interfaces between the Star Lifter machine-terminal language and Humanistic Editorial UI; use for UI design, implementation, audits, announcement pages, recipe/diagnostic screens, and visual assets."
---

# GTSH UI Style Library

Use this entry skill to choose between the bundled **Star Lifter UI** and **Humanistic Editorial UI** skills without inventing a third visual system. Read only the bundled reference that matches the current surface, then verify the result against the host runtime.

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available. Apply it once across the shell and reading regions, keeping their separate responsibilities.

## Target surface

Identify where the player acts and which host owns the available region. For an in-game machine or JEI view, start with its logical bounds, slots, bindings, tooltips and return path. A browser prototype uses those constraints too. An actual release page can use document flow.

For a story beside a recipe, keep the Star Lifter diagram, quantities and interaction intact. Use Humanistic Editorial type and illustration inside the available reading region. When space runs out, offer a detail view through existing navigation. Return to the same recipe. Check long translations and slot hits at supported GUI scales. Keep the GTSH palette and native controls when a named style changes only the presentation.

## Route by task

- **Star Lifter first**: machine terminals, megastructure observation, 3D scene controls, recipe engineering, diagnostics, production/energy readouts, status and operator actions. Load `../star-lifter-ui/SKILL.md` and the relevant section of `../star-lifter-ui/references/scenes.md`.
- **Humanistic Editorial first**: release notes, announcement pages, long-form explanatory content, editorial cards, hand-drawn/ink illustrations, image-text composition, and quiet organic motion. Load `../humanistic-editorial-ui/SKILL.md`; for motion or page composition load its relevant references.
- **Compose both**: keep Star Lifter as the operational shell and data contract; use Humanistic Editorial inside announcement, documentation, or narrative content regions. Do not flatten a machine terminal into a generic editorial page.
- If the user names a style explicitly, that request wins. If the two styles conflict, preserve meaning, data, navigation, permissions, and current host constraints before visual preference.

## Current GTSH visual baseline

These are user-level defaults, not permission to expand scope:

- Machine-terminal hierarchy: page/state/primary action must be findable in about three seconds; readouts and units stay stable and aligned.
- Deep-space silver-blue and cold white are the base; use restrained lavender; amber is for warnings only. Do not add green or cyan accents. If a bundled source token is cyan, map it to the approved silver-blue/cold-white role instead of introducing cyan.
- Use real, optically grounded glass only when the host supports it: preserve background readability and local refraction/micro-blur. Do not use flat fake transparency or full-screen blur. Humanistic Editorial surfaces normally remain matte/tonal unless the brief explicitly asks for glass.
- For in-game text, measure and draw with the active renderer and its loaded font providers. Check glyph coverage at the target GUI scale. On native desktop surfaces use available host fonts (Windows Microsoft YaHei, macOS PingFang, Linux system font). Do not bundle a font or force a web font.
- Keep real data separate from material animation. Never invent telemetry, state, recipe values, or server acknowledgements. Mark preview/offline evidence separately from live in-game evidence.
- Preserve keyboard focus, pointer hit areas, reduced-motion behavior, scale/long-text handling, and responsive narrow layouts.

## Workflow

1. Identify the surface, user question, primary action, data source, and runtime (web, SHBUI, Minecraft, or release content).
2. Route to one style or a Star Lifter shell + Humanistic content composition.
3. Read only the linked bundled references needed for that surface.
4. Reuse host primitives, terminology, icon contracts, and existing APIs. Do not add a new widget system merely to express the style.
5. Implement the smallest complete change. Keep text, image, SVG, shader, and motion layers semantically connected; decorative motion must stop on exit and respect reduced motion.
6. Verify focus, pointer targets, contrast, long values and failure/retry/return paths. For pages, include narrow widths and 200% text. For Minecraft, test in the loaded client at supported GUI scales. Label offline and offscreen renders as design checks.

## Bundled skills

- `../star-lifter-ui/` — source skill and eight scene references for Star Lifter.
- `../humanistic-editorial-ui/` — source skill, editorial composition/motion references, CSS/SVG/HTML examples.
- `../artwork/` — two completed user-provided long-form PNG references with provenance in `artwork/SOURCES.md`; these are references/assets, not runtime proof.

When this package is installed into `.codex/skills`, invoke `$gtsh-ui-style-library`. The two source skills remain independently invocable as `$star-lifter-ui` and `$humanistic-editorial-ui`.
