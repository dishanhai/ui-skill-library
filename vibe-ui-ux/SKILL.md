---
name: vibe-ui-ux
description: "Design, fix or review game, desktop, mobile, embedded and web UI. Choose layouts by task, reduce generic AI patterns, test interaction, focus, motion and recovery. 用于 UI/UX 排版误判、去除 AI 味、重复文案、低效操作、布局选择与验收。Skip standalone art, palette-only requests and backend-only tasks."
---

# Vibe UI/UX

`condition ⇒ action` · `A → B` means A precedes B. Make the target, confirmed state, next action and recovery path clear. Reply in the user’s language.

## Target surface

Start with the action in its final setting. Check the brief, existing screen, input bindings and viewport before picking a layout. Separate the target from the preview technology and the requested style. A React mockup of a game inventory still needs slot interaction. A game's download site still needs a usable web page.

For layout decisions, pair the surface with one [dominant task](references/tasks.md) per region. Identify what must stay together, what could go wrong and the visible sign of success. Explain tradeoffs through observable actions. Label expected benefits as predictions until measured. For generic or wasteful designs use the [worked cases](references/patterns.md) before restyling. Keep useful repetition and intentional brand cues.

For text choices, compare the same line in its actual role, size and language. Inspect fallback before resizing. Use [UI Typography](../ui-typography/SKILL.md) when available for type selection, CJK, baseline alignment, dynamic numbers or loading. Keep the requested style.

Choose the matching [surface and inputs](references/surfaces.md) before opening a specimen. If context is missing, check the project first. Ask one focused question when the choice changes navigation or input. Meanwhile describe the objects, states and actions without assuming a website. Carry forward the host's controls and scale. Borrow only visual and interaction details that fit the task.

## Scope

- UI/UX review, cleanup or acceptance ⇒ use the [eight-step audit](references/audit.md) across styles. Cover every requested screen. For a narrow question, keep the checks focused. Evaluate design choices before edits.
- Review, explanation or plan ⇒ read only. Rank by impact. Give trigger, evidence, consequence, remedy and retest. Screenshots prove only what is visible. Separate code inference from observed behavior.
- Fix ⇒ reproduce → trace cause → repair → replay. For a full pass, continue through the remaining issues.
- Build or refactor ⇒ complete the main path and failure recovery before polishing motion.

Change only requested layers. Reuse the chosen style, components and terminology. Preserve protocols, permissions, saved data and business rules unless explicitly in scope.

## Per action

`target + event [guard] → immediate feedback → source of truth → outcome or recovery`

Trace entry → handler → data source → render. Route all input methods for one command through one submission point.

`UI = render(confirmed, draft, pending, view)`. On handoff retain target, version, these states, evidence and next step. Reconcile pending operations before resuming to avoid duplicate writes.

Press ⇒ respond immediately. Accepted ≠ complete. Remote success requires a matching final reply or authoritative state. Timeouts and animation callbacks cannot establish it. Place actions by their targets and remedies by blockers. Keep critical cues discoverable without color, hover, gestures or transient notices.

## Read only matching sections

- Async work, submission, races, back ⇒ [Interaction](references/interaction.md)
- Control choice, forms, focus ⇒ [Controls](references/controls.md)
- Hierarchy, narrow windows, missed clicks ⇒ [Layout](references/layout.md)
- Compare two working layouts for the same import failures ⇒ [Offline imports](assets/imports.html). Use the [verification guide](references/verification.md) to evaluate the result.
- Jumps, reversal, camera, jank ⇒ [Motion](references/motion.md)
- Acceptance, disputed evidence, web checks, offline lab ⇒ [Verification](references/verification.md). Use the lab to study state transitions. Its page layout belongs to the demonstration.

Use these guides to investigate symptoms within the audit. Test the main path and affected boundaries. Larger changes also need failure recovery and the narrowest layout. Deliver working changes for implementation requests. Report the affected path, then evidence. If testing is unavailable or waived, state what remains untested, why and how to verify it.
