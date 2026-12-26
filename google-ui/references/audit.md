# Audit · Evidence-based acceptance

## inspect · What each input can establish
- Screenshots show visible structure, relative size, occlusion and captured state. Without a scale use proportions and estimates. They cannot prove keyboard or screen reader support, latency, button behavior or exact tokens.
- For video, check frame rate and edits first. Record event times, inputs, UI responses and outcomes. Flag uncertain data authenticity, latency sources or backend behavior for testing.
- Code establishes implementation paths. Verify task completion in a runnable environment by reproducing a full path when possible. Specify window, theme, language and input. Match data, dimensions and position in comparison images.
- Rank by task impact. P0 covers wrong target, data loss, unintended action or blocked main flow. P1 covers poor discoverability, unreachable focus, misleading state or severe overflow. P2 covers inconsistency, distraction or minor layout issues. Adjust by consequence. Avoid scoring personal preferences.
- Each finding ≔ location/trigger → observation → consequence → smallest fix → retest condition. If none, state coverage and blind spots. Keep audits read-only.

## matrix · Risk-based coverage
Test combinations with a causal link. Avoid a full Cartesian product. Minimum coverage depends on the deliverable.

|Risk|Test combination|Pass condition|
|---|---|---|
|Hierarchy|Still first view, grayscale, quick scan|Page, object state and primary action identifiable. Label as design judgment without user tests|
|Layout|Minimum width, ±1 unit at each breakpoint, normal width, short height|No main overflow, occlusion, duplicate navigation or lost focus|
|Text|Chinese, long filenames, numbers, 200% text, RTL|Negatives, units and key verbs intact. Identities distinct|
|Color|Light / dark / forced colors, default, selected, error, keyboard focus|Multiple cues for essential information. Text and controls meet adjacent contrast requirements|
|Input|Keyboard round trip, touch, mouse, IME, paste, rapid repeats|Target reachable, one execution per action, editing uninterrupted|
|State|Initially empty, filtered empty, slow, offline, denied, failure, retry|Accurate causes, data retained, real recovery path|
|Concurrency|Send A then B, receive B, switch object, receive A|Correct ownership. Earlier attempts cannot overwrite newer results|
|Motion|Close while opening, cancel drag, resize and reduce motion mid-transition|Final semantics, visibility, hit areas, scroll and focus agree|
|Performance|Long lists, continuous generation, repeated toggles, offscreen|No runaway timers or duplicate subscriptions. Report measured results|
|Fidelity|Same business path and request logs before and after|Behavior, permissions, saved data, shortcuts and data contracts stay in scope|

## triage · Failure → smallest fix
- “Looks like a colorful admin template” → keep one work surface, remove redundant card layers and emphasize the current task once. Check navigation and actions in grayscale.
- “Only the corners look Google-like” → adjust role pairs, type scale, action priority and states before adding more rounding. Check three states beyond a single still.
- “Pixel feels too busy” → reserve the strongest morph for one meaningful change. Stop bouncing lists and numbers. Test rapid toggles.
- “Gemini flickers or steals scroll” → stabilize message keys, update completed blocks locally, reserve image ratios and follow based on pre-update reading position. Reproduce streaming while scrolling up.
- “Dark mode blends together” → check surface order and foreground roles, then add necessary boundaries. Avoid stacked shadows. Measure composited screenshot colors.
- “Narrow layouts lose focus” → save selected ID and focus intent. Restore once after reflow. Test simultaneous user focus changes to prevent focus theft.
- “Frames drop only while scrolling” → separate layout reads and writes, stop offscreen motion and remove column-wide filters. Measure identical data and gestures before and after.
