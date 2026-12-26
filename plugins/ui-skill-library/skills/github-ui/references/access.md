# Accessibility checks

## contrast

> Actual foreground × composited background × control state → normal text ≥4.5∶1, large text and essential non-text cues generally ≥3∶1. Compare before rounding.

[W] Check [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/#contrast-minimum) for normal text ≥4.5∶1 and large text ≥3∶1. Large text generally means 18pt regular, 14pt bold, or equivalent glyph sizes. When unsure, use the normal text threshold. Apply the standard's exceptions for logos, inactive components, and pure decoration as written. Supporting information still needs contrast. [Non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) generally requires ≥3∶1 against adjacent colors for visual information needed to identify controls and states or understand graphics.

- Establish the final background first. Check the worst point after blending, transparency, gradients, images, and overlays. Sample rest, selected, hover, pressed, and focused states. Strengthen faint dividers that serve as the only input boundary. Measure the specified text color before edge antialiasing.
- Opaque sRGB ≔ normalize each channel to c. For c ≤ .04045 use c/12.92, otherwise ((c+.055)/1.055)^2.4. Luminance L ≔ .2126R + .7152G + .0722B. Ratio ≔ (lighter L + .05)/(darker L + .05). Compare the unrounded result. 4.478 falls short of 4.5.
- Example `python scripts/contrast.py '#f85149' '#212830'` ⇒ 4.4402∶1, below the threshold for normal small text. Explain the error in the default text color with a red cross as a redundant cue, or change the background and retest. One ratio cannot establish page compliance.

## focus

> Open a modal → remember its trigger → move focus inside and contain it → close one layer at a time → return to the trigger or a neighbor. Keep the focus ring visible throughout.

[W] Check [Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) and [Focus Not Obscured (Minimum)](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) separately. Aim to keep the entire focus indicator and object visible.

- Follow reading and task order with Tab. Distinguish keyboard focus from current page, selection, and hover. Start with a 2px solid outline + 2px offset. Add a contrasting layer on mixed backgrounds. Check checkboxes, avatars, page numbers, and code line anchors too. Preserve system outlines in forced colors.
- [Modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) ⇒ record the trigger before opening. Focus the first appropriate field in short forms, a programmatically focusable heading for long explanations, and Cancel for high-risk actions. Contain focus, make the background inert, keep an exit visible, and dismiss nested layers one at a time.
- On close ⇒ return focus to the original button if usable, otherwise a neighboring row or the results heading. Avoid dropping focus onto the document after deleting the last row. Submission error ⇒ associate the message with the first invalid field. Reserve space for focus when expanding, scrolling, or using sticky elements. Allow keyboard use after pointer input.

## keys

> Link ≠ tab ≠ menu ≠ combobox. Match keyboard behavior to the control. Composition ∨ text editing ⇒ let the IME and platform handle input first.

[W] Choose the WAI-ARIA APG pattern that matches the component's behavior. Avoid double activation when native controls already handle keys.

|Control|Entry and movement|Commit and exit|
|---|---|---|
|Standard navigation|Tab / Shift+Tab through links|Enter opens. Preserve the browser's new-tab behavior|
|[Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)|Tab to the active tab. Use Left/Right, or Up/Down for vertical tabs|Activate preloaded panels immediately. Otherwise confirm with Enter or Space|
|[Menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)|Enter or Space opens. Arrow keys move between items|Enter executes. Esc closes and restores focus|
|[Editable combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)|Keep focus in the field and expose the active suggestion to screen readers|Enter selects. Esc dismisses suggestions. Leave text editing keys to the platform|
|Standard table|Tab only to interactive content|Expose sort button names and direction. Reserve grid keyboard behavior for two-dimensional editing|

Avoid globally intercepting typing, paste, or browser shortcuts. Let users disable or remap single-character shortcuts, or enable them only on focus. Check IME candidate selection, stacked overlays, and screen magnification separately. Provide a discoverable clickable control for every action.

## targets

> Web pointer targets generally ≥24×24 CSS px, touch ≈44×44. Pair dragging with a single-pointer alternative that requires no drag. Test reflow and hit areas at 320px.

[W] The [minimum target size](https://www.w3.org/TR/WCAG22/#target-size-minimum) is generally 24×24 CSS px. Smaller targets must meet the standard's spacing, equivalent, inline, user agent, or essential exception. For spacing, check each undersized target's centered 24px-diameter circle against other targets and the circles of other undersized targets. Adjacent 16px icon-only targets with no gap fail this test.

- Aim for 44×44 hit areas for coarse pointers. The visible icon can stay at 16px. Larger hit areas must leave neighboring rows, checkboxes, and scrolling usable. Let users hover over, dismiss, and keep hover content visible. Make it directly accessible by touch. Provide buttons for mobile gestures.
- [Dragging](https://www.w3.org/TR/WCAG22/#dragging-movements) generally requires a single-pointer alternative without dragging, such as a “Move to review” menu item. Test the keyboard path separately. Give feedback on press and perform critical, cancelable actions on release.
- Test [reflow](https://www.w3.org/TR/WCAG22/#reflow) at 320 CSS px wide for regular vertically scrolling content and 256 CSS px high for horizontally scrolling content. Apply the standard's two-dimensional exceptions only where needed. Enlarge text and check trailing buttons and on-screen keyboard overlap.

## announce

> Expose name + role + value + state to assistive technology. Announce key outcomes once, ¬ steal focus. Accessibility tree inspection ≠ screen reader testing.

[W] Assistive technology should be able to identify [status messages](https://www.w3.org/TR/WCAG22/#status-messages) without a focus change. Inspect names, roles, values, and states in the accessibility tree and test with an actual screen reader separately.

- Distinguish global, repository, and settings navigation. Name the object in the top-level heading. Preserve list order and table row and column associations. Identify each row's object in otherwise identical trailing menu button names. Include visible labels in accessible names. Keep expanded, selected, mixed, busy, current page, and sort states accurate.
- Query complete, copied, or saved ⇒ announce a brief result politely. Reserve assertive announcements for immediate risks that warrant interruption. Combine concurrent updates. Avoid announcing every timer tick, streamed word, or progress frame. Report actual positions in virtualized lists when known.
- Give graphics, status, and color equivalent text. Associate errors with fields and allow messages to be reread. Acceptance check ≔ by ear alone, find “More actions for item 3,” change its status, hear the result, and return to the original row. If only automated tree checks ran, disclose the missing screen reader test.
