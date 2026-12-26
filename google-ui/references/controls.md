# Controls · Component choice and interaction

## actions · Actions and toggles
[D] Assess consequence, frequency and scope first. Visual priority depends on context.

|Intent|Preferred control|State or constraint|
|---|---|---|
|Submit primary task|filled button|Clear verb, stable width and duplicate protection while pending|
|Frequent create/start|extended FAB or labeled button|One per scope, clear of fixed content|
|Secondary action|tonal / outlined|Outline only where a distinct boundary helps|
|Cancel, return, expand help|text button / link|Distinguish actions from navigation|
|Common shortcut|icon button|Accessible name, focus cue, hit area and finger path|
|Exclusive states of one object|radio / single-select segments|Readable value and arrow-key changes|
|Independent immediate setting|switch|Label the property, reflect its value and recover on failure|
|Deferred selection or multiselect|checkbox|Mixed state represents actual partial selection|
|Filter|filter chip|Reversible, check or pressed state and readable condition|
|Continuous range|slider + value|Clear arrows, step, unit and range with a precise alternative|
|High-risk action|specific destructive verb|Match affected scope and reversibility. Default confirmation focus to a safe choice|

- State model ≔ base × {enabled,disabled,busy} × {hover,focus-visible,press} × {selected,unselected} × {valid,invalid}. Generate only reachable combinations. Allow focus and selection together. Keep errors clear of input. Disable hover actions on disabled controls.
- Use a light layer for hover, quick darkening or contraction for pressed, a separate outline for focus and a persistent mark for selected. Choose one main press cue. Explain disabled states nearby, even without tooltips.
- Offer visible equivalents for long press, right click and swipe shortcuts. Name the object in actions instead of repeating “More”. Wait for actual results after confirmation.

## fields · Input and forms
- Use filled or outlined fields consistently per area. Keep labels visible and placeholders for examples. Reserve stable positions for help and errors. Show units, format and hard limits before entry.
- field ≔ pristine → editing → touched → validating → valid | invalid. Avoid early red warnings. Validate on blur or submit. Once errors appear update them as input changes. Bind async checks to the latest value.
- Match native label, input type, autocomplete, inputmode and maxlength to the actual backend. Follow platform password and verification code support. Allow paste and assisted input. Avoid unsolicited clearing or rewriting.
- Multiple errors ⇒ link a top summary to fields or focus the first error. State object, problem and next step, e.g. “End time must be after start time.” Preserve values and caret. Update aria-invalid and description associations with state.
- Use visible radios for short enumerations, native selects or keyboard-accessible searchable lists for long ones. For multiselect use a list with bulk clearing. Show local date format and allow typing. Show time zone when consequential.
- Save valid intermediate steps. Back preserves values. Show percentages only with known step totals. Explain how to meet mandatory conditions.

## overlays · Temporary layers
- Put short object-specific commands in menus with platform focus rules. Prefer disclosure buttons and link lists for ordinary web navigation. A menu role requires arrow-key handling.
- Keep tooltips short. Trigger on hover and focus, dismiss on Esc and allow pointer entry. Use a nonmodal popup or dialog for buttons and links. Provide a touch alternative.
- Give modals a title, visible exit and focused content. Start on the heading for complex text, first input for forms or safe choice for destructive confirmation. Make background inert, cycle Tab, restore trigger on close and protect unsaved work.
- Use bottom sheets for short mobile choices. Switch to a full page for long flows or tall keyboards. Provide dismissal beyond dragging. Anchor popovers, flip near edges and cap height to available space.
- Use one snackbar at a time for nonblocking results and short actions. Merge or queue new events. Keep essential details near the object. Give Undo enough time and a persistent alternative. Announce without moving focus.

## content · Content components
- Use cards for distinct objects, clear boundaries or independent actions. Structure continuous documents with headings and paragraphs. Group settings on one surface. Compare data in rows and columns. Try removing one card layer per group.
- Tabs switch peer views locally. Separate selection from focus, move with arrows, activate manually for slow panels and associate labels with panels. On narrow screens scroll horizontally and keep the current tab visible.
- Set progress values only with a known range. Place task names nearby. Prefer circular indicators locally and linear ones for flows or headers. Reserve final dimensions in skeletons and keep placeholders unfocusable.
- Choose bars, lines or dots for comparison, trends or distribution. Show units, source and time range. Distinguish missing data from zero. Offer actual values in an accessible table, keyboard access to hover details and cues beyond color.
- Reserve image proportions. Give meaningful images contextual alt text and silence decoration. Virtualize long lists as needed while preserving the focused object, position semantics and scroll restoration.
