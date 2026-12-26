---
name: apple-ui
description: "Design, implement, or review Apple-platform UI with the Human Interface Guidelines (HIG), including iOS, iPadOS, macOS, and Liquid Glass. Adapt Apple-inspired section layouts, segmented controls, copy, type, motion, and color to individual products, websites, games, or desktop UI. Skip unrelated Apple products and generic UI polish."
---

# Apple UI

Make the task obvious, the content easy to read, and the next interaction predictable. Let platform conventions carry the design. Keep the product's identity.

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available alongside the platform checks below. Keep system navigation and Dynamic Type behavior intact.

## Target surface

**Apply** · Identify where the action happens, what must stay visible and which inputs are free. Choose the layout for that task, the host's usable viewport, UI scale and viewing distance. Use system navigation in a native Apple app and document flow on a product page. Apple styling alone implies neither. Constrain an HTML prototype to the target viewport even in a larger browser window.

For a landscape flight HUD, borrow the stable labels and single selection indicator of an Apple segmented control. Keep weapon names and ammo below the reticle. If shoulder buttons are free, let them move a preview outline while the equipped weapon stays marked. At the smallest supported size and largest HUD scale, steer, switch weapons and cancel another preview. Verify the reticle stays clear and only the confirmed choice takes effect.

## Notation

`A ⇒ B` if A, do B · `→` sequence · `∧` and · `∨` or · `¬` avoid · `≻` prefer · `∀` for each · `Δ` change.
**HIG** marks paraphrased Apple guidance. **Apply** marks practical choices for this skill. Use the notation here, then write for the user in their language.
**Observed** describes an example from Apple. Keep examples distinct from platform guidance and original proposals.

## §1 Resolve the brief

