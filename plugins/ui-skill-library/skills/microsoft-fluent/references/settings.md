# Settings · Windows settings and property panes

## groups · Organize settings around values
- Orient users with a path or page name in the header. Show scope where needed, e.g. “This device” or “Current workspace”. Give each group a short heading. Arrange each row as semantic icon / label and explanation / current value or primary control / optional expansion indicator. Give buttons and switches distinct click behavior.
- Subpage ⇒ trailing directional arrow. Expandable row ⇒ disclosure indicator and aria-expanded or native equivalent. Immediate effect ⇒ switch. Staged change ⇒ checkbox or form + Save. Use radio groups for a few mutually exclusive values and dropdowns for longer lists. Never use a switch for a one-time command.
- Independent settings may use subtle borders and small corner radii. Keep related rows on one surface and align headings and body text along the left edge. Keep labels stable, show explanations conditionally and display current values separately. At narrow widths, move controls to the next line without shrinking hit targets.
- A simple row with one action can use its entire area as a hit target. Give embedded links and buttons separate targets. Clicking a control must never also expand the row. Explain how to enable prerequisites for disabled settings. For sensitive or restricted items, disclose only what the user may know.
- Prioritize actual values and their sources. Distinguish policy locks, inheritance, automatic and manual settings, and reset to defaults. Identify whether a change affects this file, this project or all workspaces. Search results should lead to the relevant settings row.

## inputs · Form details
- Keep labels visible and legible alongside examples. Associate required status, format, units, range and errors with the field. Avoid premature errors on initial display. Offer a specific correction after blur or submission and let further input clear the error.
- Preserve IME composition, caret and selection during edits. Allow temporary minus signs, decimal points and incomplete input in numeric fields. Validate completed values against actual locale and range rules. Changing units must never silently change stored precision.
- Give sliders a value, unit, keyboard step and precise input or presets. Allow local previews during frequent drag updates. Follow business rules for commit timing. Preserve request cadence and server decisions.
- Use stable keys when filtering lists. Preserve context when clearing filters. If a multi-field submission fails, focus the summary or first error and retain other fields. Explain the fix, e.g. “Enter a port number between 1 and 65535” only when that is the actual range.
- A mixed checkbox means partial selection. Represent unloaded data separately. Show loading while fetching switch state in the background. Never display an unknown value as “Off”.

## save · Three ways to save
1. Immediate local application ⇒ change value → sync UI → persist successfully or indicate that it applies only to this session. If writing fails, report the precise result, e.g. “Applied for this session. Couldn’t save to this device.” Offer Undo only if rollback works.
2. Immediate remote application ⇒ keep desired and confirmed separate. Prevent duplicates before sending. Show the intended value with a pending indicator while processing. Update the saved value only after the latest acknowledgment confirms it. On failure, restore the last confirmed value or retain the unsynced change according to the product. Verify unknown outcomes after a timeout first.
3. Batch form ⇒ keep original / draft / revision separate. Capture a snapshot on save. An old acknowledgment must never clear newer edits made after submission. Cancel discards only edits within the current scope. On exit, preserve edits or prompt according to existing policy.
- “Restore defaults” should identify affected items and unaffected policy settings. Compare changes first. Offer recovery when undo is reliable. Require explicit confirmation for dangerous, irreversible changes with global impact.
- Retest ≔ change a value → change again quickly → first response arrives late → disconnect → return → reload. Check that control state, status, persisted data and backend values agree.
