# Pixel · Material 3 Expressive

## hierarchy · Where to use expression
[G] Use color, shape, scale, motion and containment to highlight the task. Match intensity to the action’s meaning. Material 3 Expressive extends Material 3.
[D] Choose one moment ≔ first-use | primary | transition | completion. Keep repeated actions at a regular pace. Recheck in grayscale, stills and large text.
- First view ≔ readable large title or key value + one clear action + quiet options. Emphasize numbers in timers, structure in long text and current values in settings.
- Match action placement to purpose. Keep frequent thumb actions within reach and explanations beside controls. Keep bottom actions clear of system gestures, IME and Snackbar.
- Meaningful morph ≔ join expanded content, reduce radius on press or switch to a check on completion. If the change hurts recognition or shifts targets, vary fill and weight instead.
- Use paired dynamic color roles even when the system palette varies. Avoid arbitrary rainbow effects. Keep required brand colors and verify light and dark schemes. Give warnings text and icons.

## cluster · Control groups and shapes
- Round outer corners more than touching inner corners. Leave 2–4dp gaps. Keep all four corners on standalone rows. Determine first and last by logical direction and recalculate after wrapping.
- Distinguish single and multiple selection. Selected ∧ enabled ⇒ fill + check/filled icon + semantic value. Disabled ∧ selected ⇒ keep current value legible. Long labels or large text ⇒ vertical group or separate page.
- A held item may morph with slight visual feedback on neighbors. Keep hit boxes, text baselines and order stable. Allow cancellation when the finger leaves. Cancel ripples during scrolling and prevent accidental submission.
- Reserve unusual shapes for covers, avatars, brief progress or completion graphics. Keep text, data columns, errors and precision handles predictable. Clip decoration without cutting focus rings.
- Limit floating toolbars to a few actions for the current object. Collapse during immersive reading and restore immediately on focus entry, reselection or reverse scrolling.

## scenes · Interaction examples
1. Player ≔ cover shape reflects playback, title and time stay readable, Play/Pause share position and the scrubber supports dragging and fine keyboard adjustments. Omit ratios for unknown duration. Pause decoration with playback.
2. Alarm ≔ feature the time, with date and repeat rules nearby. While ringing distinguish “Snooze” and “Stop” by placement, shape and text. Offer a tap alternative to dragging and retain existing accidental-touch safeguards.
3. Status panel ≔ current actual value + readable unit + update time. Group related controls. Prioritize touch size over visible count. On disconnect retain the last value and mark it stale.
4. Notification stack ≔ neighbors follow a dragged item slightly, then restore or fill the gap on release. Offer a drag-free action. Undo depends on backend support. With reduced motion update state and position directly.
5. Foldable ≔ adapt list and detail panes to available window and hinge. Keep main controls clear of the hinge. Preserve selection, timer model and media state on rotation.
