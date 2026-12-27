# Layout and reflow

## Hierarchy and breakpoints

Choose [the task](tasks.md) before choosing density. Reserve the object and decision cues first. A cover grid helps visual recognition, aligned rows help numerical comparison, and an inspector helps repeated edits. Sketch with real labels, comparable units, the longest meaningful error and actual height. Preserve a reading measure in prose and an unobstructed canvas in an editor.

Keep the target, confirmed state, critical inputs, primary action and blockers in view. Tight space ⇒ trim decoration → collapse secondary details → reflow frequent comparisons. Keep details reachable and units paired with values. Reuse type and spacing. Group by alignment, reserving strong boundaries for independent work areas.

- `available = container − safe insets − padding − persistent bars − dividers`. Deduct each once.
- `side by side ⇔ available ≥ Σ column minima + Σ gaps`

Measure rendered translations, largest values, units, pending and error messages. With 680 available, navigation 144 + preview 320 + details 220 + 2×16 = 716. Collapse navigation to 56 ⇒ 628. Verify that destinations remain recognizable and reachable.

- Test both sides of each breakpoint, scrollbar onset, large text and short screens. Avoid measurement loops that toggle layouts. Reserve space for fixed footers. With the soft keyboard open, keep focus, errors and submission reachable.
- Wide editor ⇒ list, editor and properties side by side. Medium ⇒ collapse properties. Narrow ⇒ drill down, restoring drafts and position on return. Keep labels and errors with fields. Recheck reading and focus order after stacking.
- Terminals ⇒ preserve the target and controls. Move details before changing the camera. Never invent telemetry. Tables may scroll locally if row identity and headers remain clear.
- Follow new content at the bottom per product policy. When reading history, preserve the visible anchor. Stream local updates without taking focus. Keep targets stable between press and release.

## Symptom → check

- Clipping ⇒ check track and child minima, wrapping and clipping ancestors. Let users view or copy full identifiers. Avoid hiding page overflow to conceal clipping.
- Missed clicks ⇒ inspect transparent layers, transforms and clips. Click centers and edges and identify the event recipient.
- Scale mismatch ⇒ share coordinates for drawing, clips, hit tests and tooltips. Web ⇒ container. Desktop ⇒ window and system type size. Games ⇒ logical resolution and GUI scale.
- Drawer jumps ⇒ inspect scroll locks, scrollbar width, remounts and focus scrolling. Wheel leakage ⇒ check event consumption at both ends of the inner list.
