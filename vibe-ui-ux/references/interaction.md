# Interaction and async results

## State and submission

Reuse existing state management. Navigation, focus and animation must not overwrite business facts. Check the API and reply handlers before assuming cancellation, lookup or idempotency. Consider starting a device.

| Event | Feedback → observable result |
|---|---|
| Choose a mode only | Update draft → 0 start requests, device unchanged |
| Missing prerequisite | Explain the blocker and remedy nearby → no submission |
| Valid start | Before yielding, atomically check for conflicts and register target, action, available ID and draft version → show pending, retain confirmed state, allow independent actions |
| Accepted only | Queued or processing → await final evidence. Without reliable totals, omit percentages and ETAs |
| Running confirmed | Update the original device and clear only its matching request → offer Stop. Guard against key repeat or a second click triggering Stop |
| Explicit rejection | Release this operation’s lock, keep the draft, show a readable cause and remedy → allow retry after correction. Avoid retry loops and raw stack traces |
| Timeout or disconnect | Outcome unknown + last confirmed value and time → reconcile via existing lookup or reconnect. If unresolved, keep conflicting actions blocked and explain how to check. Resend only if nonexecution is certain or retry is safe by contract |

## Races and saves

Partial completion ⇒ reconcile per item and operation. Keep completed work out of retries. Distinguish an explicit rejection from a missing reply and apply permission checks per target. A batch status must account for exceptions. Verify actual effects after reopening and after a late reply, including items no longer visible under the current filter.

- Search previews ⇒ latest input wins. Writes ⇒ reconcile each result by target and operation. A balance change alone cannot prove a particular debit. Request ID ≠ business revision. Reread through the existing API when order is uncertain.
- Submit on A → switch to B → A replies late ⇒ leave B alone. A newer operation on A ⇒ old replies, timeouts and `finally` blocks cannot clear its pending state or steal focus. Page-local guards cannot ensure one write across windows.
- Save v1 → edit v2 ⇒ success acknowledges only v1. Failure must preserve v2. Keep the unsaved indicator and use existing conflict resolution. Limit optimistic updates to low-risk reversible changes.

## Back and recovery

Esc or Back ⇒ exit one layer at a time, honoring unsaved edits. Only modals trap focus and block background input. Place focus on entry. On close release listeners, animations and focus traps, then restore focus to the trigger or a nearby alternative. Preserve filters, selection and scroll anchor on return.

Close view ≠ stop waiting ≠ cancellation confirmed. Verify undo as well. On reopen, reconcile pending work and actual state per object. Never resubmit merely because the view was destroyed.
