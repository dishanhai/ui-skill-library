# Review, acceptance, and evidence

## inspect

> Same sample × same viewport × same theme → structure → column alignment and row height → state details. A still frame cannot establish runtime behavior.

1. Fix the sample ≔ same object, data state, user identity, theme, viewport, device pixel ratio, fonts, zoom, and scroll position. Screenshot only ⇒ record visible boundaries and unknowns. For live GitHub comparisons, also distinguish public and signed-in pages, preview features, and enterprise editions.
2. Start with structure. Trace the app header, repository navigation, task tools, main content, properties, and overlays. Compare the first title's starting point, table header alignment, first complete row, rows visible above the fold, and primary action count. Normalize screenshots of different resolutions to a common logical scale first.
3. Inspect details next. Record primary and secondary type sizes, line heights, spacing, avatar bounds, borders, corner radii, background differences, icon slots, and focus. Sample stable color patches. Color management, compression, and antialiasing introduce errors. Avoid claiming exact CSS values from screenshots.
4. Found a discrepancy ⇒ fix shared containers or tokens before individual exceptions. A uniform page offset suggests checking margins and zoom first. For one unusually tall row, check wrapping, fonts, and space reserved for hidden actions. Compare dynamic content separately.
5. Visual comparison cannot establish acknowledgments, interactions, screen reader behavior, or performance. Label still-frame findings “Visible,” “Inferred,” or “Needs testing.” Without a reference image, assess the workflow and published principles. Avoid invented similarity scores.

## matrix

> Δ × likely edge cases → main path + recovery + keyboard + narrow screens + themes. Recheck ≡. Distinguish simulation from live tests.

Select the riskiest combinations for the change and cover one complete main path. Each input → expectation pair must be observable.

|Scenario|Expected observation|
|---|---|
|320px + long Chinese text + 200% font size|Full titles are readable, actions and Back are reachable, and only local two-dimensional data needs scrolling on both axes|
|1px either side of a breakpoint + selected row|Columns collapse and expand reversibly. Selection, draft, and focus stay put|
|Light/dark + hover/press/focus + forced colors|Text and essential boundaries stay clear. Selection and focus remain distinguishable together|
|Tab / Shift+Tab + two stacked dialogs + Esc|Focus enters and exits in order. Closing the top layer restores its trigger's focus|
|Chinese IME composition + Enter + late suggestions|Choosing a candidate never submits. Stale results leave current content intact|
|Load failure + empty collection + no permission|Each path has distinct copy, actions, and visible data|
|Double-click + success after timeout|Exactly one confirmed outcome. No premature claim while status is unknown|
|Filtered selection across pages + partial failure|The confirmed set stays fixed. Failed items can be retried separately|
|Drag + leave bounds + lose focus|Remove the placeholder, release capture, and restore the original position. Offer a non-drag alternative|
|Reduced motion + rapid toggles|Final focus, backdrop, and hit areas are correct without a frame completion callback|
|Deep link + new list entry + Back|Return to the same object by stable ID. Explain if it has left the results|

Record physical devices, simulated media settings, automation, and manual observations separately. Run relevant builds and tests for project changes. Claim an effect in an instance only after loading the matching artifact.

## traps

> Status lost without color ∨ unreadable text on a new background ∨ actions lost at narrow widths ∨ stale requests changing a new object ⇒ fix functional risks first.

|Observation or rationale|Risk|Verifiable correction|
|---|---|---|
|“Looks like GitHub” relies on a black background and green buttons|Unclear object|Scope, title, and primary action remain recognizable without color|
|Every row is a floating card|Low density and broken column alignment|Share a header and outline. Compare complete rows scannable at the same height|
|Colored labels piled alongside status dots|Category, outcome, and priority blur together|Give each color a meaning and each status its own text|
|Official color values used directly|Contrast may fall below 4.5∶1 on another background|Calculate each actual pairing in every state|
|Menus and ordinary links all use the menu role|Keyboard behavior mismatches|Choose links, menus, or tabs by actual behavior|
|Hide the main action because “it won't fit on mobile”|Lost functionality|Reflow and complete the task using touch alone|
|“CI is green” implies ready to merge|Missing approval or stale revision|Check the latest commit, protection rules, conflicts, and permissions|
|Truncate long paths and reveal them only on hover|Similar objects become indistinguishable|Show full names on focus and touch too|
|Retry writes immediately after timeout|The change may already have taken effect|Check the original operation before offering a safe retry|
|Display an unknown count as zero|Work appears cleared|Distinguish unfetched data, failed reads, and confirmed emptiness|
|Only animation indicates progress|Reduced motion hides status|Keep text and an accessible status|
|Claim integration because a browser demo works|Host, dependencies, and permissions may differ|Record offline, integration, and live evidence separately|

## evidence

> Rank by impact → location + trigger + consequence + evidence + fix + retest. State gaps, ¬ present inference as tested.

Rank findings by actual impact. Lead with unintended actions, irreversible loss, and blocked tasks. Follow with misleading states, accessibility barriers, reading efficiency, and local visual details. Use “location + trigger → actual impact → evidence → smallest fix → retest.” Label suggestions as such. If no reliable findings emerge, report coverage and gaps.

- Reproducible example. “At 320px, open and close the menu on row 3. Focus jumps to the top, forcing keyboard users through 14 items again. Restore focus to that row's button or a neighboring row if deleted. Retest the last row and removal by filtering.”
- Screenshot example. “On the right, the comment count crowds the assignee's avatar. The frame shows inconsistent starting positions for the two columns. Use a fixed grid for the trailing columns and check long names and touch targets.” Avoid stating unproven causes as facts.
- Implementation acceptance ≔ changed files and actual behavior, environments and results for the main path and edge cases, and remaining gaps. Link to original public standards when used. Use public samples in external materials and crop private paths, identities, and sensitive data from screenshots.
- If asked only for a prompt or short answer, give it directly. Omit full inspection reports, tool logs, and risks unrelated to the change.
