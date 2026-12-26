# Explorer · Files, lists and search

## files · Paths and selection
- Put Back/Forward/Up, the address or breadcrumbs and search within the current scope at the top. Place the command bar below. The navigation tree and main list can sit side by side. Choose preview or details by task. Avoid letting two read-only panes crowd out filenames.
- Restore path, filters, layout, sort order, scroll anchor and selected IDs on return. Up follows the file hierarchy. Back follows browsing history. If an object has moved, report its actual state.
- selection ≔ stable ID set, focus ≔ keyboard item, anchor ≔ last range origin. They may differ. Restore by stable ID after refresh, sorting, virtualization or resizing. Never rely on old array indices.
- Preserve host behavior for Shift ranges, Ctrl additions, arrow keys and Select All. Filtering hides selected items ⇒ state the hidden count and scope, or explicitly narrow the selection and report the change. For a multi-selection context menu, use a defined snapshot of the set for batch actions.
- Before moving or deleting, identify the source, destination, naming conflicts and recovery options. On partial batch failure, list failed objects and reasons. Retry only the failed subset. Match drop target text to the allowed effect.

## list · Rows, grids and previews
- Put names and file types in the main column and modification time, size and status in trailing columns. Keep column boundaries stable across rows. Hover tools must leave numbers in place. Pair status icons with text and distinguish cloud availability, local availability, syncing, conflict and unknown.
- Retain extensions in filenames and meaningful segments in long paths. Let users copy actual names. In RTL environments, use directional isolation so code, paths and IDs retain their own direction. Validate renames against actual filesystem or server rules. Preserve input after errors.
- Distinguish expanded and selected states in trees. Offer retries after lazy-loading failures. Virtualize large lists where appropriate and restore focus when the focused row scrolls out of view. Keep selection separate from preview loading. A late preview must never replace a newer object's preview.
- Use a non-modal inspector on wide screens. In narrow windows, show a details page and return to the original row. After deleting the previewed object, focus the next item, previous item or empty-list heading. Expose the selection count and action results to screen readers.
- Test path ≔ select multiple items → sort → filter → right-click → open details → narrow the window → return → delete one item. Check scope and focus at each step. Simulated reads and writes cannot verify file safety.

## search · Address and suggestions
- Show the actual scope in the search box. With an empty query, show navigation or real recent history. Distinguish no results, results hidden by filters, indexing, insufficient permissions and offline status. Preserve the current query and offer clear and restore actions.
- Choose a primary expectation, either explicit submission or instant filtering. Wait for IME composition to finish before requesting remote suggestions. Update small local lists immediately. Bind server requests to query+scope+generation. Invalidate old responses on clear, switch and disposal.
- For filtering alone, use a regular search input. Connect a real editable suggestion combobox to a listbox and sync the expanded state. Keep focus in the input with active descendant pointing to a visible option. Arrow keys browse, Enter accepts a candidate or submits, Esc collapses first and Tab exits normally.
- If suggestions have independent delete or pin actions, use an interactive history list. Render result snippets as text. Preserve the query and reading anchor before navigation. Keep sensitive paths, content and credentials out of unnecessary history, telemetry and URLs.
