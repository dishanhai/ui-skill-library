# Typography, surfaces and identity

## type

> Titles ≈ 20–32, UI 14, prose 16, metadata 12, code 13. Check line boxes with actual glyphs and text scaling.

[G] [Primer typography](https://primer.style/product/getting-started/foundations/typography/) uses relative font sizes and unitless line heights. The [type scale](https://primer.style/product/primitives/typography/) below assumes a 16px root. Choose by information role, independently of document heading level.

|Role|Size × line height, weight|Use|
|---|---|---|
|title large|32 × 1.5, 600|Object name or main heading, with a muted number|
|title medium|20 × 1.625, 600|Section or secondary page heading|
|body large|16 × 1.5|Long text and discussion bodies|
|body medium|14 × 1.5|Tools, tables and ordinary text|
|body small|12 × 1.625|Time, author and supplementary details|
|codeBlock|13, monospace|Diffs, source and logs|

- Use the host system sans serif for the UI. Separate body and metadata by weight and spacing. Make summary links evident by default, use monospace for technical identifiers and provide legible fallbacks for missing Chinese glyphs. Use tabular figures for timers. Keep actions visible as counts grow. Avoid page-wide monospace.
- Optically center icons with text and align compound rows to the first line. Measure line boxes with “Merge request #1024 · v2.1.0-rc.12”, “Build failed”, “ffi” and a Han character (U+6F22) followed by 🙂. Let buttons, badges and headers grow with font size. Keep distinguishing details visible when truncating.

## surface

> Group related content on one surface with thin dividers. Radii ≈ 3/6/12. Reserve shadows for overlays. Never clip focus.

[G] [Size tokens](https://primer.style/product/primitives/size/) give small, medium and large radii of 3, 6 and 12px. The default is medium. Use full for circles or pills. The following combinations are suggestions.

- Keep the canvas continuous and tint page or table headers lightly. Related content ⇒ one 1px outline with shared outer corners and straight internal dividers. Keep dense rows flat. Join the header fill to the frame. Clip outer corners while preserving focus rings. Whitespace alone can separate groups.
- Inline code ≈ 3, regular buttons, inputs and file lists ≈ 6, large dialogs ≈ 12. Fully round counts and brief states where useful. Avoid pills around headings, every button or long text. Reduce nested radii according to inset.
- Use prominent shadows only for layers overlapping content. Prefer host overlay tokens with distinct outlines and fills. Tint hovered rows without shifting the reading baseline. Use a fine boundary for danger zones and avoid saturated full-area fills.
- Zoom out. Object titles and actions should register before containers. Identify exactly what each line separates. With branding hidden, navigation markers, headers, row density and states should still reveal the structure.

## icons

> Meaning → host icon or Octicon → optical alignment. Hide decoration and name icon buttons. Graphic size ≠ hit area.

[G] [Octicons](https://primer.style/octicons/) is GitHub's icon set. The [icon guidelines](https://primer.style/product/getting-started/foundations/icons/) distinguish decorative and informative graphics. Reuse matching project icons. When Octicons are required, verify names, sizes, licenses and exports in the target assets.

- Start at ≈ 16px for regular rows and ≈ 24px for larger icons. Use paths drawn for the optical size and preserve original fill or stroke rules. Fit different shapes into equal slots and align visual centers. Check small icons at 1× and fractional scales.
- Suggested mapping ≔ file or code for source files, tag for labels, two branch tips for comparison, converging branches for merge, overlapping pages for copy, chevron for expansion and external-link marks only for external destinations. Pair diff signs with row semantics. Adapt directional arrows to reading direction. Avoid arbitrary mirroring of code symbols.
- Hide decorative SVGs from the accessibility tree and focus order. Icon-only button ⇒ name the full action once on the button. Icon-only state ⇒ add an accessible name and visible text if needed. A 16px graphic does not imply a 16px target. Check high contrast, disabled states, keyboard and touch.

## labels

> Category ≠ state ≠ count ≠ filter. Make interactive behavior clear. Unknown count ≠ 0. Recheck contrast for custom colors.

- Label ≔ short category noun, optionally color-coded. CounterLabel ≔ adjacent object's count with subtle fill, compact spacing and aligned digits. StateLabel ≔ icon + self-contained state text. Removable Token ≔ condition + named remove button. Similar rounded shapes have distinct semantics.
- Wrap labels naturally beside titles. Prioritize two or three key labels and expand the rest via “4 more labels”. Use buttons to filter and links for fixed destinations. Static categories get no pointer cursor or tab stop.
- Unknown count ≠ 0. Identify scope and distinguish page counts from totals. Cap or abbreviate for display only. Expose the full value when available. Avoid interrupting screen readers for every rapid update.
- Choose light or dark text against the composited custom background. Unreliable contrast ⇒ neutral fill + color dot + explicit text. Test same color with different names, empty categories, long Chinese labels, 999 → 1,000 and hidden private counts. Prioritize titles and key results over secondary labels.

## avatar

> Identity + display name + type → avatar and stable placeholder. Disambiguate with handles. Stacked targets must preserve focus.

- Reserve fixed avatar space. Suggested sizes are 20–24 for lists, 32–40 for discussions and larger as space allows on profiles. Use circles for people and optionally rounded squares for organizations. Label bots, teams and external participants explicitly. Shape alone cannot establish identity.
- Avatar and name in one link ⇒ announce the name once. Name a standalone button “View Lin Qiu's profile”. Add handle and organization for duplicate names. Keep size and a stable fallback on image failure. Never add real names without permission.
- Stack only a few recognizable people. Let an overflow count button open the full list. Overlapping images still need separate hit areas. Make selection and removal independently keyboard accessible. Keep focus visible above neighboring avatars.
- On profile card open, lead with identity, relationship and actions for the current object. Allow pointer entry and dismissal on hover cards and provide an explicit touch trigger. Test late loading, duplicate names, removing the last person and changes in assignment permissions.
