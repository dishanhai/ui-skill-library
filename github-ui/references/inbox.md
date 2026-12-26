# Notifications and subscriptions

## triage

> Separate Unread, Saved, Done and Unsubscribe. Done ≠ closing an issue. Move focus to a neighbor when a row leaves.

- [G] Mark as read updates read status. Save keeps a notification for later. Done moves it from Inbox to Done, where you can retrieve it. Unsubscribe removes it. Alerts may resume if someone mentions you or your team or requests your review. [Manage notifications](https://docs.github.com/en/subscriptions-and-notifications/how-tos/viewing-and-triaging-notifications/managing-notifications-from-your-inbox)
- Left rail ≔ Inbox, Saved, Done, filters and repositories. Above the list, switch between All and Unread and offer grouping by repository. Row ≔ checkbox + unread marker + object icon + source and title + reason + time + actions. Bold unread titles. Show actions on focus within the row as well as hover.
- On selection, show a count and distinct bulk actions for Save, Mark as read and Done. Done ⇒ ¬ close the issue. On narrow screens, use a drawer for the sidebar, move the reason to line two and keep More tappable. Space toggles selection, Enter opens the title and Esc returns to the trigger.
- Remove a row once Done is confirmed. Focus the next row or the group header after the last. Retry failures in place. Show a count before inserting new arrivals to avoid shifting the list. Mark a thread as read in Unread, then check that it still appears in All.

## subscriptions

> Separate thread × repository × delivery channel. Unsubscribe ≠ Ignore. Explain effects before saving and sync on acknowledgment.

- [G] After you unwatch a repository, participation or mentions can still trigger alerts. Ignore silences all repository notifications, including mentions. [Manage subscriptions](https://docs.github.com/en/subscriptions-and-notifications/how-tos/managing-subscriptions-for-activity-on-github/managing-your-subscriptions)
- Give each thread a subscription toggle and a reason such as “You were assigned.” Beside the repository name, show the current watch level and scope in a Watch menu. Explain each radio option below its label. Custom ⇒ expand event choices. Keep channel preferences separate.
- Before bulk unsubscribe, list object types, repository scope, count and alerts that will stop. Offer Cancel. Ignore repository ⇒ state that even mentions will be muted. Keep the full repository path on narrow screens. Arrow keys switch levels. Esc discards pending changes and returns focus to the trigger.
- Block duplicate saves until acknowledgment, then sync the control label and checkmark. Permission change or failure ⇒ fetch the current value and retain retryable items. After unsubscribing from one thread, verify other threads in that repository, watch level and email preferences are unchanged.
