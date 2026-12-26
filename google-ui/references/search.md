# Search · From question to trusted results

## entry · First input
[G] Focus the task on one prominent search entry. Share query + scope + filters + sort across home, results and detail. Preserve meaning and caret when moving the entry.
[D] Empty home ⇒ place input just above center with a few recent items. Width ≈ min(720px, available width−2×margin), height 52–60. Grow for long queries. Utility filters ⇒ place directly above the list and skip the welcome screen.
- leading ≔ magnifier or Back, trailing ≔ Clear only with content. Show voice and image buttons only for working features. Avoid multiple filled buttons beside the field.
- Explain scope in the placeholder and provide a persistent label/accessible name separately. Show global/current folder scope when switching and preserve query text verbatim.
- Focus ⇒ keep an outline. Float suggestions above content as needed. Match popup and input widths with small radii at the seam. Narrow screen with tall keyboard ⇒ allow full-screen search and restore the prior location on close.
- No initial query ⇒ distinguish “No history”, “History off” and “Access denied”. Never invent trends or user activity.

## suggest · Suggestions and keyboard
Set q ≔ raw input, v ≔ query version, active ≔ current suggestion ID or ∅. Normalize whitespace only in a search copy. Preserve original text and quotes.
1. Filter small local sets immediately. Debounce remote suggestions by 120–250ms, bypassing delay on explicit submit. Keep editing during IME composition. Refresh once after compositionend and deduplicate the following input.
2. Increment v on every change including clear and scope changes. Optionally cancel old requests. Accept replies only if v and scope both match, even if cancellation fails.
3. Choose a plain search input or a true editable combobox. The latter ⇒ aria-expanded, aria-controls, aria-autocomplete=list, listbox and stable option IDs. Keep input focus, point aria-activedescendant to a visible option and remove it on close.
4. ↓/↑ move one item and scroll it into view. Enter accepts the active item or submits raw text. Esc first closes suggestions and keeps q. Tab exits naturally. Allow native editing, copying and selection. IME Enter must never submit.
5. Complete pointer selection before dismissal so blur cannot swallow clicks. Separate Delete buttons ⇒ use an ordinary history list. Keep interactive children out of option.
6. Distinguish async empty results from service failure. Allow direct search submission. Follow product privacy rules for recording and deleting history.

## results · Results page
- Compact the search field at the top. filters ≔ labeled toggles with a check and pressed state when selected. With many conditions retain a count and “Clear filters”, preserving q.
- Each result ≔ verifiable source/path → linked title → short matching excerpt → needed date or action. Align left edges. Separate continuous content with space. Reserve cards for rich media with independent actions.
- Highlight actual matches and escape snippets as text. Visually truncate long URLs only while retaining copy and full names. Label paid, external and generated content explicitly.
- New query ⇒ sync history where permitted. Keep private input out of shareable URLs. Back ⇒ restore page, filters, focus and scroll anchor.
- Empty with filters → “No results match these filters” + clear filters. Empty without filters → editable query. Timeout → retain q + retry. Unknown result count ⇒ omit total.
- Test ≔ compose Chinese → select suggestion → change scope → receive late reply → open result → return. Match title, position, input and suggestions to the latest submission.
