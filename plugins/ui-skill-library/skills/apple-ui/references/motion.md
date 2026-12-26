# Motion

**HIG** · [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) favors brief, purposeful, optional feedback that follows input and allows cancellation. In [Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/), Apple shows how position and velocity can carry through a gesture handoff. A spring can settle without visible bounce.

## Decide what moves

**Apply** · Name the change in a sentence. If motion adds no information to a frequent action, keep the host's press or selection feedback. Prefer native transitions. For a custom interaction, specify the input, stationary reference, moving property, destination, interruption and reduced alternative.

| Situation | Normal path | Interruption or reduced motion |
|---|---|---|
| Press and release | Change fill or emphasis on contact. Keep the hit region fixed. Commit on the host's activation event. | Cancel clears emphasis without firing. Keyboard activation gets equivalent feedback and keeps focus visible. |
| Switch a selection | Keep labels still. Move a single indicator between choices. Update the selected trait with the actual choice. | A new choice redirects the indicator from its visible position. Reduced motion places it at the new target immediately. |
| Open detail | Keep a recognizable object or aligned edge. Carry one thumbnail into its new frame if source and destination match. | Back reverses toward the source. If it disappeared, use a simple replacement and restore a useful focus target. |
| Pull down a sheet | The sheet tracks the pointer. The parent stays anchored. On release, use the host's distance and velocity rules to settle or dismiss. | Cancel restores the sheet. Provide a close control. With reduced motion keep essential direct manipulation and remove inertial travel. |
| Save remotely | Give immediate local feedback. Show pending while unresolved, measured progress only if known, then the confirmed result. | A failed save keeps edits. Dismissing an indicator cannot cancel a request by itself. Offer readable status without a loop. |

### Choose a curve by cause

**Apply** · Sketch the start, mid-change and end before tuning. Match the host's motion settings first. These are trial values for an original web prototype, independent of Apple platform defaults.

| Motion | Starting choice | Tune against |
|---|---|---|
| Release highlight | Immediate press, then 100 ms ease-out on release | The next press takes over at once. |
| Replace supporting art in place | 160 ms crossfade with a stable text layer | At midpoint the label still has a single legible copy. |
| Reveal from rest | 240 ms deceleration into the final position. A short exit can accelerate away. | A quick reversal stays continuous. Keep the originating control identifiable. |
| Drag and release | Direct tracking during drag. Hand off current position and velocity to a bounded spring with no visible overshoot. | A flick and a slow release feel distinct. Keep text, controls and scroll limits stable. |

- Prefer continuous motion where direction changes. Starting a new drag ⇒ take over at the displayed position, cancel the old settling animation and discard obsolete completion callbacks. Preserve velocity where the host supports it. Never queue a replay of each intermediate choice.
- A visual reversal only changes presentation. Before submission, cancel restores the starting state. After submission, track the outstanding request separately. Accept cancellation only when supported and confirmed. Otherwise reconcile the result before offering a supported undo. A late reply must update the right item without stealing focus from a newer interaction.
- Animate related properties together. A parent surface and its controls should arrive as one usable group. Avoid staggering every row, bouncing a paragraph or shaking errors. Keep hit testing, accessibility visibility and focus consistent with the active surface.
- Linear change suits a constant rate tied to time. Drive countdowns from the deadline and progress from measured work. A spring's visual settling time and a fade's end are unsuitable clocks for either.

### Product story on scroll

**Apply** · Try one continuous subject. For a timer feature, keep the player anchored as a duration becomes selected. Reveal the stop time beside it, then leave the result readable in normal flow. Mark any simulated countdown as a demo. Keep real controls separate.

Bind the demonstration to scroll progress so a reverse scroll restores the earlier frame. Avoid capturing scrolling or forcing a wait. Keep claims and actions in reading order and reachable by keyboard. Reduced motion, missing media or a slow device ⇒ use a still with the same caption and action. Stop decorative work offscreen.

## Walk the difficult path

**Apply** · For a player that starts a timer on selection, try the following checks.

1. Select 15 minutes. The timer starts exactly once on selection. The sheet can still be closing. Focus returns to the timer control and its accessible value reflects the new duration.
2. Reopen immediately, change to 5 minutes and dismiss. The old transition cannot hide the reopened sheet or reinstate the old deadline. Dismissing without a new choice leaves the current deadline intact.
3. Pause playback, enable reduced motion mid-transition, then hide and restore the view. For a timer that counts during pause, derive the remaining time from the deadline. Drop decorative movement. Keep the time readable and the expiry effect independent of rendering.
4. Try canceling a drag, reversing halfway, using only the keyboard and repeating under slow rendering. Inspect input latency, jumps, stale focus, duplicate side effects and final state. On performance work, measure frame times on the target device before and after.
