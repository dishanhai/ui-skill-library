# Audit · Review, reproduction and acceptance

## evidence · What the evidence supports
1. Write down one path the user needs to complete. Record target platform, actual logical window size, system scale, theme, input device, state and data source. Estimate only relative sizes from screenshots without a scale. A still frame cannot confirm native Mica, system blur, keyboard access, authorization or request success.
2. Code can establish resource names, routes and event wiring. Runtime evidence can demonstrate one observed result under specific conditions. For video, check edits, scaling, frame rate and input. Mark unrun checks as pending. Keep inferences separate from reproduced behavior.
3. P0 ≔ accidental actions, lost content, wrong target or unusable main path. P1 ≔ hard-to-find actions, trapped focus, severe obstruction or misleading state. P2 ≔ visual inconsistency, noise or minor misalignment. Rate by actual consequences.
4. Each finding ≔ location and trigger → evidence → impact → smallest actionable change → retest criterion. Label observations, inferences and open questions. Lead with severe issues. Avoid percentage scores without a rubric.
5. Leave files untouched for a read-only review. For implementation requests, fix issues and run relevant runtime or build checks. Claim regression coverage only for checks that actually passed. “Should work” cannot substitute for verification.

## matrix · Checks driven by what changed
|Risk|Trigger|What to observe|
|---|---|---|
|Visual hierarchy|Remove decoration, use grayscale, scan the first screen|Recognizable current page, key state and primary action. Report no timing in seconds without user trials.|
|Breakpoints|1 unit on either side of custom thresholds, narrowest window, short height|Main commands reachable. Selection, focus, position and drafts preserved.|
|Window system|Restore, maximize, snap, lose focus, move between displays|Draggable title area, clickable buttons and consistent coordinates.|
|Theme and materials|Light/dark, transparency off, contrast themes, battery saver|Working fallbacks and meaning conveyed independently of shadows and color.|
|Text|Chinese, mixed scripts, long filenames, enlargement, RTL|Complete extensions, units and negations. Legible fallback fonts.|
|Commands|Single and multiple selection, mixed permissions, overflow menu, shortcuts|Shared validation path. Targets match the displayed scope.|
|Input|Mouse, touch, keyboard, screen reader, IME|No duplicate submissions. Focus returns. Assistive technology receives names and states.|
|Concurrency|Send A then B, receive B first, then switch objects|Old results leave new objects untouched and states stay separate.|
|Failure|Permission revoked, timeout, network interruption, retry|No false success, input loss or blind repeat writes.|
|Motion|Reverse opening/closing, zero duration, backgrounding, disposal|Final state, hit testing and focus match actual application state.|
|Stress|Long tables, continuous streaming, large images, high zoom|No excessive layout recalculation. Provide measurements or mark untested.|
|Original constraints|Replay the same inputs, data and actions|No out-of-scope changes, duplicate network requests or removed functionality.|

## fixes · Reproducible corrections
- Looks like a mobile card wall ⇒ restore the relationship between window and work surface, put list rows on one plane and reduce oversized radii. Check action density and actual usable space.
- Mica invisible after configuration ⇒ check backgrounds layer by layer through window, root container and page. Check activation and system preferences. Avoid adding transparency or sampling screenshots blindly.
- Buttons disappear in dark mode ⇒ check actual adjacent backgrounds and state colors. Boundaries must remain discernible with shadows off. Check on-brand for primary buttons and secondary for supporting information. Recheck contrast themes separately.
- Commands disappear in narrow windows ⇒ reserve overflow space, move logical groups and recheck shortcuts and touch paths. Avoid relying solely on display:none.
- Inspector shows the wrong object after switching ⇒ bind selection and asynchronous requests to stable IDs. Ignore stale previews for the current object. Check focus on return.
- Page jumps during typing ⇒ inspect component remounts, auto-scroll thresholds, image placeholders and composer height. Suspend following while users scroll up or select text.
