# Color

**HIG** · [Color](https://developer.apple.com/design/human-interface-guidelines/color) and [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) favor consistent meanings and adaptive system colors. Use semantic labels, backgrounds, fills and separators for their intended purposes. On supported platforms let the system adapt elevated surfaces. Check [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) for text size, weight and contrast.

## Build the palette in reading order

**Apply** · Work on a real screen. Start with tone, then introduce hue where it helps someone decide.

1. Choose a canvas and a reading surface. In a dark sheet, lift the foreground group just enough to separate it from its surroundings. In a bright layout, spacing and a quiet background change can carry the same hierarchy. Avoid mechanically inverting a screenshot.
2. Place the title, essential values and main text at strong contrast. Set secondary text for context. A warning, price condition or unit needed to make a decision stays readable even when small.
3. Pick the action that deserves attention. Use tint consistently for interactive elements. A filled action needs its own foreground. Treat selected, focused and pressed as independent states that can coexist.
4. Add status meanings and boundaries. Check symbols, wording and shape with hue removed. Follow platform roles for destructive actions. Keep selection apparent when focus moves away.
5. In a product story, try letting the photograph carry the strongest color. Choose a quiet light or dark field that preserves the subject's edges. Recheck the headline and action after every crop. Keep brand gradients out of dense reading and live status areas.

## Example for an opaque web player

**Apply** · These are original sRGB examples for a custom host. The names describe roles. Use the host's existing theme or native dynamic roles when available. A shared value can serve two roles today while each remains independently adjustable.

| Role | Light | Dark | Pairing |
|---|---|---|---|
| Canvas | `#F5F5F7` | `#141416` | Outer field |
| Group | `#FFFFFF` | `#232326` | Settings and reading |
| Selected row | `#E4EFFF` | `#183452` | Include a checkmark and selected state |
| Primary text | `#1D1D1F` | `#F5F5F7` | Titles, values and choice labels |
| Secondary text | `#5A5A62` | `#BDBDC6` | Context on the three surfaces above |
| Action tint | `#0059BD` | `#84BDFF` | Link or filled action background |
| Text on action | `#FFFFFF` | `#101824` | On the action fill only |
| Destructive text | `#AF2029` | `#FF8F8C` | Explicit loss action on a neutral surface |

**Apply** · For a 15-minute timer, put the duration in primary text and the counting rule in secondary text. The selected duration gets a checkmark on the selected row. Arrow focus can move to 30 minutes without changing a selection in a control that requires activation. An outline with a contrasting gap keeps focus distinguishable from selection. Turning off a timer is an ordinary reversible action.

| Opaque pair | Light | Dark |
|---|---:|---:|
| Primary text on group | 16.83:1 | 14.39:1 |
| Secondary text on selected row | 5.89:1 | 6.82:1 |
| Action tint on group | 6.64:1 | 7.99:1 |
| Text on action fill | 6.64:1 | 9.09:1 |

The brighter dark-mode fill makes white text fall to **1.96:1**. Changing its foreground to `#101824` brings it to **9.09:1**. Check both members of the pair whenever a tint changes. The subtle row fill alone is insufficient to communicate selection.

## Check the rendered states

**Apply** · Use the [WCAG contrast calculation](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) for opaque sRGB pairs. Compute relative luminance from linearized channels, then divide the lighter luminance plus 0.05 by the darker plus 0.05. Compare unrounded values. The table rounds for display. See [material and contrast](hig.md#material-and-contrast) for the small-text check. Evaluate nontext boundaries, focus and applicable host criteria separately.

| Condition | Check | Adjustment if unclear |
|---|---|---|
| Pressed, focused, selected and disabled | Compare label to local fill, ring to adjacent colors, and checkmark to row. Try focused + selected. | Change the relevant pair or add a boundary. Keep unavailable actions distinct from readable explanations. |
| Increase Contrast | Try light and dark separately. Inspect secondary text, thin symbols and edges. | Strengthen foregrounds and necessary borders. Keep state cues visible in forced colors where supported. |
| Reduce Transparency | Test alone and with increased contrast. | Use an opaque semantic surface. Recheck the foreground and depth order. |
| Moving imagery or glass | Inspect bright, dark, warm and detailed frames, including transition midpoints, after compositing. | Change placement, add local backing, or switch material. Recheck the worst frame. |
| Color removed | Find selection, focus, errors and the next action in grayscale. | Add a mark, label, position or distinct shape. Expose the corresponding accessible state. |

Report the appearance, state, foreground, actual background and worst observed result. A calculation on opaque samples cannot validate a moving or translucent interface.
