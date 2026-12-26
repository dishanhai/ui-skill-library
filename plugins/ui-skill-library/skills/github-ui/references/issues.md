# Issue lists and conversations

## list

> Query → shared header → checkbox + state + title and metadata + trailing columns. Stack trailing data on narrow screens. Keep row actions independent.

- [G] Repository issue lists offer filtering, search and sorting above the list. [Filter and sort](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests)
- ≡ Existing sidebar and repository navigation. Lead with a flexible query field + primary “New issue” button. Use one thin border and a tinted header with Open and Closed counts on the left and Label, Assignee and Sort menus on the right. State change ⇒ sync query and active marker. Paginate long lists with a range and Previous/Next at the foot.
- Start each row with a checkbox and named state icon. Use a green ring with a dot for open and a purple circled check for completed. Follow a high-contrast semibold title with compact labels. Mute the number, author and time below. Align avatars and comment counts at the end. For updates ⇒ show current version → target version below and the outcome at the end.
- Use hairline dividers, subtle hover fills and focus outlines on individual controls. Title opens details, label filters and Space toggles the checkbox independently. At 320px ⇒ give search a full row, tuck secondary filters into a menu, wrap titles and version strings, stack trailing data and keep state and actions visible.

## selection

> Page tri-state checkbox ≠ all matches. Select all ≔ ID snapshot minus exclusions. Resolve selection before filtering. New matches ⇒ ¬ auto-select.

- [G] Check multiple issues on the left, then assign them together from the upper right. [Bulk assignment](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/assigning-issues-and-pull-requests-to-other-github-users)
- The tri-state header checkbox counts only selectable rows on this page. Space toggles it. Once all are checked, offer “Select all 235 matches” separately. Toolbar ≔ total selected + Clear + bulk actions. Wrap on narrow screens. Paging or reordering ⇒ retain selection by stable ID. Explain disabled rows.
- Selection ∧ (filter change ∨ scope switch) ⇒ offer “Clear 12 selections and switch” and Cancel. Cancel ⇒ keep query, checks and focus. Select all ≔ IDs at selection time minus manual exclusions. A server snapshot token works. If membership cannot be frozen, allow explicit selection only.
- Before running, show scope, count and consequences. Allow cancellation. Have the server recheck permissions, version and eligibility per item, skipping and explaining conflicts. New matches ⇒ ¬ auto-select. Apply confirmed results, keep failures selected and retry only failures. On timeout, check job status first. Select 235, exclude 2, then add 1 match ⇒ process at most the original 233.

## detail

> Title + number + state → discussion and right-hand fields. Collapse fields into a summary on narrow screens. Back restores query, position and focus.

- [G] The issue sidebar shows assignees, labels, type and issue fields together. [Manage issue fields](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-and-managing-issue-fields)
- Span both columns with a wrapping title and muted inline number. Below, show a state badge with icon + text, author, time and comment count. After a divider, lead the main column with the opening post, then discussion. Right rail ≈ 280px. Use small headings and dividers between groups. Name empty states precisely, e.g. “Unassigned.”
- Editable ⇒ add a field-specific Edit button beside the group title to open a searchable picker. Read-only ⇒ keep values and explain permissions. Esc closes and returns focus to the trigger. Mark the field while saving. Sync the list on success. Show current and proposed values side by side on conflict.
- Narrow screens ⇒ put “View properties” below the state, read in one column and return to the same spot on close. Back to list ⇒ restore query, page, row and focus. Row no longer matches ⇒ focus a neighbor and explain why.

## compose

> Target and visibility → template → title, body and attachments → submit. IME composition ⇒ ¬ submit. Check for creation after timeouts. Clear drafts on confirmation.

- [G] Repositories may offer issue templates. Suggestions for similar issues still allow submission. [Create an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue)
- Show the destination repository and audience before template selection. Single-line title → body or required structured fields → attachments → submit. Keep labels and assignees on the right, moving them above Submit on narrow screens. Template switch would lose content ⇒ offer Keep draft or Cancel.
- Put Write and Preview above the body. Switching back and forth ≡ source, selection and scroll position. Discard late previews. Show upload status, Remove and Retry per file. In a Chinese IME, Enter confirms only the active candidate. Otherwise Enter in the body inserts a newline.
- Validation failure ⇒ focus the first error and explain fixes below each field. Prevent duplicate sends during upload or submission. Isolate drafts by account, repository and template. On disconnect, retain content and check whether the issue exists. Wait for the new number before clearing the draft and opening details.

## timeline

> Ordered events + stable anchors. Expand deep-link targets first. Inserting older events ≡ reading position. New replies ⇒ ¬ steal the caret.

- [G] Primer connects events with a vertical line. Separators are decorative. Target highlighting is independent of keyboard focus. [Timeline](https://primer.style/product/components/timeline/)
- Align avatars and small event icons on the left rail. Give comments a thin border and a tinted header with author, role, timestamp link and More menu. Wrap prose and scroll code horizontally within its block. For label, assignee or state changes such as closing, briefly name the actor and previous and new values.
- Use a chronological ordered list with stable ties. Repeated events may collapse. Include count and expansion state on the toggle. Deep link ⇒ load and expand the target, then position and highlight it clear of sticky headers. Expose the exact time when its link receives focus.
- Loading older events ⇒ anchor to a previously visible event to hold the reading position. New replies while editing ⇒ show the count and retain the caret. On narrow screens, trim the rail while preserving authors and event meaning. Expand, reload the same link and verify it lands on the original comment.
