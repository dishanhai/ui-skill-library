---
name: google-ui
description: "Design, implement, refine or audit Google-style UI, components and motion. Use for Google UI, Material Design 3, M3 Expressive, Material You, Pixel UI, Gemini-style chat and AI feedback, Google Search, Gmail, Drive, Docs or Workspace-inspired layouts, design tokens, UI prompts and screenshot critique. Supports Chinese briefs, targeted changes, motion and accessibility. Exclude Google APIs, sign-in, data operations, generic Android work and unrelated styles unless the brief explicitly requests Google visuals or interactions."
---

# Google UI

Turn the brief into testable UI. Expand the shorthand below only as needed. Deliver in the user's language and requested format. Preserve domain meaning. Prioritize task recognition, actions and feedback.

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available alongside the Material checks below. Test whether expressive details help identify actions or state.

## Target surface

Choose layout from the task, input method, usable viewport and UI scale before applying Google styling. Preserve the target interaction even in an HTML prototype. In games and native apps, retain host controls and navigation. Measure glyphs and hit areas in host units. Avoid copying CSS pixel values.

For a phone racing HUD in landscape, borrow Workspace tonal grouping and Material press feedback. Skip the Google UI Study’s search bar and sidebar. Keep speed and laps clear of the road and both thumbs. At each scale, steer while braking, release one finger and verify the other control still responds. Check digits against bright and dark scenery.

For a web file manager, reuse Workspace search, navigation and list patterns where useful.

## 1 · Resolve

`≔` define, `⇒` if true then act, `→` sequence or transition, `∧ ∨ ¬` and/or/not, `Δ` may change, `≡` preserve, `∅` empty, `≈` tunable starting point, `@` target layer, `×` combine, `+` merge. `[G]` Google principles or examples, `[W]` web standards, `[D]` skill recommendations. Treat unmarked values and implementation strategies as [D].

```text
B ≔ task × target × environment × evidence
Δ ≔ requested layers ∩ authorized scope
K ≔ explicit locks + (existing layers outside Δ) + behavior/data contracts unless requested
P ≔ one base + optional modifier@named layer
plan ≔ B → Δ, K → P → relevant sections → implement or describe → verify Δ ∧ preserve K
```

- Read explicit requirements and existing implementation first. Identify explain / prompt / spec / build / patch / audit. Review only ⇒ read-only. Motion only ⇒ lock layout, colors, copy, actions and data. Default to the smallest sufficient change. Cover the full authorized scope for an explicit redesign.
- Reuse existing controls, themes, navigation, state and terms. User constraints override style defaults. Conflict with usability, platform requirements or truthful feedback ⇒ explain and offer viable options. Ask only when a missing detail materially changes the result and cannot reasonably be inferred.
- Choose one base. For mixed briefs assign one owner per layer. Host-specific structure ⇒ host + Google styling on the requested layers. Where the task fits a Google product, consider Workspace for documents, Search for a single lookup, Pixel for native personalization or Gemini for chat. Avoid unsolicited branding, gradients, glass or features.

## 2 · Route

Read the relevant level-two headings in `references/<module>.md` below. For a clear target go straight to the section. No full read or tool run is required. Read more as risks emerge and reuse conclusions. Across turns keep only the goal, locks, chosen roles, key states and pending checks.

|Goal|Module|Section IDs|
|---|---|---|
|Search|[search](references/search.md)|entry · suggest · results|
|Work surfaces|[workspace](references/workspace.md)|shell · list · editor · settings|
|Expression|[pixel](references/pixel.md)|hierarchy · cluster · scenes|
|AI chat|[gemini](references/gemini.md)|shell · composer · stream · evidence|
|Color, type, shape and density|[foundation](references/foundation.md)|color · type · shape · density|
|Adaptation|[layout](references/layout.md)|fit · nav · viewport|
|Controls|[controls](references/controls.md)|actions · fields · overlays · content|
|Feedback|[feedback](references/feedback.md)|lifecycle · surfaces · copy|
|Motion|[motion](references/motion.md)|choose · tune · runtime|
|Graphics|[art](references/art.md)|icons · illustration · signal|
|Accessibility|[access](references/access.md)|measure · keyboard|
|Implementation|[platform](references/platform.md)|web · compose · flutter · canvas|
|Acceptance|[audit](references/audit.md)|inspect · matrix · triage|
|Formal constraints|[contracts](references/contracts.md)|scope · geometry · events · transitions|
|Structured briefs|[brief](references/brief.md)|grammar · outputs · examples|
|Primary sources|[sources](references/sources.md)|google · platform|

Optional helpers use the Python 3.9+ standard library. Run from the skill directory or use absolute script paths. No local execution ⇒ use the table and check manually.
```sh
python3 scripts/guide.py '@chat' --max-chars 3000
python3 scripts/guide.py workspace/list controls/actions --count
python3 scripts/guide.py --list
python3 scripts/theme.py check
python3 scripts/theme.py ratio '#1F1F1F' '#FFFFFF'
python3 scripts/theme.py css --out google-theme.css
python3 scripts/theme.py demo --out example.html
```
- `scripts/guide.py` accepts @chat, @files, @ime, @motion, @theme, @pixel, @audit, @patch, @async, @narrow, @signal and @form alongside any section. It merges and deduplicates whole sections. Select fewer if over budget. Character counts differ from token counts. Query the index only if unsure.
- `assets/theme.json` holds editable web examples. Validate solid-color pairs on a copy with `scripts/theme.py check --theme copy.json`. CSS defines only --gu-* variables under .gu with data-theme auto/light/dark. Preserve the host theme. Test the final composite.
- For a Workspace web reference, open `assets/Google-UI-Study.html` locally or run demo to inject the theme into `assets/workspace.html`. Reuse only structure and states that fit the task. Keep sample content and branding out of production.

## 3 · Execute

1. Subject ≔ current object + actual state + next step. Set reading order and primary action first. Group by shared surfaces, alignment, proximity and tone. Reserve pills and high contrast for recognizable priorities. Reduce nested borders around continuous content.
2. Action ≔ trigger → guard → pending → confirmed | failed | cancelled | unknown. Omit states outside the existing contract. Preserve input, selection, scroll and focus across layouts. Keep feedback near its cause and avoid fake progress numbers.
3. Change ≔ trigger + target + interruption + reduced motion. Keep repeated actions quiet. Emphasize specific events. All actions must work without animation. Adapt hierarchy to available space, collapsing secondary items first on narrow screens.
4. Check as applicable ≔ main path, failure recovery, breakpoint edges, long text, keyboard, focus, light/dark and reduced motion. Normal text needs ≥4.5:1 contrast and essential non-text usually ≥3:1. See access/measure. Give states cues beyond color.
5. For implementation requests make real changes and run feasible tests. Rank reviews by evidence and impact. Distinguish tested, inferred and untested claims and explain material tradeoffs. Stills cannot prove behavior. Check primary sources for current official values or versions.
