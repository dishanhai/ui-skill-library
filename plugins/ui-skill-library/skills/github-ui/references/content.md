# Interface copy, content, and time

## voice

> Action ≔ verb + object. Failure ⇒ specific cause + retained content + recovery action. Use consistent terms.

- [G] Primer recommends sentence case and no punctuation for English buttons and labels. Reuse action terms in feedback. Write specific errors without blaming users. [Content guidelines](https://primer.style/product/getting-started/foundations/content/)
- Action ≔ verb + object. Use the local equivalents of “Save view” and “Delete branch.” Name the consequence on the primary confirmation button and label the secondary button “Cancel.” Use one consistent set of terms per language. Preserve the original spelling of branches, commands, and product names. Let buttons wrap on narrow screens and keep the object that distinguishes each action.
- Use consistent wording across “Save view → Saving view → View saved.” Timeout without acknowledgment ⇒ “Save status unconfirmed” + “Check status.” Partial failure ⇒ “2 of 12 items failed to update” + “Retry these 2 items.”
- Explain the problem and remedy below the field. Localize “A branch with this name already exists. Choose another name.” Preserve input, focus the first error after submission, and announce the field name and message. Switch languages and verify objects, counts, and negation.

## cjk

> Wrap mixed scripts at grapheme boundaries. Preserve distinguishing path segments and direction. IME composition ⇒ suspend shortcuts, submission, and rewriting.

- [G] Primer recommends wrapping first. If truncating, make the full text accessible by mouse, keyboard, and screen reader. Avoid hover-only hints. [Accessible truncation](https://primer.style/accessibility/patterns/truncation/)
- Chinese, Latin letters, and numbers on one line ⇒ check baselines, line height, and punctuation restrictions at line beginnings and ends. Use monospace for code and versions, with fallback fonts that cover missing glyphs. Break lines at grapheme boundaries to keep combining marks and emoji sequences intact. Keep visual spacing out of copied identifiers.
- Prefer path breaks at separators. Narrow breadcrumbs ⇒ keep the root and final segment and put intermediate directories in an expandable menu. Show full paths in deletion confirmations. Isolate bidirectional text for each repository name, username, and filename. Preserve separator and extension order. Offer a way to reveal suspicious directional control characters.
- During IME composition, preserve the selection and candidate window. Suspend shortcuts, submission, and automatic rewriting. Update once with the committed text. Test Chinese, Arabic, version numbers, and long paths together at 320px. Verify that copied text matches the source character for character.

## markdown

> Rendering context → heading hierarchy + quotes + code + tables. Use the same rules for preview and publishing. Copied content ≡ source.

- [G] GitHub Markdown files with two or more headings support outline navigation. Within a normal paragraph, a single newline creates a line break in issue comments and joins the same line by default in Markdown files. [Basic syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)
- Render GFM for the host context. Set body text in a reading column. Decrease heading size by level, leave more space above than below, and underline the first two levels with thin rules. Use a left rule and muted text for quotes. Keep inline code compact on a subtle fill. Use monospace for fenced blocks, preserve indentation, copy only source text, and display unknown languages as plain text.
- Align task checkboxes with the first line. Read-only ⇒ expose completion status. Writable ⇒ toggle with Space, revert and explain on save failure. Preserve semantic headers, column alignment, and alternating row fills in tables. On narrow screens, give tables and code blocks separate keyboard-accessible horizontal scrolling and keep page width stable.
- Map long-document outlines to unique heading anchors. Keep targets clear of fixed headers. Share parsing and sanitization between preview and publishing. Test separate jumps to duplicate headings, long code staying within the reading column, and scrolling to both the first and last table columns.

## editor

> Tools act on the selection. Preview ≡ draft and caret. Track attachments by ID. Late acknowledgments after removal ⇒ ¬ reinsert.

- [G] The GitHub comment toolbar supports common formatting, mentions, task lists, and links to issues or pull requests. [Comment toolbar](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/about-writing-and-formatting-on-github)
- Place Write and Preview at the top left. Group formatting, quotes, code, and lists on the right. Name icon buttons by action. Move less-used actions into More on narrow screens. Apply formatting ⇒ wrap the selection or leave the caret between markers. Restore with one undo. Quoted replies preserve the draft and leave a blank line after the quote.
- Type @ or # ⇒ suggest objects within permissions, showing their repository or account. Use arrows to navigate, Enter to insert, and Esc to dismiss. Defer to the IME during composition. Toggle preview ≡ source, selection, and scroll position. Render only responses matching the current draft revision.
- Place a file picker at the bottom and accept paste and drop. Show progress, cancel, and retry per file. Replace placeholders by attachment ID. Block submission during upload. Late acknowledgment after removal ⇒ leave the link out. Continue typing during upload and verify that both text and attachment positions survive.

## time

> Activity uses relative time, audits use absolute time with zone, and runs use duration. Date-only values stay on the same day. Unknown ≠ zero.

- [G] Primer distinguishes relative time, exact dates, and task duration by context. Date component order can vary by locale. [RelativeTime](https://primer.style/product/components/relative-time/guidelines/)
- Use “just now” and “3 minutes ago” in activity feeds. Reveal the full date, time, and zone on hover or focus of time links and in details on touch devices. Deadlines, scheduled events, and audits ⇒ prioritize absolute times and include the year across year boundaries. Wrap to another line on narrow screens and avoid ambiguous numeric short dates.
- Display instants in the chosen zone and sort by underlying timestamps. Date-only value ≡ original calendar day. Duration ≔ end time minus start time. For running tasks, use the current time. Separate queue and execution times. Keep units consistent within a column, as in “2 min 08 sec” or “under 1 second.” Label missing data “Unknown” to avoid implying zero duration.
- Refresh relative time at unit boundaries and recalculate on return from the background. Announce only key state changes to screen readers. Stop timers on completion. Test midnight and daylight saving transitions for correct label updates, elapsed time, and ordering.
