# Anthropic-inspired editorial and interaction decisions

Read only the sections relevant to the task. These recommendations adapt practices from public materials. The sample copy and figures are fictional and cannot serve as product information. Keep the host's visual language, operations and permissions in effect.

## Surface · Identify the reader's task

Summarize the task in one sentence. Who needs to make what decision, and where? Check what must stay visible and usable during that decision. The examples below cover pages and workspaces. A chart in an article, an end-of-article index and an editor each serve a different task.

| Task | Read first | Layout and pacing | When space is tight |
| --- | --- | --- | --- |
| Read a research report | Question or finding, conditions that apply and the most informative example | Align the title and lead. Keep the text column narrow and allow wider figures. Advance the argument through subheadings. Include author, date and source link only when verified. | Move side notes just after the passages they refer to. Keep legends close to figures and retain qualifiers. |
| Retrieve a record | Topic or query, current filters and distinctive titles | Give an editor's pick a single prominent opening if one exists. Follow with rows of aligned dates, categories and titles. Prioritize results once the query is clear. | Let titles wrap first. Move the date and category to the next line. Restore position and focus on return. |
| Explain a product's value | A real problem, an output the reader can inspect and the step they can change | Follow one example through input, transformation and result. Give the demonstration most of the space. Place explanations beside the relevant details. | Give the task and available actions first. Stack the before and after views of the same example. |
| Create or edit work | Current object, selection, draft status and what the next step will change | Give the work room. Place comments nearby, adapt controls to the selection and reveal detailed history on demand. | Keep the affected source text and actions visible. Collapse supporting panels as needed. Keep confirmation and exit accessible above the software keyboard. |
| Execute and track an operation | Target object, steps with acknowledgments and parts that remain usable | Update results in place. Keep failures on the affected row. Escalate to page level only for problems spanning regions. | Place status beside the object. Allow technical details to expand. Keep existing results readable. |

**Example** · An index might list “Revisions to the riverbank survey methods” on one line with a verified date. An article about that survey can show the changed sampling instructions directly below the title. In the editor, focus attention on the selected instructions and proposed revision. All three can share typefaces, alignment and ink colors. Only the index needs repeated date alignment. Only the editor needs to preserve a selection. Avoid copying a chat field, sidebar, oversized masthead or bottom button onto every page.

## Art direction · Guide attention

1. **Choose a focal point.** Pick one item worth lingering over, such as the title, a figure that supports a claim or the selected work. Give other elements supporting roles before deciding whether an illustration helps. If every paragraph feels like a new opening, remove repeated oversized headings, icon backplates and card borders.
2. **Show relationships through spacing.** Follow the [composition guidelines](composition.md) to align titles, text, captions and rules. Leave a long pause between sections and a short one between a figure and its caption. Let long titles use empty columns first and move the illustration down. Keep rows easy to compare in tables and frequently used controls. Give data tables a width appropriate to their contents, independent of the line length limit for prose.
3. **Assign roles to type.** Follow §4 for editorial interfaces, with serif headings, clear sans-serif controls and monospaced code. For Chinese, try Song or Ming headings with Hei body text. Check Chinese corner quotes and book title marks, digits, percent signs and the Latin baseline. The Latin heading specimens use tight tracking. Start Chinese, Japanese and Korean headings at normal spacing. Mark changes of language and check punctuation and spacing in mixed titles. Recheck line breaks after magnification or fallback to a system font. Align columns of numbers by place value and keep units beside values.
4. **Give each color a job.** Set a group of content on one warm surface. Establish hierarchy with weight, space or fine rules. Change backgrounds only when grouping requires it. Terracotta can draw attention to a key annotation. Add a position marker or text to show selection. Keep links underlined. Use readable words for success, warning and error states. In dark mode, reduce dense hatching and leave negative space. Avoid inverting an entire light illustration.
5. **Choose images for what they explain.** Use charts to compare quantities, real examples or clearly labeled schematic details to explain an action, and approved photos to show people and places. Consider line art for abstract ideas. To illustrate comparing two versions, offset two sheets of paper along a shared baseline and use one orange proofreader's mark to point to the change. Both sheets should remain recognizable at display size. Omit the illustration if highlighted differences already make the point.
6. **Use motion to explain a change.** Open a preview near the selected sentence. On acceptance, highlight the change once and return to reading. Keep the interface still during typing, reading and decisions. Show activity only while a task is genuinely pending. With reduced motion, show the current state immediately. Progress and results must remain independent of the animation timeline. See [hand-drawn motion](organic-motion.md) for stroke timing, pauses and loops.

### Distinguish brand guidance from interface adaptations