- **Apply** · Identify {task, content, primary action, host, target OS, input, available space}. Read the existing screen, components, states and constraints where available. A screenshot shows appearance only. Ask only when the unresolved choice changes the result materially.
- Native Apple app ⇒ system components ≻ custom replicas. Check target versions before relying on new materials or symbols. Older OS ⇒ keep the native appearance and equivalent functions.
- Apple-inspired web, game or other host ⇒ keep its controls, units, fonts, input model and accessibility APIs. Translate hierarchy and behavior. ¬imitate system chrome or bundle Apple assets. A product showcase can use prominent imagery and short copy. Keep operational screens efficient.
- For platform metrics, material decisions or a standards audit, read the relevant sections of [HIG guidance](references/hig.md). For a redesign across hosts, see [worked decisions](references/examples.md). Verify version-sensitive claims against the linked Apple pages.
- For a working example of media controls, touch gestures or adaptive materials, open [Sonora](assets/sonora/index.html) locally and follow the [interaction checks](references/examples.md#sonora). Read only the relevant CSS or JavaScript. Keep the example's imagery, player layout and timing specific to that task.

### Choose the relevant detail

| Request | Read | Decide |
|---|---|---|
| Page sections, product families, segmented controls or distinct designs across products | [Section design](references/sections.md) · [Interactive atlas](assets/sections/index.html) | What question does each section answer? Which change needs a new section, a local choice or a destination? |
| Product story, UI text, Chinese localization or type | [Writing and typography](references/writing.md) | What can the reader do or understand from the headline and action alone? |
| Gesture, feedback, transition or scroll narrative | [Motion](references/motion.md) | What stays anchored, what changes, and what survives interruption? |
| Palette, tint, contrast or appearance | [Color](references/color.md) | Which foreground belongs on each surface in each state? |

When combining them, follow one real action across all three. The words name the change, motion connects its origin and destination, and the resting design remains clear in a still, grayscale view.

**Apply** · For a family of products, share navigation, terms, accessibility and interaction conventions. Derive each product's opening, evidence, section sequence and final action from its own user decision. Hide names and brand colors. If two designs remain interchangeable, revisit the task and the evidence.

## §2 Compose from the task outward

**HIG** · Purpose ∧ agency ∧ responsibility ⇒ clarify the outcome, keep people informed, protect their choices. Familiarity ∧ flexibility ⇒ use learned patterns and adapt to context. Simplicity ∧ craft ∧ delight ⇒ remove distractions, refine details, make feedback satisfying.

**Apply** · Start with real content in reading order. Identify the object, its state, then the possible actions. A reader should still find these with color, blur and animation disabled.

| When | Choose | Check |
|---|---|---|
| Peer destinations | Stable labeled tabs or a sidebar | Switching preserves place. Empty destinations explain how to begin. |
| Parent → detail | A stack in compact space, adjacent panes when useful | Back or collapse retains selection and position. |
| Commands on the current item | Nearby controls or a toolbar, less frequent actions in a menu | A command never becomes a destination just to fill a tab bar. |
| Short task tied to a parent | A sheet with a clear exit and completion action | Back steps within the flow. Cancel discards draft changes safely. |
| Repeated comparable data | Aligned rows, shared headings, consistent units | Scan a column without jumping across decorative cards. |

- **Layout** · Align leading edges and baselines. Group with proximity first. Add separators where groups still blur together. Repeat a surface only when each item is a distinct unit. Let backgrounds extend to edges while protecting content and controls from obstructions.
- **Type** · Assign roles before sizes. Title names the place, headline identifies the object, body carries the task, secondary text adds context. Prefer system styles and readable weights. Larger text ⇒ wrap → stack → disclose secondary detail. Preserve essential values and actions.
- **Shape** · Reuse host control shapes. For custom nested contours, align corner centers where practical. A pill suggests an action or selection. Avoid turning every label into one.
- **Color** · Use semantic foreground, background, separator, accent and status roles. Give the likely safe action visual priority when one exists. Pair status color with text or a meaningful symbol. Check both appearances on the actual background.
- **Sheets** · Distinguish a floating menu from a reading surface. For a dark settings sheet, start with a neutral base, a slightly lighter group and a distinct selected control. Separate primary and secondary text by luminance. Reserve tint for meaningful actions. Compare the sheet over both warm and cool scenes to catch unwanted color casts.
- **Symbols ∧ words** · Match glyph weight and scale to adjacent text. Ambiguous icon ⇒ add a short verb or object name. Supply an accessible name for icon-only actions. Localize labels, reading order and directional symbols.

## §3 Assign depth by function

**HIG** · Content ⇒ ordinary surfaces or standard materials. Navigation ∨ key controls ⇒ let supported system components supply Liquid Glass. Keep custom glass sparse. A slider thumb can change material during interaction without turning its container into glass.

**Apply** · Evaluate foreground readability over the brightest, darkest and busiest content while scrolling. Failure ⇒ use a stronger system treatment or an opaque surface. Reduced transparency ∨ unsupported host ∨ explicit no-glass brief ⇒ preserve hierarchy with tone, spacing and boundaries. ¬stack translucent panels or apply full-screen blur as a theme.

## §4 Specify interaction before animation

**Apply** · ∀ action, trace input → feedback → outcome → recovery.

- Press ⇒ immediate visible state. Keyboard ⇒ logical traversal ∧ visible focus. Gesture ⇒ accessible alternative. Drag ⇒ follow input → preview target → validate release. Cancel ⇒ restore the starting state.
- Remote action ⇒ pending → confirmed success or actionable error. Preserve input on failure. Prevent duplicate submissions. Destructive action ⇒ explain scope, offer undo where reliable, confirm irreversible loss with a safe exit. ¬make destruction the default.
- Δ location or state ⇒ show what changed and where it went. Keep transitions brief, interruptible and consistent with the gesture. Reduce Motion ⇒ remove large travel, parallax and bounce. Retain the final state, focus and feedback without motion.
- Live indicators ⇒ derive them from the state they describe. Preview ≠ commit. Muted ≠ paused. Hidden or reduced motion ⇒ stop decorative updates while preserving the underlying task and its accessible status.

## §5 Deliver evidence

- **Design** ⇒ show the proposed hierarchy, key interaction and adaptation at a difficult size. Label assumptions and illustrative values.
- **Review** ⇒ stay read-only. Rank by user impact. Give location → trigger → consequence → smallest fix → verification. Separate HIG guidance, host requirements and taste.
- **Implementation** ⇒ change the owning components within scope. Exercise the main path, cancel, failure and retry where relevant. Verify the rendered result before claiming visual success.
- Across modes, check applicable combinations of narrow and wide layouts, long localized text, large type, light and dark appearances, increased contrast, reduced transparency and motion, keyboard, touch, and screen reader order. State what was inspected, exercised or left unverified. A mockup cannot prove runtime behavior.
