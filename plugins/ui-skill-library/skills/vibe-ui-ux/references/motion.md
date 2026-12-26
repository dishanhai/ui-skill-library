# Motion and interruption

## Choose the motion

`trigger → persistent object → property endpoints → interruption → reduced-motion equivalent`

Animate the affected layers to explain state, spatial relationships and cause. Preserve requested atmosphere without blocking input. Prefer project or platform settings. Times below are starting points only.

| Object | Change | Trial duration (ms) |
|---|---|---|
| Press | Change brightness or edge immediately. Restore on cancel | Release 80–120 |
| Single selection | Move one marker and update text in sync | 140–200 |
| Tooltip | Appear by anchor after a separate delay. Cancel on leave or blur | 100–160 |
| Disclosure | Expand from the trigger as neighbors make room | 180–260 |
| Drawer | Enter from the edge implied by origin and reading direction | 220–320 |
| Reorder | Track by stable ID. Move affected items only. Preserve focus and scroll anchor | 160–240 |
| Camera | Anchor to the target, coordinate distance and labels. Yield on manual input | By angle and distance |

Ease out on entry, accelerate gently on exit. Limit travel and overshoot for frequent actions. Avoid row-by-row delays. Show pending immediately and process outcomes independently of motion.

## Reversal and teardown

One driver per property. Avoid `transition: all`. Prefer retargetable animations. For custom drivers, track a generation per object.

```text
redirect(target):
  x, v = sample(now)           # displayed position and velocity
  id = ++generation            # invalidate previous callbacks first
  stopOldPreserving(x)
  syncInputAndFocus(target)
  if reducedMotion or near(x, target): finish(id, target)
  else: animateFrom(x, target, v, onEnd=() => finish(id, target))
finish(id, target):
  if id == generation: applyFinalState(target)
```

Scale tween duration by remaining distance. Preserve spring velocity. Block click-through during modal exit. Move focus out before hiding. Only the current close may remove the scrim and restore focus. On teardown invalidate callbacks, remove listeners and timers, and retain business results. Reduced motion enabled mid-flight ⇒ stop nonessential movement, show static press, selection and final states, and snap or highlight the camera target.

## Diagnose

Flash ⇒ check remounts, resource resets and first-frame values. Blur ⇒ check scale, filters and text alignment. Speed varies with frame rate ⇒ interpolate by monotonic elapsed time and handle pauses. Jank ⇒ trace input, scripts, layout, paint, compositing and uploads before batching work or caching. Watch at normal speed for rhythm, slow down for intermediate frames and disable motion to verify behavior.
