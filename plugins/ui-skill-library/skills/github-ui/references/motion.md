# Timing, motion and interruptions

## timing

> 11.10.1 presets · hover 100ms, state change 200ms, enter 300ms, exit 200ms. Measure live controls separately.

[G] Use [Primer 11.10.1 semantic motion](https://github.com/primer/primitives/blob/e484b61007d251589f298829ab5a817707023072/src/tokens/functional/motion/motion.json5) and [base easing](https://github.com/primer/primitives/blob/e484b61007d251589f298829ab5a817707023072/src/tokens/base/motion/easing.json5) as references. Parentheses give the four cubic-bezier parameters.

|Token|Duration|Use|
|---|---|---|
|micro|100ms|Hover, color shifts, subtle feedback. Show focus immediately|
|short|200ms|Expansion, toggles, local state changes|
|medium|300ms|Overlay and panel entry or exit|
|long|500ms|Occasional complex, staged demos. Avoid for routine actions|

hover (.25,.1,.25,1) · enter (.3,.8,.6,1) · exit (.7,.1,.75,.9) · move (.6,0,.2,1) · linear (0,0,1,1).

[G] This version bundles `--motion-transition-*` as enter 300ms + enter easing, exit 200ms + exit easing, hover 100ms + hover easing and stateChange 200ms + move easing. Use these pairs for exact token matching.

Respond on the press frame and update as soon as data arrives. Shorten or skip frequent transitions and avoid queuing rows. A frequently toggled log panel could fade in over 200ms and out over 100ms. These shorter times are suggestions. Match a live control ⇒ record the same version and measure the first frame, peak displacement and settled frame.

## transitions

> Cause → anchor → changing properties → end state. Reverse from current values. Stale callback ⇒ ¬ remove the new overlay.

Describe each transition as cause → anchor → changing properties → end state → interruption. Animate only layers affected by the action.

- Row hover ⇒ ease the fill while preserving icon positions and border dimensions. Darken on press, restore on release or exit and mirror feedback for keyboard presses. Disabled controls must never imply execution.
- Filter ⇒ keep input, header and applied filters stable. Replace results locally. Avoid animating an entire table into view. A moved item can transition from its old position with one static destination highlight. Track IDs after sorting.
- Anchored menu ⇒ choose the available side before showing it, with the origin near the trigger. Log panel ⇒ show backdrop and content together and schedule focus on the opening frame. Block click-through while closing. Immediate reopen ⇒ resume from current values and prevent earlier completion events from removing the new overlay.
- Collapsible details ⇒ coordinate chevron and content direction. Return inner focus to the heading before collapse. Avoid jumps on height remeasurement. Async messages change height ⇒ anchor the current reading row. Test rapid presses, page and theme switches and return from the background.

## drag

> Press → cross threshold → follow pointer and preview → recheck on release → confirm. Cancel or drop outside ⇒ restore. Offer a drag alternative.

`idle → armed → dragging → proposed → pending → confirmed / restored`. Keep browsing available without write access. On handle press, record object ID, both neighbors, original group, scroll and selection. Start only past the host drag threshold to distinguish clicks. On touch, use dedicated handles to distinguish sorting from scrolling.

- Preserve the grab offset. Move a preview with the pointer and leave a placeholder. Use an insertion line for before/after and highlight the whole column for group changes. Explain invalid targets. Recompute hits after edge scrolling. Keep the preview out of hit testing.
- Valid drop ⇒ recheck target existence, permissions and constraints. Use neighbor IDs or the agreed sort key. Dropping in place sends no request. Esc, lost capture, cancellation outside the window or an out-of-bounds drop ⇒ undo unsubmitted changes. After sending, follow server cancellation capabilities.
- Offer “Move to…”, Move up and Move down. Announce destination group and position. Test insertion during drag, failure after crossing columns, first position in an empty column and scrolling to the end. Preserve concurrent additions on conflict. Never overwrite the table with an old snapshot.

## reduce

> Reduced motion ⇒ skip nonessential interpolation and loops. ≡ State, focus and progress. Actions must complete even at 0ms.

- System requests reduced motion or host disables animation ⇒ remove movement, scaling, continuous rotation, flashing, shimmer and automatic scrolling. Use instant visibility changes, text states and static outlines. Retain feedback and numeric progress. Changing interpolation must preserve request timing.
- Drive the lifecycle from state. Never wait for animationend to enable interaction, move focus or unlock. Preference changes at runtime ⇒ cancel old timers and frame callbacks, then settle at the latest target. Leave no invisible hit areas after closing. Pause offscreen decoration.
- Use actual elapsed time per frame. Avoid accelerated replay after stalls. Animate only affected layers and avoid laying out the entire list every frame. Prioritize continuous input and dragging.
- Test 0ms, reversal during entry and exit, first-frame focus rings, focus recovery and recognizable running states with animation disabled. Without recordings or event evidence, describe intended behavior only. Do not report measured timings.
