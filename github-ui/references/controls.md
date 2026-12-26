# Actions, inputs, and overlays

## buttons

> Navigation ⇒ link, action ⇒ button. Primary actions per group ≤1. Focus the action and menu halves of a split button separately.

Open a file or visit history ⇒ link. Use underlined blue text in body copy. Save, copy, or expand ⇒ button. Give standard actions a light fill and thin border. Reserve solid green for the current task's primary action. Align adjacent button heights. Give closely related buttons a shared outline with thin internal separators.

[G] Primer recommends placing the primary action last in a [button group](https://primer.style/product/components/button/guidelines/) and avoiding multiple primary buttons side by side. A [split button](https://primer.style/product/components/button-group/) executes on the left and reveals more options on the right.

For example, label the left button “Squash and merge” and name the right arrow “Choose merge method.” Update the left label after a change and still require confirmation to execute. Give icon buttons accessible names such as “Copy commit ID.” Collapse less-used actions on narrow screens and keep the main action's text.

Tab to each half and check that the outer border leaves the focus ring intact. Open with Enter and dismiss with Esc. Verify that no merge occurred. Show pending progress in place and restore the button and focus on failure.

## fields

> Visible label → field → associated instructions and errors. Accept validation only for the current value. Preserve input and focus the first error.

Use a single line for a repository name, multiple lines for a description, and a select for fixed choices. Stack labels, inputs, and format hints with shared left alignment. Limit field width for short values. Use thin input borders and a high-contrast outer focus ring. Switch to one column on narrow screens. Move prefixes such as owner names above the field if needed, preserving their full meaning.

[G] [Form guidelines](https://primer.style/product/ui-patterns/forms/) require persistent labels even with placeholders. After a failed submission, focus may move to the first invalid field. For three or more errors, consider a linked error summary.

Validation failure ⇒ place a red icon + cause + remedy beside the field, such as “This name is taken. Choose another name.” Associate the error so screen readers can announce it from the field. Accept remote validation results only for the current value. On connection failure, show “Unable to verify right now.”

Enter two repository names in succession and return the older response last. Check which value the error belongs to, the existing description, and keyboard focus. Double the zoom and check that the remedy remains fully visible.

## choices

> Independent choices ⇒ checkboxes, exclusive choices ⇒ radio buttons, instant view changes ⇒ segmented control, instantly saved booleans ⇒ switches.

Use checkboxes for independent items. Mark a partially selected parent with a dash and announce its mixed state. Use radio buttons for mutually exclusive options with a group heading explaining the choice. Make the full label clickable and align supporting text with it. Stack long options on narrow screens.

[G] Use a [toggle switch](https://primer.style/product/components/toggle-switch/guidelines/) for a Boolean setting saved immediately and a checkbox if it requires explicit saving. A [segmented control](https://primer.style/product/components/segmented-control/guidelines/) applies one choice immediately. For text segments, 2 to 5 options are recommended.

For “Unified / Split,” use a subtle segmented background and a separate outline for the selected segment. Too little room ⇒ switch to a selection button displaying the current value. Place a switch next to a stable label. Mark it pending during save. On failure, restore the last confirmed value and explain why.

Check Space to toggle a checkbox, arrows to change radio selection, and Tab then Enter to focus and apply a segment. Simulate a failed switch save. In high contrast, check that the switch position agrees with the announced state.

## menus

> Command menu ≠ listbox. Search needed ⇒ select panel. Active item ≠ selected item. Esc closes and restores focus.

Use compact menus for short commands such as Copy link, Edit, and Delete. Align labels left and shortcuts right. Put destructive actions after a separator. Choosing from one column of values ⇒ listbox. Avoid separate buttons inside options. Use a focus outline for the item being explored and a checkmark for the selected value.

[G] Keep inputs out of [action menus](https://primer.style/product/components/action-menu/guidelines/). For filtering, use a [select panel](https://primer.style/product/components/select-panel/guidelines/). Close immediately on single selection, allow successive checks for multiple selection, and avoid reordering during selection.

When filtering labels, pin the search field and scroll only the results. Offer to clear a search with no matches and retry a failed read in place. Keep the selected count visible. On narrow screens, use the available width, wrap long labels, and preserve the checkmark column.

Move through a command menu with Up/Down and return to the trigger with Esc. Then filter labels by two different prefixes. Select one under each, clear search, and verify both selections remain with a count of two.

## dialog

> Blocking decision ⇒ modal + focus containment + Cancel. Ongoing comparison ⇒ nonmodal. High-risk action ⇒ ¬ focus execution by default.

Use a modal dialog for decisions that must interrupt the task, such as deleting a branch. Name the branch in the title, explain the impact in the body, provide a top-right close button, and pair Cancel with an explicit action label below. Avoid initial focus on destructive actions. On save failure, keep the error and input in the dialog.

[G] Primer [dialogs](https://primer.style/product/components/dialog/guidelines/) include a visible close button. Sliding dialogs also block background interactions. Dialogs with inputs should fill the screen at narrow widths.

Modal opens ⇒ dim and disable the background, move focus inside, and cycle Tab within the dialog. To inspect symbols while comparing code, use a nonmodal side panel with the page still interactive, no global backdrop, and a way back to the main content. On narrow screens, reserve space for the on-screen keyboard and scroll long content independently.

Open a dropdown inside a modal. The first Esc should close only the dropdown. The second closes the dialog and restores focus to the trigger. In the nonmodal case, verify that body text is directly selectable.

## hints

> Brief context ⇒ tooltip, interactive content ⇒ dismissible popover, critical consequences ⇒ persistent text. Support keyboard and touch.

[G] [Tooltips](https://primer.style/product/components/tooltip/guidelines/) add context to interactive elements on hover or keyboard focus. [Popovers](https://primer.style/product/components/popover/guidelines/) can contain text, links, or buttons. Provide a way to dismiss them and keep error messages elsewhere.

Brief icon hints such as “Copy path” ⇒ use a small high-contrast surface near the target and clear of the pointer. Keep tooltips free of actions and leave focus on the trigger. When a text label exists, add purpose without repeating the label to screen readers. Keep costs, permissions, and validation failures visible in context.

Examples and help links for new filter syntax ⇒ open a bordered popover from a clearly labeled button. Point the tip at its trigger. Flip placement near narrow screen edges and provide a tappable trigger. Keep Close available if content fails to load.

Focus the icon by keyboard and press Esc. Verify the tooltip disappears without moving focus. Open the popover by touch and check that links and the close button are in view.

## paging

> Fixed pages support direct links and Back. Unknown total ⇒ Load more. Append failure ≡ loaded items. Deduplicate retries.

[G] [Pagination guidelines](https://primer.style/product/components/pagination/guidelines/) recommend a unique URL for each page, pagination after the content, and omitting it for a single page. [Keep desktop page-number links on narrow screens](https://primer.style/product/components/pagination/accessibility/).

Need to revisit a fixed page ⇒ center Previous, page numbers, and Next below the list. Give the current page a solid rounded fill and identify it as “Current page.” Use ellipses only to indicate skipped pages. On narrow screens, wrap links and retain Previous and Next text. Return to the first page on filter changes and synchronize filters and sort order with the URL.

Continuous reading with an unknown total ⇒ use “Load more.” Show progress in place. Keep loaded rows and offer retry on failure. Mark the end after the final batch. After a successful append, focus the first new item and announce the added count.

Navigate to page two by keyboard, open an entry, and go back. Check page number, focus, and scroll position. Simulate an append timeout and retry. Check for duplicate rows and verify the footer remains reachable.
