# Filtering, search and results

## filter

> Draft ≠ applied filters. Rows, counts and checks share one query. Preserve grouping and source text. Syntax error ⇒ ¬ bulk edits on stale results.

- [G] Repository issue pages and the issues dashboard support AND, OR and parentheses. Spaces default to AND. Input can suggest qualifiers and values and flag errors. [Filter issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests)
- Place presets above the list on the left. Let the query field fill the remaining width. Put state, assignee, label and sort in the header. Applied query ≔ conditions shared by rows, counts and menu checkmarks. Draft edits affect only the field. Enter or Apply resets to page one and preserves sort separately.
- Change one condition from a menu ⇒ preserve all other text, quotes and grouping. Complex expression cannot be rewritten losslessly ⇒ select the source for editing. Pinpoint syntax errors inline. Keep previous results labeled with their query and disable bulk actions on them.
- On narrow screens, combine secondary controls into “Filters · 3”. Show pending conditions in the panel. Esc discards this edit. Clear filters ≡ current repository scope. Add an assignee outside “(A OR B)” and verify it constrains both alternatives.

## search

> Scope + terms + type → results. Require explicit scope expansion. Account switch ⇒ invalidate old suggestions and cache.

- [G] GitHub's header search can target the current repository, organization or all of GitHub. Submitting opens full results. [Search scope](https://docs.github.com/en/search-github/getting-started-with-searching-on-github/about-searching-on-github)
- Put global search in the app header and local search near its list header. Expand the field on open. Lead with scope and separate Clear from Close at the end. Show full ownership paths for names shared across scopes. Label destinations “Search this repository” and “Search all of GitHub”. Require explicit expansion.
- Enable shortcuts only outside editors, modals and IME composition. Focus the field on open and support native selection and paste. Restore focus to the trigger on close. On narrow screens, use available width and keep scope, input and Back visible above the virtual keyboard.
- Capture scope, terms and type on submit for Back navigation. Account switch ⇒ discard old suggestions and caches, then query under new permissions. Search the same term in two repositories. A late response must never rewrite the new title, count or results.

## suggest

> Composition ⇒ IME first. Show only the current session's latest response. Arrows select, Enter confirms, Esc dismisses suggestions first.

- [G] GitHub groups recent searches and accessible objects by category. Selecting an object opens its page directly. [Suggestions and completion](https://docs.github.com/en/search-github/getting-started-with-searching-on-github/about-searching-on-github)
- Align the popup below the input and group by action. Each row has a type icon, highlighted match and trailing “Jump”, “Complete” or “Search”. Completion replaces only the token at the caret and preserves following text. On narrow screens, wrap long paths and scroll the active item into view.
- Keep combobox focus in the input. Arrows change the active option and announce its name and position. Active option + Enter ⇒ run it. Otherwise submit the original query. Esc dismisses suggestions first. During composition, give arrows, Enter and Esc to the IME. Request once with the final text.
- Input or scope change or panel close ⇒ invalidate requests and clear the active option immediately. Accept only the latest sequence number for the current session. Loading, no suggestions and errors are nonselectable messages. Test out-of-order A → B → A and late arrivals after close. Stale options must never reappear or be selected.

## results

> Type determines layout and filters. Code search ⇒ ¬ sorting. Disclose removed filters. Back restores position.

- [G] [Results filters](https://docs.github.com/en/search-github/getting-started-with-searching-on-github/about-searching-on-github) such as language depend on type. [GitHub code search does not support sorting](https://docs.github.com/en/search-github/getting-started-with-searching-on-github/sorting-search-results).
- List types + counts on the left. Mark selection with a side stripe and bold text. Below, show only applicable filters. Top right ≔ scope, hit count and available sort options. Switch to code ⇒ remove previous sort and control. Narrow screens ⇒ move the type picker and Filters button to the top. Return focus to the button on panel close.
- Repository row ≔ prominent owner and name, then description, then language, stars and update time. Emphasize state, title and source number for issues. Group code hits by file. Put a path link above monospaced, numbered snippets. Highlight matches with fill and weight. Limit horizontal scrolling to the snippet.
- Type or filter change ⇒ return to page one and identify incompatible filters removed. Deduplicate across pages. Back restores page, position and focus. Unknown total ⇒ show loaded count. Distinguish no matches (offer filter removal), restricted access (explain visibility) and network failure (retry in place).
