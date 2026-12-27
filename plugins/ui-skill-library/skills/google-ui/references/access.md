# Access · Testable accessibility

## measure · Quantitative checks
[W] Selected WCAG 2.2 A/AA criteria follow. Full conformance needs a criterion-by-criterion review of the actual scope. Assess Android dp and web CSS px separately.
- 1.4.3 Normal text contrast ≥4.5:1. Large text ≥3:1 at ≥18pt regular or ≥14pt bold, about 24 or 18.67 CSS px. For CJK, check the [equivalent large-print size](https://www.w3.org/TR/WCAG22/#dfn-large-scale) for the script. When unsure, use 4.5:1. Check applicable exceptions. Never round up to pass.
- 1.4.11 Essential visual cues for controls, states and graphics need ≥3:1 against adjacent colors, subject to exceptions. 1.4.1 Convey meaning beyond color. Measure screenshots and themes across hover, focus, selected, error, gradients and composited transparency.
- 2.5.8 AA pointer targets generally need ≥24×24 CSS px. Check spacing, equivalent controls, inline, user agent and essential exceptions. 2.5.5 sets 44×44 at AAA. [D] Prefer 44–48 on touch web, 36–40 for compact mouse UI. [G] Android recommends ≥48×48dp hit areas. Keep adjacent targets disjoint.
- 1.4.4 Support 200% text resizing. 1.4.10 Test reflow at 320 CSS px wide for vertical scrolling and 256 CSS px high for horizontal scrolling. Essential two-dimensional content may qualify locally. Test 400% zoom and 200% text separately.
- 1.4.12 Try user overrides of 1.5× font size for line height, 2× after paragraphs, .12em letter spacing and .16em word spacing where applicable to the script. Larger default fonts must fit buttons.
- 2.4.7 Make focus visible. 2.4.11 Author content must never fully obscure focus. [D] Aim for full visibility. Try a 2px outline with a 2–3px gap and recheck adjacent colors. Test sticky elements, drawers, scroll clipping and virtual keyboards.
- 2.5.7 Provide a single-pointer alternative to dragging. Check the standard for essential and other exceptions. Check pause requirements for continuous animation and risks from flashing. Avoid flashes. Keep all functions with reduced motion.

## keyboard · Test path
1. Reach the target and return without a mouse. Match Tab/Shift+Tab order to semantics. Allow skipping repeated navigation before main content. Loading must keep focus in place. Preserve editing, system, IME and screen reader shortcuts.
2. Prefer native semantics. Links navigate, buttons act, checkboxes toggle independently, radios select one, tables present data. Follow full APG patterns for custom composites. Avoid clickable divs, positive tabindex, unnamed icons and focusable hidden descendants.
3. Modals make the background inert, cycle Tab and restore logical focus on close. Esc dismisses the top layer. Keep nonmodal hints free of focus traps. After deletion focus a visible neighbor. Move focus back to the control before collapsing its focused region.
4. Expose actual selected, expanded, sorted, invalid and busy states to assistive technology. aria-disabled alone cannot block events. Create live regions in advance. Announce important results briefly and avoid narrating streams character by character.
5. Make help and secondary actions reachable by touch, keyboard and mouse. Keep hover content dismissible, hoverable and open until departure or dismissal. Provide visible gesture alternatives. Preserve invalid input and make errors easy to locate.
6. On a real device check names, roles, values, order and duplicate speech with the target screen reader. DOM snapshots, scripts and stills prove only what each observes. List untested items separately.
