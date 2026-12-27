# Eight-step UI/UX audit

Use this standard for interface reviews, cleanup and acceptance across styles. Adapted from [Sujay Raj’s web application audit](https://x.com/sujay__raj/status/2136447337807429837). Apply the checks to the [actual surface and inputs](surfaces.md). A browser preview of a game still needs game controls. Review artwork in context only when the interface is in scope.

**Set the boundary first.** Identify the audience, job, critical decision, brand constraints and permitted changes. Inventory in-scope routes, dialogs, modes, roles and shared components. Match source, callers and state transitions to rendered screens where available. Record build, data, viewport, scale and input. Distinguish a report, a still, code, a simulation and a reproduced interaction.

**Full review** ⇒ cover all eight steps per screen. Track checked, issue, unverified or inapplicable with a reason. Group shared causes and name every affected view. **Focused request** ⇒ apply the relevant checks within that boundary and identify gaps. Preserve useful features, accessible alternatives, business rules and identity. Require a user or maintenance benefit for each recommendation.

**Review or plan** ⇒ stay read-only. Use step 7 to evaluate remedies and step 8 to check existing evidence or specify a retest. **Authorized fixes** ⇒ capture the baseline before editing, decide in step 7, implement and verify in step 8. No deployment, infrastructure changes, unrelated redesign, replacement data, speculative dependencies or new design system as part of this audit.

## 1. Make the words earn their place

For a generic or inefficient screen, identify the [dominant task](tasks.md) and the first expensive mistake. Use the [worked cases](patterns.md) to decide what to keep, combine, move, defer or remove. Cover a candidate and name what the user loses. Repeated row actions, units, field labels, accessible names and a navigable error summary can be necessary.

- Read the screen as a first-time user. Say each fact once, in the audience’s vocabulary. Reconcile synonyms across screens. Cut restated headings, captions, storage or engineering jargon, slogans, pep talks and forced contrasts.
- Give each field one persistent label. Keep required formats, consequences and recovery instructions visible. Put optional background in accessible help. Name an action by its outcome, e.g. “Submit” → “Invite editor” only if it sends the invitation.
- Remove ornamental kickers, all-caps labels and padded sequence numbers. Use grouping and spacing in place of decorative punctuation. Preserve real identifiers.

## 2. Separate signals from decoration

- For each element, name the decision, recognition or action it supports. Challenge nested cards, boxes, redundant dividers, decorative side stripes, metric tiles, counts, timestamps and share buttons. Hide irrelevant sections for the current role.
- Let spacing group content first. Limit color to consistent meanings. Question gradients, glow, heavy shadows, pulsing dots and busy backgrounds. Drop generic sparkles (`IconSparkles`) and redundant icons. Keep meaningful symbols, focus, selected-state indicators and requested brand cues.
- Reserve badges for exceptions that need attention. Use plain text for routine metadata. Distinguish no results, missing data and lack of access. Explain a consequential absence. Offer an action only when that user can resolve it.

## 3. Put the task in view

- Identify the focal point and next action on each screen. Place related items close, groups farther apart and controls beside their targets. Reuse the shared layout container. Trim oversized headers, sections and padding before pushing work off screen.
- Use free width before truncation or wrapping. Keep deliberate reading measures. Align headings, fields, actions and columns. Match peer control proportions. Reserve space for pending, hover, press and selection. Compare positions through state changes, including heavier selected text.
- **Web** ⇒ inspect 1440, 1280, 1024, 768 and 390 CSS px widths, plus breakpoint edges, zoom and long labels. Check the initial view on a typical 14-inch laptop and record actual usable height. Mark untested sizes. **Other hosts** ⇒ use supported windows, device bounds, text sizes, GUI scales and safe areas. Check [reflow and real hit regions](layout.md).

## 4. Normalize type and spacing

- Compare peer roles in the same language, state, density and breakpoint. Separate declared stacks from rendered faces. Check actual weights, size, leading, tracking and contrast. Preserve host control styles. Check fallback, mixed scripts and long labels before resizing. A screenshot alone cannot identify the loaded font.
- Compare gaps and insets with existing tokens. Check text baselines separately from icon boxes. Compare `1111 ↔ 8888` and `9.99 → 10.00` for moving units and actions. Preserve meaningful precision, legibility, touch targets and focus rings. For type issues use the matching [type checks](../../ui-typography/references/checks.md) when available.

## 5. Exercise the interaction

- Show a summary first and label the disclosure for a long list. Make navigation evident before hover. Extend a row’s link across the available area without stealing text selection, checkboxes or menus. Test keyboard activation, independent actions and focus return.
- Prefer one filled primary action per view. Separate secondary and destructive choices. Replace stacked dialogs with inline work, a panel or a separate destination. Keep confirmation, cancellation and recovery. Check [control semantics](controls.md).
- **Web** ⇒ restore shareable tab, filter, sort and page state from a safe URL. Test refresh, a shared link and Back. Keep private data out of links. Elsewhere check the host’s navigation, selection and draft restoration.
- While waiting, use at most one layout-matched skeleton. Avoid spinner chains, flashes and premature empty states. Give immediate press feedback, block repeated submissions and show success only on authoritative completion. Test [failure, timeout and late replies](interaction.md). Remove [motion](motion.md) that delays input.

## 6. Check the whole product for drift

- Trace equivalent buttons, inputs, tables, menus, dialogs and navigation to their owners before proposing a new component. Compare sibling screens side by side. Reuse patterns for headers, alignment and action placement. Check hover, focus, disabled, selected and error states. Preserve the distinct purpose and focal point of each view.
- Match icon family, scale and stroke. Use recognizable service marks where useful. Check names for actionable logos and icon controls, and silence duplicate decoration.
- Keep charts that inform a decision. Check scales, values, gaps and units against the source. Show isolated samples, including one-point series. Prefer straight segments and square markers when they represent the data accurately. Avoid visual effects that imply a trend or distort magnitude.

## 7. Decide before changing the design

Hold data, viewport, labels and visual style constant when comparing structures. Vary what stays visible, the route to detail or the location of the command. For each option identify the slow step, the likely mistake and the check that could change your recommendation. A theme change alone offers no structural alternative.

Revisit the audience and highest-cost task. Compare relevant product patterns using available references such as Mobbin or the host’s own successful flows. Explain what transfers and what would break identity or behavior. Critique the proposed fix, then simplify it again before presenting.

| Decision | Next action |
| --- | --- |
| Review only | Recommend the smallest effective remedy. Keep implementation pending. |
| Clear local improvement within edit scope | Proceed independently. Keep unrelated work intact. |
| Major redesign with no chosen direction, such as changing navigation or combining workflows | Show **three structurally different options** using an available design tool or annotated wireframes. Compare task cost, accessibility, trade-offs and verification effort. Recommend one and wait for the user’s choice before rebuilding. |
| Direction already selected | Follow it within the granted scope. Preserve the agreed behavior. |

## 8. Verify the result and its limits

For each material promise, pair a trigger with an observable result. Check the [task comparison](verification.md) before claiming fewer errors, faster work or improved completion. If only the route changed, describe that change and leave user outcomes unmeasured.

- For authorized implementation, change one cause at a time at the shared owner. Check all consumers before retiring styles, imports, state or event paths. Preserve APIs, schemas, authentication and permissions. Keep real functionality connected.
- Exercise affected buttons, menus, forms, filters and return paths with supported inputs. Cover loading, confirmed empty, populated, error and disabled states. Check duplicate activation, retry, keyboard focus, narration, high contrast and reduced motion. Run applicable type checks, lint, builds and regression tests.
- Compare before and after with identical data, role, state, viewport, scale and theme. Inspect rendered screens for overflow, clipping, alignment and movement. Record screenshots where allowed. Different datasets or widths invalidate a visual comparison. A passing build cannot establish visual quality. Follow [verification](verification.md) for evidence limits.
- Revisit each screen. Can someone grasp its purpose in five seconds and identify the next action immediately? What else could disappear without losing usefulness? Simplify again within scope and retest. Treat this as a heuristic unless timed with users.

## Report the outcome

Lead with the highest-impact finding or the absence of confirmed findings. Separate evidence from hypotheses. For each significant item give **screen and location → trigger → evidence → impact → proposed or applied change → retest and result**. Rank incorrect outcomes, blocked tasks and access failures ahead of polish.

For a full audit account for the following in one compact report. Combine related items. Mark proposals, unavailable evidence, skipped work and outstanding decisions explicitly.

| Record | Include |
| --- | --- |
| Coverage | Screen-by-screen findings and gaps, prioritized usability and hierarchy problems |
| Simplification | Candidates versus actual removals, old → new copy, shared components reused or consolidated |
| Evidence | Matched captures, responsive results by size, functional regressions tested and outcomes |
| Follow-through | Obsolete code retired and consumer checks, remaining decisions and their trade-offs |

**Example, review only.** Files and Favorites share an empty panel. A viewer reports seeing “Upload” while a folder loads. They may think their files disappeared. Check the shared panel’s loading and permission branches. Propose “Loading files…” until the reply and “This folder is empty” after a confirmed empty result. Offer upload only to writers. Replay slow, failed and empty replies for both roles on both screens. Until then the behavior is reported and the fix is untested.