[Anthropic's public brand guidelines skill](https://github.com/anthropics/skills/blob/main/skills/brand-guidelines/SKILL.md) lists dark and light base colors `#141413` and `#FAF9F5`, grays `#B0AEA5` and `#E8E6DC`, and orange, blue and green `#D97757`, `#6A9BCC` and `#788C5D`. It lists Poppins for headings, Lora for body text and Arial and Georgia as fallbacks for brand materials. Try this typography only when the brief explicitly requests it. Match missing glyphs with local fonts. These guidelines do not establish the fonts, sizes, corner radii or component dimensions actually used by the website or client. Avoid copying logos and proprietary art.

This skill's warm interface is an independent adaptation. The existing `.he` and dark theme remain available. For this palette, use [editorial.css](../assets/editorial.css) and set both palette and appearance on the same root element. In native hosts, map colors by role to avoid scattering color values across components. Match the language tag to the copy, using `lang="zh-Hans"` for Simplified Chinese.

```html
<section class="he" data-he-palette="warm" lang="en">
  <label class="he-label">Find articles <input class="he-field" type="search"></label>
  <p class="he-status" data-tone="warning">Some entries have no date.</p>
  <a class="he-link" href="#methods">View statistical methods</a>
  <h2 id="methods" class="he-title">Statistical methods</h2>
</section>
```

- For dark mode, add `data-theme="dark"` to the same root. Use `--he-ink` for body text, `--he-secondary` for supporting text and input boundaries, and `--he-clay` for small links and focus. Choose `success`, `warning` or `error` according to the actual state. Use neutral text for ordinary notices and unconfirmed outcomes.
- On `#F7F5F2`, `#D97757` has a contrast ratio of about 2.87:1. Use it for decoration and draw essential contours in ink. Use pale hairlines only as redundant grouping cues. Keep hints, legends and focus indicators free of decorative colors, pale gray and reduced opacity inherited from a whole container.
- Check body text, selection, hover, press and focus separately against the actual background. Add direct labels, line styles or shapes to distinguish chart series. Verify [WCAG 2.2 text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum) and [non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) using unrounded ratios for the decision.

## Evidence · Figures and text on research pages

Choose the representation that best answers the question. Use tables for precise lookups, bars with a common baseline or equal-area dots for quantity comparisons, and consider line charts only for continuous trends over time. Identify the subject, conditions, units, denominator and a verifiable source. Distinguish missing values, zero and unmeasured quantities. Place hand-drawn textures outside the plot. Keep data positions, lengths and scales exact.

**Sample layout** · Use the title “Can readers find the source passage faster?” Follow with “Six readers tried two tables of contents. Four found the passage faster with page numbers.” Title the figure “Search speed with two tables of contents” and add “Compared with the version without page numbers. Each dot represents one reader.”

```text
Faster      ● ● ● ●   4 readers
Unchanged   ●         1 reader
Slower      ●         1 reader
```

Caption the figure “The other two readers saw no improvement. The test recorded only relative speed, so we can’t estimate the time saved.” Keep the legend and counts as real text. If an equivalent table is available, hide the dot plot from screen readers where appropriate. For an image alone, provide a text alternative with data for each group. On narrow screens, keep each category and count together on one row. Substitute a table of the same data if necessary. Remove decoration and color and check that readers can still identify the comparison, the observation and the limits of what it shows.

## Interaction · Keep the author in control

- **Input.** Leave the arrow keys, Enter and Escape to the input method editor during composition and candidate selection. The Enter press that commits a candidate must never submit the form as well. Preserve native line breaks in multiline fields, a visible submit button and clear focus. Check that the selection, errors and buttons remain visible with the software keyboard open.
- **Waiting.** Bind each preview to the object, selection anchor, source revision or snapshot, and request ID. After a selection change, late fragments, completion events and errors from an old request must never take over the current preview or screen reader announcements. Reconcile writes from older operations separately for each object. Preserve the reading anchor and focus when the user scrolls up. Provide a way back to the latest content. Use a separate status region for brief announcements at the start, when a decision is needed and at completion. Avoid word-by-word announcements.
- **Acceptance.** Show the scope of the replacement. At write time, the component authorized to modify the data must verify the target and revision to prevent changes slipping in after the check. On conflict, preserve the current text and any safe suggestion. Identify the changed passage. Offer another preview only if supported. Without a safe write path, keep suggestions read-only. Without revision history, omit restore actions and never invent version numbers.
- **Delivery.** Distinguish draft changes, local saves, remote saves, exports and shares. Show the audience, recipients and irreversible consequences before confirmation. Report partial success separately for each operation. After stopping the display of output, still check the remote result. Never resend automatically after a timeout if repeating the action could duplicate delivery.

## Review · Test changes in conditions

| Change one condition | Expected result |
| --- | --- |
| Long title, missing artwork, 320px width or 200% text | Reading order remains intact. Body text needs no horizontal panning. A wide table can scroll locally when necessary. Captions stay beside their figures. |
| Enter search from a featured list, then clear filters before an old response arrives | Only the current query appears. Zero matches, an empty first visit and a loading failure remain distinct. |
| Remove color, enable high contrast or reduce motion | Focus, selection, status and legends stay clear. Disabling animation preserves actions and acknowledgments. |
| An old response arrives during candidate selection, scrolling or collaborative editing | Input stays unsubmitted, reading position stays stable and old suggestions cannot overwrite new content. |
| Remove the save acknowledgment, revoke permissions or disable sharing | The corresponding promise or action disappears. Confirmed work remains available. |

Choose checks that match the deliverable. For a design, explain expected behavior. For a review, identify the location, trigger, cost to the reader and smallest correction. For an implementation, report the platforms actually tested and any gaps. For copy-only tasks, go straight to the [writing examples](voice.md).

## Sources · Public pages

- [Company](https://www.anthropic.com/company) moves from organizational purpose to concrete work and teams, showing how principles connect to actions and people.
- [Research](https://www.anthropic.com/research) and [News](https://www.anthropic.com/news) separate topics, featured content and searchable article collections. Compare how they support browsing and retrieval.
- [Tracing the thoughts of a large language model](https://www.anthropic.com/research/tracing-thoughts-language-model) explains observations through poetry, changes in conditions and captions, then discusses methodological limits separately.
- [Introducing Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) describes a workflow from first drafts through inline comments and direct editing to handoff. The race condition handling and accessibility checks here are engineering recommendations from this skill.
