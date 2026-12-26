# Feedback · User actions and actual state

## lifecycle · Async controls
[D] Map entityId × operationId × revision → visual state. Use existing async contracts. Track missing server fields locally only. A visual change grants no protocol edits or extra writes.
- idle → pending → success | partial | failure | cancelled | unknown. Give each retry a new attempt ID. Stale reply ⇒ never overwrite newer objects or input. Detaching a view listener alone cannot cancel remote work.
- Give immediate UI feedback on click. Confirm outcomes only from reliable signals. Keep layout for short waits and show lightweight progress for noticeable waits. Measure to choose timing. Deduplicate repeat actions while keeping other objects interactive.
- Known progress ⇔ reliable completed quantity, positive total, clear unit and stage. Show only known running items and pending counts in queues. No data ⇒ indeterminate indicator or event text. Never invent percentages, speeds or countdowns.
- Limit optimistic updates to permitted, reversible, low-risk actions. On failure check versions and roll back only that change, preserving later edits. Unknown destructive or external write outcome ⇒ verify before any repeat.
- Keep input after save failure. Offer a working reconnect or draft path offline. Follow product retry policy. Prevent animations from triggering duplicate requests.
- Multiple affected objects ⇒ summarize scope, then identify each failed object and cause. Permission change or deletion ⇒ stop invalid actions and offer a safe destination.

## surfaces · Feedback placement
|Situation|Location|Minimum information and action|
|---|---|---|
|Start typing|Field and adjacent help|Scope, limits, editable text|
|Local validation error|Below field|Object, failed condition, remedy|
|Brief success|Object state or snackbar|Completed object + working Undo|
|Initial load|Content slot|Stable dimensions and modest progress cue|
|Background refresh|Beside prior result|Age of previous content and refresh status|
|Initially empty|Content center or first row|Meaning + permitted create/import action|
|No filter matches|Between filters and list|Keep conditions and offer clear|
|Access denied|Affected area|Restricted scope and available access request|
|System unavailable|Persistent banner or page|Impact, recovery conditions, remaining options|
|Decision needed|Modal or inline confirmation|Object, impact, alternative and exit|
|Unknown outcome|On the object|Unconfirmed state and way to verify|

- Choose one primary announcement per event. Keep cross-region details inline to avoid simultaneous announcements. Use polite for brief status updates. Reserve assertive for urgent blockers.
- Deduplicate concurrent messages by object and attempt. Remove Undo when its window expires. Make errors traceable without exposing sensitive data.

## copy · Chinese UI copy
- Start with verb + object. Omit the object when obvious locally. Use one term per concept. Avoid sequences of generic “OK”, “Execute” and “Success”.
- Before submission “Move to trash”, pending “Moving 3 files”, confirmed “Moved 3 files”, failed “1 file wasn’t moved. Check access permissions.” Derive counts from actual events.
- Disconnected with unknown outcome ⇒ “Save unconfirmed. Check file status first.” Confirmed failure with retained draft ⇒ “Couldn’t save. Your draft is safe.” Promise draft retention only when supported.
- For irreversible deletion state scope and consequences directly. Use tooltips for outcomes or shortcuts and avoid repeating long titles. Use the same primary verb for buttons and screen reader names.
- Protect Chinese negation and essential units from clipping in fixed widths. Make error codes copyable and lead with an actionable fix.
