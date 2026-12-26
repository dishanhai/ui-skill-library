# Workflow runs and troubleshooting

## runs

> Workflow × run ID → trigger + commit + status + duration. Return by ID, ¬ row number.

[G] Select a workflow in the Actions sidebar, then open a run by name to view its summary. [Viewing workflow run history](https://docs.github.com/en/actions/how-tos/monitor-workflows/view-workflow-run-history)

List “All workflows” first in the sidebar and add file paths to disambiguate duplicate names. Give each run two lines. Place its status icon and text beside the title, then show the triggering event, branch, short SHA, and initiator below. Right-align start time and duration. Show wait time while queued, elapsed time while running, and a conclusion only after completion. Distinguish cancellation from failure.

Let users clear branch, event, and status filters individually. On narrow screens, move the workflow selector above the list, keep the current scope, and move times down. Offer “Clear filters” for no matches. On load failure, retain filters and offer retry. Show workflow setup guidance only on first use.

Use the keyboard to open the older of two runs with identical titles. Add a run to the list, then go back. Verify the original run number and filters are restored and focus stays off the new row.

## jobs

> Run × attempt × matrix combination → dependency graph. List jobs in dependency order on narrow screens. Skipped ≠ failed, awaiting approval ≠ queued.

[G] Each node in a run graph represents a job, edges indicate dependencies, and selecting a job opens its logs. [Workflow visualization graph](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-the-visualization-graph)

Show workflow, run number, commit, and attempt number in the summary header. Arrange dependencies from left to right and stack parallel jobs in each stage vertically. Show status, name, and duration on each node. Include OS and runtime versions for matrix jobs. Summarize status counts when collapsed and make failing combinations easy to reach first.

Use distinct labels for skipped, canceled, awaiting approval, and queued. Downstream job did not run ⇒ identify an upstream cause only with evidence. On narrow screens, use a dependency-ordered list with inline links such as “Depends on build.” Follow the same keyboard order and return from logs to the original combination.

Test three OSes in parallel, one failure, and a skipped release. The collapsed matrix should reveal the failure count. Expand it to reach the failing log directly. The release row must add no extra failure.

## log

> Step → searchable scope → line anchor. Manual scroll up ∨ text selection ⇒ pause auto-follow + count new lines. Limit horizontal scrolling to the log.

[G] Failed steps expand automatically. Search covers expanded steps only. Select a line number to get a link to that line. [Viewing and searching workflow logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs)

Group collapsible steps under the job title. Keep status and duration in each header. Label the search field “Search expanded steps” and show the match index with previous and next controls. No matches with collapsed steps ⇒ offer to expand and search again. Deep links expand the relevant step and highlight the target with context on both sides.

Use monospaced text + a separate line-number column. On narrow screens, let only the output scroll horizontally. Offer line wrapping and omit visual wraps when copying. Scrolling up, selecting text, or searching by keyboard ⇒ pause auto-follow, show the new line count, and offer “Jump to bottom.” Keep loaded content on disconnect and explain when expired logs are inaccessible.

Place the only error in a collapsed step and confirm search finds it after expansion. Scroll back to the error and append a hundred lines. Verify that the selection and scroll position stay put.

## rerun

> Original commit + attempt + target jobs + downstream effects → confirmation → new server-side attempt. Check status first on timeout.

[G] Users with repository write access can rerun workflows within 30 days of the initial run. Full and partial reruns share a limit of 50 reruns per run. Reruns use the original event's SHA and ref and the original initiator's permissions. Rerunning failed or selected jobs also reruns their dependent jobs. [Re-running workflows and jobs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)

Offer reruns of all jobs or failed jobs on the run page and individual reruns on job rows. List the original commit, target jobs, and affected downstream jobs in the confirmation. Explain any risk of publishing or deploying again before confirmation. On narrow screens, place scope above the confirm button and keep Cancel available. Explain insufficient permissions, expiration, exhausted limits, or a disabled workflow.

Block duplicate submissions and wait for the server to return a new attempt before updating status. Request times out ⇒ check for a new attempt first. Retain previous results in the history selector and distinguish freshly executed jobs from reused output.

For build → test → release, verify that the preview for rerunning test includes release. Cancel by keyboard and check that focus returns to the original job and no attempt was created.
