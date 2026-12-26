# Status, feedback, and recovery

## busy

> Action → immediate feedback + local pending state → actual result. Unknown total ⇒ ¬ invent percentages. Distinguish initial load from refresh.

[G] [Loading guidance](https://primer.style/product/ui-patterns/loading/) recommends feedback near the affected content and minimal layout shifts during replacement.

- First load ∧ known layout ⇒ use static placeholders matching the heights of real titles, main columns, and avatars. Unknown layout ⇒ brief status text. Local refresh ⇒ keep existing data only if it still belongs to the current scope and mark it as updating. Account, permission, or repository change ⇒ remove previous content first.
- Give immediate press feedback. Keep a pending button's width or allow necessary wrapping. Show progress alongside an accessible name. Lock only conflicting actions. For long tasks, show the phase, latest activity, and any way to cancel. If cancellation is unavailable, explain the effect of leaving.
- Measurable progress ⇒ completed / total with units. Variable or unknown total ⇒ phase text or indeterminate progress. Upload complete ≠ processing complete. Let independent regions finish separately so one avatar cannot hold up the page.
- Test instant completion, long waits, recovery after failure, continued typing during refresh, and disabled animation. Keep skeletons unfocusable and avoid suggesting real counts. Announce the start and outcome to screen readers without repeating every poll.

## empty

> Nothing created ≠ no matches ≠ no permission ≠ read failure. Choose actions from evidence and preserve conditions needed for recovery.

[G] Choose [empty state](https://primer.style/product/ui-patterns/empty-states/) graphics, titles, and actions by intent. For [partial outages](https://primer.style/product/ui-patterns/degraded-experiences/), identify the affected area.

|Observable fact|Inline copy example|Next step|
|---|---|---|
|Collection loaded and no items ever created|No issues here yet|Show New issue only with permission|
|Zero filtered results|No issues match these filters|Edit or clear filters|
|All items handled|You're caught up on today's notifications|View completed items or finish quietly|
|Independent module failed to load|Unable to load participants right now|Retry in place and keep the main content|
|Access restricted|This account can't view this content|Switch accounts or request access as policy allows|
|Offline with cached data|Showing the last synced version|Show sync time and offer to reconnect|
|Unknown or undisclosable|This item couldn't be found or viewed|Keep a safe way back|

First use may warrant a small illustration and one primary action. Preserve input and query when filters return no matches. Keep local errors confined to their region. Never infer an empty collection, successful deletion, or an object's existence from missing fields. Test 0 items, a 404, a partial response, and stale cache.

## message

> Scope determines placement, persistence determines format. Object + outcome + next step. Keep the only recovery action available after messages disappear.

Choose feedback by scope and persistence. Field error ⇒ beside the field. Row failure ⇒ cause and recovery on that row. Region unavailable ⇒ notice at its top. Global interruption ⇒ page banner. Decision required first ⇒ dialog. Brief, recheckable result ⇒ toast or button label change. Never rely solely on an auto-dismissing message for a critical failure or the only undo action.

- Content ≔ object + what happened + what was preserved + next step. For example, “Publishing didn't finish. Your draft is saved. Upload 2 attachments again.” Make technical details expandable and keep credentials, private paths, and raw logs out.
- Combine repeated failures by object and cause. A new success can clear only stale messages for the same operation. Keep pop-up notices from stealing focus. If dismissing a banner removes the focused control, move focus to related content.
- Copy ⇒ briefly show “Copied” only after clipboard success. Offer manual selection on failure. Undo ⇒ identify the object and time limit. Keep errors visible if server restoration fails. Test two operations finishing in succession, switching windows, and hearing each result only once.

## async

> Match reads by scope and generation, writes by object, version, and operation ID. Timeout ≔ unknown. Check first. Late acknowledgments ¬ overwrite newer drafts.

`readKey ≔ actor + scope + query + sort + page + generation`. `writeKey ≔ actor + resourceID + expectedVersion + operationID`. Treat these as UI checks and use the existing protocol's fields.

1. Increment the generation on query changes. Compare the complete key before accepting results. In A → B → A, old and new A have the same text but different generations. Canceling old requests can save resources. Still guard against late responses.
2. Before writing, retain the confirmed baseline and draft. Prevent double submission while sending and allow unrelated input. Match acknowledgments to the object, version, and operation. A stale success updates only its matching baseline and leaves later edits intact.
3. Rejected ⇒ explain the restriction. Validation failure ⇒ preserve input. Conflict ⇒ show current and proposed values for review before reapplying. Timeout ⇒ outcome unknown. Check the job or refetch first. Follow the backend's idempotency contract for retries. Closing a dialog ≠ canceling a remote task.
4. Server confirms queueing only ⇒ show queued. Completion ⇒ synchronize list, details, and counts. User switched objects ⇒ update the correct object's cache and avoid unrelated notices on the new page. Test double-clicks, reversed responses, success despite disconnection, and permission revocation during editing.

## batch

> Execution set ≔ succeeded + failed + skipped + processing + unverified, with mutually exclusive counts. Retry only confirmed failures.

Execution set S ≔ selected targets identifiable at confirmation, minus manual exclusions. Show scope, count, action, and consequences. If all matches cannot be frozen, act only on explicit IDs. Never add objects after confirmation.

- Partition ≔ confirmed success + confirmed failure + skipped + still processing + unverified. Each ID belongs to exactly one group. Counts sum to |S|. Missing acknowledgments stay unverified and contribute to neither success nor failure. Show “8 of 12 succeeded, 2 failed, 1 skipped, 1 unverified.”
- Update successful items and remove them from the retry set. Keep failed items checked with reasons and offer “Retry 2 failed items.” Explain skips such as missing permission or version changes. Offer “Check status” separately for unverified items. Recheck targets and permissions before retrying. Rows filtered out ⇒ keep the summary accessible.
- Preserve the reading position. Let the result bar expand to reveal failed rows. Canceling unsent work preserves completed outcomes. If the active control disappears, return keyboard focus to the results heading or next actionable row.
- Test duplicate partial acknowledgments, a row retry racing a late response from the old batch, and the latest item succeeding just as cancellation occurs. Receipt of a batch response alone cannot establish success for every item.
