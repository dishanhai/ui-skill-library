# Apple HIG decision guide

This independent summary maps [Apple's design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) to common decisions. The linked HIG pages are the primary references. Check the specific component and platform when a general recommendation has exceptions.

## Platform and scale

**HIG** · Values below are in logical points. [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) gives general text guidance. [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) distinguishes default and minimum control sizes. These are separate from a button's interactive area.

| Platform | Text default / minimum | Square control side, default / minimum |
|---|---:|---:|
| iOS and iPadOS | 17 / 11 | 44 / 28 |
| macOS | 13 / 10 | 28 / 20 |
| watchOS | 16 / 12 | 44 / 28 |
| tvOS | 29 / 23 | 66 / 56 |
| visionOS | 17 / 12 | 60 / 28 |

- [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) gives a general hit-region target of at least 44 × 44 pt, or 60 × 60 pt on visionOS. A small glyph can sit in a generous interactive area. A minimum control size alone cannot establish usability. Respect standard platform controls and larger platform targets. Check adjacent targets for overlap and accidental activation.
- [iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) ⇒ keep frequent tasks within reach and allow familiar back navigation. [iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados) ⇒ respond to available window width and support touch alongside keyboard, pointer and relevant Pencil input.
- [macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) ⇒ use resizable windows, menus, shortcuts and precise selection. Keep useful density. Dynamic Type applies on iOS, iPadOS, watchOS, tvOS and visionOS. On macOS, check system text styles, resizing and available text scaling separately.
- **Apply** · Start near the defaults. Use the text style appropriate to the role. Avoid minimums as design targets. For watch, TV or spatial interaction, consult the target platform section of the [HIG](https://developer.apple.com/design/human-interface-guidelines/) before specifying layout or input. For web or a game renderer, measure in host units and apply host accessibility criteria. No fixed conversion from points to CSS or framebuffer pixels.

## Structure and commands

- [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) ⇒ use safe areas, alignment, proximity and space to express relationships. Let useful content determine column count. Test resizing while a detail is selected.
- [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) switch between peers. [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars) group navigation and commands for the current view. Keep frequent actions visible. Group related controls and separate unrelated or dangerous ones.
- [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) handle a focused task related to the current context. A sheet can be nonmodal on iOS and iPadOS. Distinguish closing, navigating back and committing changes. If dismissal risks losing work, provide a way to keep editing.
- [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) ⇒ make custom press feedback visible, use a clear label, give prominence to the likely safe action and reserve destructive semantics for loss. [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols) ⇒ match type, check availability and use a familiar alternative when missing.

## Material and contrast

**HIG** · [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) and [Color](https://developer.apple.com/design/human-interface-guidelines/color) assign distinct roles to content and overlaid controls.

| Condition | Decision |
|---|---|
| Reading, lists, charts, backgrounds | Keep content on ordinary surfaces or standard materials. |
| System navigation and controls | Use the system treatment. Avoid a second custom background competing with it. |
| Custom control over changing detail or containing substantial text | Prefer regular Liquid Glass if supported and useful. Use semantic foreground styles. |
| Sparse controls over rich photography or video | Consider clear Liquid Glass only if the media benefits. Check bright frames and add localized dimming if needed. Avoid duplicating a player's own dimming. |
| Increased contrast or reduced transparency | Honor system adaptations and verify custom layers separately. Use a solid alternative when needed. |

**Apply** · Measure representative foreground/background pairs after compositing. For ordinary small, regular text, use 4.5:1 as a starting contrast check from Apple’s [Accessibility guidance](https://developer.apple.com/design/human-interface-guidelines/accessibility). Consult its size and weight table for other text. Evaluate nontext controls, focus indicators and the host's applicable standard separately. A single sampled frame cannot establish contrast over moving media.

## Motion and access

[Motion](https://developer.apple.com/design/human-interface-guidelines/motion) ⇒ make feedback proportionate to the action. Preserve meaning without animation. [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) ⇒ verify labels, values, traits and reading order with assistive technology where possible. Provide an onscreen equivalent for gesture-only actions. Verify that a person can complete and leave the flow without distinguishing colors.

**Apply** · Pick spacing, corner geometry, blur and timing from the host or the specific component. Label custom values as design decisions. Avoid presenting a single radius, grid, opacity, font scale or spring as a universal Apple specification.
