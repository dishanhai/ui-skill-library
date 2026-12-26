# Motion · Continuity, direction and performance

## flows · Assign motion to events
[M] Fluent motion emphasizes function, hierarchy and continuity. Timing varies with distance and object size. Prefer defaults from the current component library or platform.
[D] Record trigger → target → property → progress source → interrupt → reduced for each motion. Define the zero-duration completion path first.
|Trigger|Behavior|Interruption or reduced motion|
|---|---|---|
|Hover and press|Change the fill and local stroke, with slight compression|Restore actual state on cancellation|
|Navigation change|Move or contract and extend the accent bar to show the relationship|Select immediately and preserve focus|
|Peer tab switch|Short travel or content fade-in|Swap directly without resetting the content viewport|
|Enter a child level|Use a consistent axis and reverse direction on return|Switch pages directly and restore the original anchor|
|List to details for the same object|Share a thumbnail or outline where possible|Use a local fade-in if the source is missing|
|Expand details|Reveal content and make room for it|Allow reversal and keep focus out of collapsed content|
|Menu opening|Move a short distance from the anchor and fade in|Show or hide immediately and restore focus correctly|
|Drawer entry and exit|Enter a short distance from the attached edge|Update semantics and keyboard access together on close|
|Drag to reorder|Follow the pointer, show valid locations and shift items to fill gaps|Restore on cancellation and provide a non-drag alternative|
|Long background task|Show stage text and real progress|Keep static feedback|
|Rapidly changing readings|Fix numeric baselines and highlight only significant differences|Avoid bouncing on each update or extrapolating|
- When changes coincide, choose one main subject and order secondary content by reading order. Never accumulate delays per list row. Keep key states and keyboard responses independent of animation completion.
- Discard stale visual callbacks during rapid navigation across pages. Drive the active page and indicator from the final route. Preserve search terms, scroll position and selection on return.

## timing · Pacing and reversibility
- [D] Try 80–120ms for brief states, about 150ms for exits, 180–240ms for standard expansion and about 240–300ms for page navigation. These are prototype starting points only. System animations and existing Fluent components take priority. Never layer duplicate custom motion on top.
- Decelerate on entry, accelerate on exit and ease in and out for continuous repositioning. Reserve linear timing for constant speed. Adjust duration to travel distance. Keep small hover changes brief.
- Use relative movement, selection bars and local shape changes for emphasis. Minimize spring effects and scaling on text, tables, focus rings and numbers. Clamp opacity and progress to valid ranges. Avoid repeated entrances, exits, stretching and full-screen blur on the page body.
- Reverse from the current visible value. Preserve velocity when the framework allows it. Follow the pointer during dragging and transition only after release. Redirect to the new target when a path changes. Check operation identity in completion callbacks.
- If the system requests reduced motion, duration is 0 or the view is destroyed, immediately settle the target state, remove temporary layers and restore hit testing and focus. Never drive business logic solely from animationend or transitionend.

## runtime · Cost and verification
- Prefer built-in platform animations for navigation, repositioning and fades. On the web, local opacity / transform changes are often easier to composite. Measure them anyway. Animate only necessary properties. Avoid transition:all and persistent global will-change.
- For geometry changes, batch reads of start and end bounds and limit intermediate layout work. Use FLIP when needed. Update real layout first, then animate from an inverse visual transform. Never duplicate a focusable editor. Avoid blurring fonts through scaling.
- At high DPI, in long lists and over large backgrounds, reduce filter area, shadow radius and animation count first. Measure UI thread, compositing, GPU and memory separately. At 60/120Hz the total frame intervals are about 16.7/8.3ms, shared by all effects.
- Pause nonessential loops offscreen, minimized or occluded. Rebuild from actual state on return. Keep necessary business subscriptions active. Spare screen reader users continuous announcements of changing animation values.
- Regression sequence ≔ toggle repeatedly → resize mid-transition → switch theme → disable animations → resume from background. Record rest, peak, final state and retriggering. Report test device, window, sample and measured frame times. Avoid performance conclusions without measurements.
