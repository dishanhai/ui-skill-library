# Project views and scheduling

## views

> One dataset × multiple views. View settings ≠ item fields. Discarding layout changes ⇒ ¬ undo confirmed edits.

- [G] Each project view has a tab. A dot beside its name marks unsaved filter, grouping or sorting changes that others cannot yet see. [Manage views](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/managing-your-views)
- Arrange tabs below the project name. Bold and underline the active tab. Each has a layout icon + name + menu, with New at the end of the strip. Beside the query field below, show view settings for fields, grouping and sort by layout. On narrow screens, move overflow into a picker and keep the active name visible.
- View ≔ presentation settings for the same items. Δ filter affects visibility only. Δ item field affects other views. Settings changed ⇒ show a readable unsaved indicator with Save, Save a copy and Discard. Explain missing permissions and preserve temporary settings on failure.
- Arrow keys move between tabs, Enter switches and Esc exits menus. Restore focus and scroll per view. Discard layout changes and verify a confirmed assignee change survives and other views reference the same item.

## table

> Row ID × field → actual value. Arrows navigate cells. Input takes priority during edits. Preview field changes before moving groups.

- [G] Project tables can hide fields. When grouped by field, dragging an item to another group writes that group's value. [Table layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-table-layout)
- Put field type, name and sort direction on a tinted header. Narrow row numbers + flexible title + typed field columns. Use hairlines to align cells. Group headers show a toggle, value and count. Scroll horizontally within the table. On narrow screens, prioritize title and state. Pinned columns crowd the editor ⇒ edit one row in a detail view.
- Use semantic tables for static comparisons. Editable grid ⇒ one tab stop, arrows to move, Enter to edit, Esc to cancel uncommitted input. While editing, yield keys to the input and IME. Distinguish empty and read-only values.
- Preview the field change before crossing groups and offer a menu alternative. Track saves by item ID + field. Reject stale acknowledgments that would overwrite newer edits. Row moves after sorting ⇒ follow the item with focus. Explain where it went if filtered out. Hide and restore a column to verify intact values.

## board

> Destination column ≔ field value. Move → insertion preview → recheck → acknowledgment. Esc or drop outside ⇒ restore with no writes.

- [G] Boards can group by a single-select or iteration field. Crossing columns updates that field. Column limits warn but still allow additions. [Board layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout)
- Use equal-width tinted columns in a row. Header ≔ marker, name, count and limit, menu. Give cards thin borders, muted source and number at top, a prominent title, then labels and assignees. Keep drop and add targets in empty columns. On narrow screens, allow single-column switching with neighboring names visible.
- Respond immediately on handle press. Past the drag threshold, follow the pointer and leave a placeholder. Show destination outline + insertion line + field change preview. Automatic sorting ⇒ mark the expected final position. Recompute after edge scrolling and recheck destination, permissions and version on release.
- Esc, out-of-bounds drop or pointer cancellation ⇒ remove the preview, restore position and focus, write nothing. A keyboard menu can set the column and, for manual sorting, position. Mark pending until acknowledged, restore on failure and refetch on conflict. Cancel after crossing columns ⇒ field and both counts stay unchanged.

## roadmap

> Item × date or iteration → bar. Drag center to preserve duration or ends to resize. Offer date inputs. Check calendar days across time zones.

- [G] Roadmaps position items by date or iteration fields. Dragging can change start and end dates or iteration. [Roadmap layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout)
- Align item names on the left and bars on the right with shared row heights. Label major ticks by year and month, minor ticks by week or day. Label today and bar endpoints. List unscheduled items separately. Anchor zoom to the focused date and offer a chronological text view on narrow screens.
- Drag the center to move a fixed span or an endpoint to change one date. Preview dates by the pointer. Snap iterations to valid ranges. Start after end or invalid drop ⇒ explain and block submission. Esc, pointer cancellation or dropping outside restores previous values. Support equivalent keyboard edits through date fields or iteration menus.
- Recheck range and version on release. Keep the pending indicator until acknowledged. Restore on failure and offer Retry. Interpret date boundaries per project conventions. Test month boundaries, leap day and time zone changes. Reopen date-only fields and verify the same calendar day.
