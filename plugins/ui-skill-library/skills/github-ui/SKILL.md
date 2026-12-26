---
name: github-ui
description: "Use when designing, implementing, restyling, or reviewing GitHub-style UI with Primer Product UI, Primer Brand, or Octicons. Covers repository file browsers, Issues lists, pull request diffs, Actions logs, marketing pages, game UI, targeted style and motion changes, dark themes, Chinese localization, interactive prototypes, design prompts, and screenshot reviews. Skip tasks limited to Git operations, commits, PR content, CI configuration, API calls, or repository administration."
---

# GitHub UI · Primer

Make location, object, status, and next action clear at a glance. Preserve the host's terminology, branding, data, and permissions.

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available alongside the Primer checks below. Distinguish an interface audit from reviewing the contents of a pull request.

## Target surface

Before choosing a layout or preset, identify where people will act, what they need to do, how they control it and the scale they see. GitHub supplies visual direction. HTML or React can prototype any surface.

For in-game interfaces, start with `@game` alone. In a single-choice Minecraft machine recipe picker, borrow Primer's Issues hierarchy inside the machine panel. Pair each output slot with a semibold name, subdued ingredient counts and a labeled availability icon when the machine reports status. Keep inventory controls. Skip repository navigation, bulk checkboxes and web breakpoints. At each GUI scale, check slot hit areas, keyboard selection and Esc returning focus without applying a change. Report simulated checks separately.

For a browser issue tracker, use `@issues` with `@web` and verify filtering and narrow layouts.

## Notation and workflow

`≔` defines · `⇒` if left, then right · `→` sequence · `∧ ∨ ¬` and, or, not · `≻` takes precedence · `+` together · `×` combination · `∩` intersection · `Δ` allowed changes · `≡` preserve · `≠` distinguish · `≈` suggested starting point · `@` preset. Evaluate parentheses first. Use symbols to compress rules and natural language for user-facing copy.

`[G]` public GitHub / Primer sources · `[W]` web standards or practice guides · unmarked rules are design recommendations. Exact match requested ⇒ match the specified screenshot, page version, user identity, theme, viewport, and zoom. Flag inferences. Check lockfiles and actual exports for project dependencies. Example values vary by version.

1. Scope ≔ task × host × object × key action × evidence. Δ ≔ request ∩ authorization. ≡ ≔ explicit constraints + layout, actions, and data contracts outside Δ. Review or prompt only ⇒ read-only. Dark mode only ⇒ preserve type sizes, geometry, and interactions. Never invent controls, permissions, or success states for unavailable features.
2. Product workspace layout ≔ path and title → nearby tools → aligned content rows → secondary details. Establish hierarchy with spacing, font weight, and hairlines first. Keep regular surfaces flat and give overlays depth. Use at most one primary action per group. Pair status with text or shape. When adapting another product, map object relationships and omit unrelated repository features.
3. State ≔ trigger → immediate feedback → pending → confirmed / failed / unknown. Preserve object IDs, versions, drafts, focus, and return positions. Require a matching acknowledgment for server-controlled outcomes. Screenshots establish only what the frame shows.

## Read on demand

Start with the target surface and the dimensions being changed. Use `surfaces/marketing` for marketing pages, `surfaces/desktop` only for explicit GitHub Desktop requests, and `platform/native` for other native desktop apps. Use the table to find `## section` in `references/module.md` or run the helper. Read more as new risks emerge. The rules above suffice for simple changes. Across turns, retain the goal, Δ, ≡, selected sections, unresolved states, and evidence.

|Task|Modules and sections|
|---|---|
|Interpret a brief, adapt, deliver|[brief](references/brief.md) resolve · map · output · examples|
|Page structure, navigation, narrow screens|[layout](references/layout.md) shell · nav · split · narrow · density|
|Light and dark modes, color, status|[color](references/color.md) roles · pairs · states · themes|
|Type, shapes, icons|[visual](references/visual.md) type · surface · icons · labels · avatar|
|Controls and keyboard input|[controls](references/controls.md) buttons · fields · choices · menus · dialog · hints · paging|
|Feedback and async operations|[feedback](references/feedback.md) busy · empty · message · async · batch|
|Motion and gestures|[motion](references/motion.md) timing · transitions · drag · reduce|
|Localization and Markdown|[content](references/content.md) voice · cjk · markdown · editor · time|
|Code and files|[code](references/code.md) repo · tree · blob · history|
|Issues, bulk actions, conversations|[issues](references/issues.md) list · selection · detail · compose · timeline|
|Filtering and search|[query](references/query.md) filter · search · suggest · results|
|PRs and diffs|[review](references/review.md) header · diff · thread · submit · merge|
|Actions and logs|[actions](references/actions.md) runs · jobs · log · rerun|
|Projects and inbox|[projects](references/projects.md) views · table · board · roadmap / [inbox](references/inbox.md) triage · subscriptions|
|Settings and releases|[settings](references/settings.md) shell · save · permissions · danger / [release](references/release.md) index · detail · assets · publish|
|Profiles, organizations, charts|[community](references/community.md) profile · organization · discussions · wiki · packages / [charts](references/charts.md) activity · series|
|Product surfaces|[surfaces](references/surfaces.md) home · command · assistant · marketing · desktop|
|Accessibility and implementation|[access](references/access.md) contrast · focus · keys · targets · announce / [platform](references/platform.md) primer · web · native · game · canvas · scale|
|Acceptance, screenshots, pitfalls|[audit](references/audit.md) inspect · matrix · traps · evidence|

## Tools and verification

Optional helpers use the Python 3.9+ standard library. Run from the skill directory. Combining presets and sections removes duplicates in order. `--compact` returns each section's first blockquote, a one-line summary. Start there for familiar tasks. Read the full section for exact parameters, exceptions, permissions, or failure recovery. Exceeding `--max-chars` returns a size breakdown so you can narrow the selection without truncating rules. Character counts differ from token counts.

```sh
python scripts/pick.py --list
python scripts/pick.py '@game' --compact
python scripts/pick.py --find 'draft'
python scripts/pick.py '@pr' '@mobile' --compact
python scripts/pick.py review/thread review/merge
python scripts/pick.py '@pr' layout/narrow --count
python scripts/pick.py issues/list issues/selection feedback/batch --max-chars 5000
python scripts/contrast.py
python scripts/contrast.py '#777777' '#FFFFFF'
```

For web interfaces, reuse parts of the [theme variables](assets/theme.css) and [offline list](assets/issues.html) as needed. Open the list directly. It uses fictional data and resets on refresh. Read assets only when needed. The contrast helper checks opaque solid colors only.

Before delivery, test the main path, failure and retry, keyboard return, long text on narrow screens, themes, and reduced motion within Δ. Recheck ≡. Implementation ⇒ actual changes and test results. Review ⇒ findings by impact + location + trigger + consequence + evidence + fix and retest. Distinguish tested, inferred, and untested behavior.
