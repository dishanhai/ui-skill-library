# Verify the displayed text

Choose checks that can distinguish the suspected causes. During a review leave files, settings, fonts and page content unchanged. A screenshot can show clipping. It cannot prove a family name, a faster task or a successful repair.

## Establish a control

Record the build, renderer, OS, language, viewport, scale, input and state. Follow the line from its localization or formatter through the role, theme, component override, font provider, shaping, line layout and clipping. Retest the original failure and adjacent consumers of any shared change.

| Suspect | Probe | Evidence |
| --- | --- | --- |
| Generic look | Hide family names and compare one change at a time with the [same copy](cases.md) | First recognition, errors and preference separately |
| Mixed text | `骨架检查（API v2.1）已完成 98.6%。` Try regular, emphasis and a narrow wrap | Actual faces, regional forms, stroke density and breaks |
| Moving controls | Focus, select, disable and retry. Compare `已启用 / 未启用` and a long error | Labels remain identifiable, controls reachable and focus visible |
| Quantities and codes | `1111 ↔ 8888`, `9.99 → 10.00`, `−1,024.50 MB`, `0O 1Il 8B` | Unit and action positions, decimals and the copied value |
| A failed font | On a test build, compare cold, delayed, settled and unavailable fonts | Missing glyphs, clipped descenders, changed lines and obscured actions |

## Web

Inspect the winning rule, including native control styles and any font shorthand resetting earlier choices. Check files, declared weight ranges, character coverage, language and loading. A file may cover only Latin. In Chrome use **Elements → Computed → Rendered Fonts**. In an isolated reproduction use separate text nodes for Han, Latin and digits, then check the original line too. Splitting runs can change shaping.

In Chromium automation, [CSS.getPlatformFontsForNode](https://raw.githubusercontent.com/ChromeDevTools/devtools-protocol/master/pdl/domains/CSS.pdl) reports aggregate usage for child text nodes. Counts cannot identify every glyph individually. `document.fonts.ready` helps time a settled capture. `document.fonts.check()` can succeed for a missing family or excluded character range. Neither establishes which face drew the text.

If a swap moves text, choose a compatible fallback. Measure the actual pair before using [size-adjust and metric overrides](https://developer.chrome.com/blog/font-fallbacks) on a fallback face. The CSS property `font-size-adjust` uses x-height when given a simple ratio. Matching x-height does not equalize Han ink height or column width. Avoid global adjustments based on one label.

Adapt these starting points to the project. The reading has separate text children for the value and unit. Check that the face supports tabular digits and the new width fits.

```css
.workspace :where(button, input, select, textarea) { font: inherit; }
.reading { display: inline-flex; align-items: baseline; gap: .25em; }
.action { display: inline-flex; align-items: center; gap: .4em; }
td.quantity { text-align: end; font-variant-numeric: tabular-nums; }
```

For WCAG 2.2 AA, test these separately. This subset cannot establish full conformance.

- [Text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum) starts at 4.5:1 for normal text and 3:1 for [large text](https://www.w3.org/TR/WCAG22/#dfn-large-scale), subject to exceptions. Check equivalent large print for CJK. A bold 14 CSS px label does not meet a 14 pt threshold.
- [Resize text](https://www.w3.org/TR/WCAG22/#resize-text) through 200% without losing content or functionality where applicable. Separately test [reflow](https://www.w3.org/TR/WCAG22/#reflow) at 320 CSS px equivalent width for vertical scrolling. Limit any necessary two-dimensional area to the content that needs it.
- [User spacing](https://www.w3.org/TR/WCAG22/#text-spacing) must not lose content or functionality with simultaneous overrides of line height 1.5, paragraph spacing 2em, letter spacing .12em and word spacing .16em where the language and script use them. These are stress conditions. Check fixed-height messages and clipped overflow first.

## Optional local probe

On an authorized local page, review [inspect-type.js](../scripts/inspect-type.js) and evaluate the single expression in DevTools after layout settles. Its output excludes text, form values and attribute values. Use the structural paths before the DOM changes.

Try the [offline specimen](../assets/specimen.html). Move the pointer outside the samples. The probe can flag the intentional family difference in title mode or numeric variant in digit mode. The baseline experiment changes a layout property that the probe does not compare. Look at the guides and the measured baseline difference on the page.

- `check-role-style` compares computed properties with the first visible sample sharing an existing `data-type-role`, language, writing direction, optional `data-type-state` and detected interaction states. The reference may itself be wrong. Move the pointer away and check density and component variants manually. Without markers, skip this comparison. Never add markers during a review.
- `check-control-font` compares a control with its parent. Check intentional platform differences. `check-clipping` flags possible hidden overflow. Inspect deliberate ellipses, clipping ancestors and access to full text manually.
- `fonts` samples up to 512 font declarations. Errors can concern unrelated fonts. The light DOM scan stops at 5,000 elements or 32 levels and reports up to 80 hints. Check `peers`, `truncated`, `fonts.truncated` and `omitted`. Empty results cannot clear the screen. Frames, shadow roots, SVG, canvas and actual font attribution need separate checks.

## Native, game and embedded hosts

Use the host's units, localized text styles and accessible scaling. Inspect font substitution on the loaded build. Test the smallest supported screen, largest text scale, long translations, high contrast, focus, narration and viewing distance. Verify the same text and scale drive measurement, drawing, clipping, scrolling and hit testing.

For pixel text inspect the active pack, fallback providers, atlas and supported GUI scales. Compare glyph extents and advances. Check moving warnings against light and dark scenery. Offer a readable alternative to decorative type. For fixed displays test the panel itself. Record which client, device or font states remain unverified.
