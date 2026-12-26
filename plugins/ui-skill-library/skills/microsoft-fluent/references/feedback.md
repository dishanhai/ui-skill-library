# Feedback · Errors, notifications and recovery

## status · Put feedback close to its cause
|Situation|Primary feedback|Keep available|
|---|---|---|
|Field error|Inline supporting text|Input and a way to focus the field|
|One row in progress|Busy state or progress in place|Object and action names|
|Group of background tasks|Task pane users can inspect|Known stages and scope of failures|
|Page-wide permission or connectivity issue|MessageBar / InfoBar|Impact and a feasible next step|
|Nonblocking success|Subtle status or toast|Actual outcome and available undo|
|Decision required|Dialog or inline confirmation|Object, consequences and exit|
|Unknown outcome|Persistent object status|A way to verify the result before calling it a failure|
- Show pending feedback immediately. Short tasks may omit the spinner. Use determinate progress only with a known stage and reliable denominator. Keep the button's dimensions and prevent duplicate actions without indiscriminately locking the app.
- Determine state by operation ID, object ID and attempt number. Deduplicate notifications for repeated responses. A timeout can show “Awaiting confirmation”. Retry only when safe and supported. For partial completion, identify the subset users can fix.
- During background refreshes, retain old content and indicate its freshness. Distinguish an initially empty view, an empty filter result, read failure, permission denial and data still loading. Avoid taking focus while the user types.
- Give each event one primary announcement surface. Use polite for announcements and reserve assertive for urgent issues that block the task. Keep essential information available beyond transient notifications.

## overlays · Lifecycle of transient layers
- Use a Tooltip only for extra explanation or a shortcut. Support hover and keyboard focus to open and Esc to dismiss. Never put required clickable actions inside. Use an interactive overlay for links, inputs or confirmation.
- Use a flyout for temporary choices or details and a non-modal pane for persistent comparison. Reserve dialogs for decisions users must address now. Choose an appropriate initial focus target. For complex content, consider the heading. Avoid default focus on irreversible actions.
- True modals block background interaction, cycle Tab within the modal, provide a visible exit and follow existing Esc rules. Protect unsaved data. On close, return focus to the trigger or a surviving logical neighbor. A translucent scrim alone cannot enforce modality.
- When content is too tall, fix essential headings and actions in place and scroll the body. Leave space at display edges and for the on-screen keyboard. For submenus and nested overlays, only the topmost layer handles dismissal.
- Attach message bars to the affected region. Combine multiple messages by severity and object to prevent layout shifts. Dismissal does not resolve an issue. Keep Snackbar/Toast clear of bottom controls, the editor and system gesture areas.

## words · Chinese microcopy in translation
- Use object or value names for labels and a verb plus object for buttons. Distinguish status, next steps and confirmed results. For example, use “AutoSave” for a switch, “Saving” for a status and “Save a copy” for a command.
- Local draft written but upload failed ⇒ “Saved on this device. You can retry the upload when the connection returns.” Promise this only if local saving works. Unknown outcome ⇒ “We couldn’t confirm the save. Check the file version first.”
- Empty selection ⇒ “Select a file first to view its properties.” No matches ⇒ “No items match your filters.” + Clear filters. Permission restrictions ⇒ point to the actual administrator or access request option.
- For high-risk confirmation, name the specific action in the title. Describe the object, consequences and recovery options in the body. Pair Cancel with the execution verb. Put error codes in copyable details and show actionable fixes by default.
- Test localized times, plurals, long names, mixed Chinese text and screen reader pronunciation. Never truncate negations or units. Use familiar terms and keep rule numbers and developer variables out of product copy.
