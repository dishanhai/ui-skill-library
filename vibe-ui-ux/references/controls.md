# Controls and input

## Choose by effect

Check existing components and callers. Identify the target, verb, selection count, commit point and reversibility. Similar controls can write to different destinations.

| Effect | Control and boundary |
|---|---|
| Execute once | Verb button. Name the target when ambiguous. High stakes ⇒ explain scope and consequences. Preserve confirmation, cancellation, reauthentication or undo as applicable. |
| Navigate | Link or native navigation item. On the web preserve Back, copy link and open in new tab. |
| Switch peer panels | Tabs. Slow loading ⇒ arrows move focus, explicit activation loads the panel. |
| Choose one | Few comparable values ⇒ radio group, optionally segmented. Many ⇒ select or combobox. Optional ⇒ offer clear. |
| Select several or stage a boolean | Labeled checkboxes. Represent partial selection on Select all. Batch save ⇒ edit the draft until submission. |
| Apply a binary preference immediately | Switch with a stable name. Rejection ⇒ restore confirmed value. Uncertain outcome ⇒ mark unconfirmed. |
| Toggle a tool like Bold | Stable button name with a pressed state. Read-only status uses text without clickable styling. |
| Adjust a number | Slider for preview, number field or stepper for precision. Share value, units, range, step, empty state and commit rules. |
| Inspect details | Compare ⇒ inline disclosure or nonmodal pane. Separate task ⇒ detail page. Use a modal only when work must pause for a decision. |
| Explain briefly | Focusable tooltip or persistent text. Keep risks, requirements, errors and the sole way forward visible. |

Start = command. Auto-start = preference. Running = fact. Desired state ≠ actual state. Emphasize the next action per group. If immediate and staged edits coexist, group and label them by commit point.

## Input and focus

- Prefer native semantics. Verify accessible name, role, value, selection, disabled state and screen reader output. Name icon buttons. Avoid nested controls. Make labels clickable and cover the visible target.
- Focus ≠ selection. Distinguish both in high contrast. Expose disabled reasons where readable, respecting visibility permissions. `aria-disabled` does not block events. Guard submission too.
- Preserve native web keys. Give composite widgets arrow navigation and an exit. Suppress submission during IME composition. Provide touch alternatives to hover, secondary click and drag.
- Desktop ⇒ check shortcut conflicts. Games ⇒ check focus neighbors, confirm/back, controller ↔ mouse and wheel ownership.
