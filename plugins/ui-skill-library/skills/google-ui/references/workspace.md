# Workspace · Documents and productivity

## shell · Define work surfaces first
[G] Keep frequent actions near their objects. Organize dense content with toolbars, filters and pale surfaces. List verbs for the current task before placing buttons.
[D] Desktop ≔ top bar (product/current scope, search, global actions) + sidebar (destinations, Create) + continuous work surface + optional inspector. Reserve space only for working features.
- Use canvas for navigation, sheet for readable content and low for tools. Give the work surface one large rounded perimeter. Align interior lists by row. Remove redundant double borders and heavy shadows.
- Selected destination ⇒ accent pill + icon fill/type weight + aria-current. When collapsed retain names, focus cues and an expand button. Distinguish toolbar selection from current location.
- Frequent creation deserves an icon and verb. Avoid a competing floating button for the same action in view. Temporarily promote bulk actions after selection.
- Compression order ≔ wrap secondary metadata → move secondary actions to a named menu → move inspector to overlay or subpage → collapse navigation. Preserve the main task, status and undo path.
- Theme-only scope ⇒ map surfaces and states. Keep navigation in place and omit new “Smart recommendations” sections.

## list · Drive / Gmail lists
- Minimal row ≔ selection control | object icon | title and subline | key state | most useful metadata | More. Adjust density by input mode and preserve hit areas.
- Reserve tables for comparable fields. Prefer real links, checkboxes and separate action buttons in ordinary lists. Avoid nesting a button inside a row button. Provide keyboard and touch equivalents for hover actions.
- Preserve meaningful suffixes on overflow. Reveal full names on focus and touch. Mark the sorted field with aria-sort and keep object IDs after sorting. Localize dates and expose exact times in accessible text.
- Represent selection S with stable IDs. |S|=0 → standard toolbar. |S|>0 → count, applicable actions and Cancel. Specify “This page/All matches” for Select all. Filters hide selected items ⇒ show the scope or clear selection and notify.
- Before bulk deletion show count and impact. Partial failure ⇒ keep only failed items selected. Show causes and retryable subset. Offer Undo only when reversible.
- Mark unread mail through weight and semantic labels. Put time at the trailing edge and soften previews. Distinguish unread, selected and open beyond one blue highlight.
- Path ≔ folder → filter → multiselect → sort → open detail → return. Check counts, focus, scroll, filters and actual file identity.

## editor · Docs / Sheets editors
- First row holds filename, known sync state and sharing. Second row is a pale toolbar grouped by undo/format/insert. Let content determine text capacity and page width in the workspace.
- Share an outer outline and short dividers within tool groups. Tint buttons only on hover/focus/active. Implement full toolbar arrow navigation or retain natural Tab order.
- Save state ≔ dirty → saving(revision) → saved(revision) | offline | conflict | failed. ack(r) with r older than the latest edit ⇒ stay unsaved. Protect local changes before blur or close.
- Offer comparison, Save As or merge for collaboration conflicts. Permission changes ⇒ preserve allowed reading and explain disabled actions. Enable sharing and export only where authorized and implemented.
- Anchor comments to stable text ranges or objects. Keep selections visible when expanding details and restore focus on close. Prioritize composition and text shortcuts in editors.
- Retain local scrolling for true two-dimensional grids. Keep frozen headers clear of focus. Preserve selection and edit buffers across views. On narrow screens collapse only noncritical columns and provide row details.

## settings · Settings and administration
- Group related settings within one boundary. Name the affected scope in the heading. Each row holds a label + current value/consequence + one primary control. Use arrows for navigation, switches for instant changes and checkboxes for deferred selection.
- Instant setting ⇒ block reentry while pending, update on success, revert or show unsynced on failure. Page submission ⇒ sticky Save and Cancel with leave protection. Keep these lifecycles distinct.
- Separate danger zones from routine preferences. Confirm with specific verbs. Show read-only admin fields as plain data. Place unavailable reasons beside a real path to request access.
