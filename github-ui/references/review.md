# Pull requests and reviews

## header

> Title + number + source and target → comparison range + viewed progress. Filtered progress ≠ overall progress.

Lead with the title and muted number. Next, label Draft, Open, Merged or Closed and state “Author wants to merge source into target.” Include both owners for cross-repository changes. Allow branch names to be copied, truncate in the middle and expose full names on keyboard focus.

Give Conversation, Commits, Checks and Files changed separate tabs. Reserve space for pending counts. Files changed ⇒ keep comparison range, viewed progress and the review submission control visible. On narrow screens, wrap the title, keep the selected tab in view while scrolling horizontally and retain number and state after a long title scrolls away.

[G] Marking a file Viewed collapses it. Subsequent changes to that file remove the mark. [Track review progress](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request)

Filter ten files to two and mark one viewed. Show filtered and overall progress separately. Simulate a change to that file and check the progress decrease, prompt to review again and focus position.

## diff

> Both revisions + old and new line numbers + change signs → aligned columns. Narrow screens use unified view. No mapping ⇒ keep old snippet and draft.

[G] A PR's three-dot comparison `A...B` shows changes from the branches' merge base to the latest commit on source branch B. Two-dot `A..B` compares endpoints directly. [Compare branches](https://docs.github.com/en/pull-requests/reference/branches)

Label the range “Entire PR” or “Two selected commits” and show the actual short SHAs. Before switching, capture the revision pair, file path and side of the current line. No reliable mapping ⇒ return to the file header, explain why and retain the previous revision link and original draft.

Place a file tree on the left. Give each file a slim header with path, addition and deletion counts and a collapse toggle. In split view, put old on the left and new on the right. Show both line numbers, change signs and word-level fills. Align each hunk and equalize heights when expanding context or comments. On narrow screens, switch to unified view with both line numbers. Scroll long code only inside its block.

Use the keyboard to expand context above an old line, then switch between split and unified views. Verify the original line remains visible, renamed files show both paths and unloaded large files are clearly marked.

## thread

> Anchor ≔ PR × revision pair × path × start and end sides and lines. Reflow ≡ anchor. Reselect invalid anchors. Outdated ≠ resolved.

[G] GitHub's line comment API uses commit, file path and line position. Use `LEFT` for deletions and `RIGHT` for additions or context. Include start line and side for multiline comments. [Review comment parameters](https://docs.github.com/en/rest/pulls/comments)

Show the plus beside line numbers on hover and focus, always on touch. Choose first line → drag or specify last line → open the editor below the range. Support both endpoints by keyboard. Repeat file, side and range in the editor header. On narrow screens, keep the final selected line and editor above the virtual keyboard together.

Draft anchor ≔ PR + revision pair + path + side and line at each endpoint. Wrapping, collapsing or filtering ≡ anchor. New commit with no reliable line mapping ⇒ show the old snippet and retain text. Require a new selection before posting against the latest revision. Mark outdated and resolved independently.

Use a diff where left and right line 42 differ. Draft on the deleted line, then switch to unified view. Verify the comment stays with the deletion and focus returns to the original trigger on editor exit.

## submit

> Editing ≠ pending ≠ published. Summary + per-file check + exact outgoing count → submit. Check records after timeout.

[G] Publish line comments immediately or [add them to a review for batch submission](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/commenting-on-a-pull-request). Pending comments are visible only to their author. Choose Comment, Approve or Request changes at submission. [Review workflow](https://docs.github.com/en/pull-requests/get-started/reviewing-pull-requests-quickstart)

Offer “Post this comment now” and “Start a review” for the first comment. Add later comments to the same batch. Distinguish active edits, saved pending comments and published comments. Show the pending count on the submission control. Group linked comments by file and list unsaved drafts separately. Offer only decisions available to the current role. Require explicit approval selection.

On narrow screens, use full-screen confirmation with the summary, count and a way back to editing. Esc ≡ pending content. State how many comments will be lost before discarding a batch. Block duplicate submission while sending. On timeout, check server review records first.

Simulate one pending comment in each of two files and a third still being edited. The preview should specify two outgoing comments. After reconnecting, verify no duplicates and that the third remains editable.

## merge

> Passing CI ≠ merge eligibility. Check permissions, protections, approvals and conflicts against the latest commit. Queued ≠ merged.

[G] Protected branches may require approvals, status checks, resolved conversations or a merge queue. Queued changes must pass checks with the latest target branch and changes ahead in the queue. [Branch protection and queues](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

End the conversation with current-commit checks, approvals, conflicts and permissions. Blockers ≻ all-green summary. Identify who can address each blocker and link the action. Server still computing ∨ stale commit results ⇒ show verification in progress and defer direct merge. Queue required ⇒ label the primary button “Join merge queue”.

Direct merge allowed ⇒ list only supported repository methods. Restate target branch, source SHA and history impact at confirmation. On narrow screens, put restrictions above the button. Restore focus on cancel. Revision changes during confirmation ⇒ recheck. An enqueue acknowledgment means queued only.

Simulate passing CI with one approval missing, queued checks still running and a server-confirmed merge. Show Merged and a result link only in the final case.
