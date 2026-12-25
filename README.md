# UI Skill Library

A portable Codex skill bundle for Apple, Google, Microsoft, and GitHub UI design and GTSH interface work.

- [`apple-ui/`](apple-ui/SKILL.md) — standalone English rules for Apple platform design, implementation and review. Includes a [HIG reference](apple-ui/references/hig.md) and [worked examples](apple-ui/references/examples.md) for native and other hosts.
- [`google-ui/`](google-ui/SKILL.md) — Material Design 3, Material 3 Expressive, Pixel, Workspace, Search and Gemini-inspired UI design and review. Includes 16 reference modules, theme tokens, two offline helper scripts, and an [interactive study](google-ui/assets/Google-UI-Study.html).
- [`microsoft-fluent/`](microsoft-fluent/SKILL.md) — Fluent 2, Windows 11 / WinUI, Microsoft 365, Explorer, Teams, and Copilot UI. Includes 20 reference modules, four offline helpers and an [interactive Fluent Workbench](microsoft-fluent/assets/Fluent-Workbench.html).
- [`github-ui/`](github-ui/SKILL.md) — GitHub and Primer-inspired repositories, issues, pull requests, Actions, Projects, review and developer workflows. Includes 23 reference modules, 37 reusable presets, contrast checks, and an [interactive issue workspace](github-ui/assets/issues.html).
- [`vibe-ui-ux/`](vibe-ui-ux/SKILL.md) — cross-style UI/UX foundations for control semantics, state and async feedback, responsive layout, motion, and evidence-based acceptance. Includes five reference guides, a [read-only web inspection helper](vibe-ui-ux/scripts/inspect-ui.js), and an [offline interaction lab](vibe-ui-ux/assets/interaction-lab.html).
- `gtsh-ui-style-library/` — combined entrypoint and current GTSH routing rules.
- `star-lifter-ui/` — Star Lifter machine-terminal, observation, recipe, and diagnostic language (copied from the local skill source without edits).
- `humanistic-editorial-ui/` — Humanistic Editorial UI, type, ink illustration, composition, organic motion, and [Anthropic-inspired writing guidance](humanistic-editorial-ui/references/voice.md) for page copy, controls and status messages.
- `artwork/` — two completed long-form PNG references and provenance notes. Artwork is optional reference material, not a claim of live-runtime acceptance.

### Sonora · Apple UI example

![Sonora playing Blue Hour with a live sound meter](apple-ui/assets/sonora/preview.jpg)

Open [Sonora](apple-ui/assets/sonora/index.html) from a local copy of the complete folder. Play a scene, swipe across the photo, or change the toolbar material and text size in settings. The demo uses Web Audio and five local photographs. See the [interaction checks](apple-ui/references/examples.md#sonora) for keyboard, touch and reduced motion.

## Install

For Apple UI, Google UI, Microsoft Fluent, GitHub UI or Vibe UI/UX, copy the respective `apple-ui/`, `google-ui/`, `microsoft-fluent/` `github-ui/` or `vibe-ui-ux/` folder into `.codex/skills/`. For the GTSH router, install the other three skill folders together. A complete install has this layout.

```text
.codex/skills/apple-ui/
.codex/skills/google-ui/
.codex/skills/microsoft-fluent/
.codex/skills/github-ui/
.codex/skills/vibe-ui-ux/
.codex/skills/gtsh-ui-style-library/
.codex/skills/star-lifter-ui/
.codex/skills/humanistic-editorial-ui/
```

Try `Use $apple-ui to review this iPad layout at narrow widths and large text sizes.` The skill translates Apple design guidance to web or game interfaces when requested. It leaves GTSH defaults unchanged.

Try `Use $google-ui to refine a Workspace layout with Gemini motion, retaining existing behavior.` Open the Google UI study offline, or run `python scripts/theme.py demo --out example.html` from the skill folder. The Google style is opt-in and does not change GTSH defaults.

Try `Use $microsoft-fluent to review a Fluent 2 desktop interface and preserve existing interactions.` Open the Workbench offline, or run `python scripts/handbook.py --out Fluent-Workbench.html` from the skill folder. Fluent is opt-in and does not change GTSH defaults.

Try `Use $github-ui to review a pull request or issues workspace with accessible Primer-style controls.` Open the issue workspace offline. This style is opt-in and does not modify GTSH defaults.

Try `Use $vibe-ui-ux to repair control semantics, async state, motion and responsive layouts while preserving the existing visual style and business rules.` Open the offline lab to compare the intentional bad and corrected patterns.

Invoke `$gtsh-ui-style-library`, `$star-lifter-ui`, or `$humanistic-editorial-ui` for GTSH work. The combined skill routes a task to Star Lifter, Humanistic Editorial, or a deliberate shell/content composition.

## Style boundary

Star Lifter owns machine-terminal hierarchy, 3D observation, production data, recipes, diagnostics, and operator actions. Humanistic Editorial owns warm-dark editorial content, hand-drawn/ink assets, long-form announcements, image-text composition, and quiet organic motion. Explicit user direction wins. Current GTSH defaults are recorded in the combined skill: deep-space silver-blue/cold white, restrained lavender, amber warnings only, no new green/cyan, native host fonts, no fake glass or full-screen blur, and no invented telemetry.

## Validation

`MANIFEST.json` records the byte size and SHA-256 of each published file except the manifest itself. Verify against Git blobs before checkout line-ending conversion. The package excludes videos, ZIPs, fonts, and large project/build trees.
