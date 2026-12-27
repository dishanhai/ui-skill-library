# Visual · Color, type, geometry and icons

## theme · Map colors by role
[M] Fluent 2 groups colors into neutral, brand and shared palettes. It separates raw values from usage semantics through two token levels, global and alias.
[D] If the project adds component tokens, follow global → alias → local control. Match roles by meaning. Similar hex values alone are insufficient. This skill supplies assets/theme.json as a web fallback example, independent of Microsoft library exports.
|Role in this package|Common Fluent React candidates, subject to version checks|Purpose|
|---|---|---|
|base / content / surface / panel|colorNeutralBackground1…6|App backdrop, body, controls and auxiliary surfaces|
|text / secondary|colorNeutralForeground1 / 2|Primary content and supporting descriptions|
|brand / on-brand|colorBrandBackground / colorNeutralForegroundOnBrand|Submission and key entry points|
|link|colorBrandForegroundLink|Navigable text, underlined when needed|
|divider / outline|colorNeutralStroke2 / 1|Test decorative dividers and essential boundaries separately|
|focus|colorStrokeFocus1 / 2|Two-layer focus indicator or contrasting edge|
|success / warning / error|Status foregrounds and matching background roles|Include text, status semantics or a graphic|
- Anchor the palette to the surface where users spend the most time. In light mode, use a slightly darker backdrop and brighter content. In dark mode, preserve luminance differences and solid edges between adjacent surfaces instead of relying on shadows alone. Update foregrounds, links, focus, icons, charts, tooltips and system form controls together when switching themes.
- Handle the Windows accent, product brand and danger colors separately. Avoid automatically replacing warning or success colors with the theme brand. If the user excludes cyan, choose a host-approved blue, purple or neutral with sufficient contrast.
- Scope exported CSS locally to .mf with data-theme=light/dark/auto. Sync the theme to separate portal roots. --mf-divider alone cannot define an input outline. Use --mf-outline for essential boundaries. Retest after any change to the actual background.

## type · Keep the two type scales separate
[M] This table covers common Windows and Fluent 2 Web text roles. Values show font size/line height in effective pixels for native apps and CSS px for the web. Equivalent roles can differ in name and metrics.
|Role|Windows|Fluent 2 Web|
|---|---|---|
|Supporting text|Caption 12/16|Caption 1 12/16|
|Body and controls|Body 14/20|Body 1 14/20|
|Emphasized body|Body Strong 14/20|Body 1 Strong 14/20|
|Subheading|Subtitle 20/28|Subtitle 1 20/26|
|Standard page title|Title 28/36|Title 2 28/36|
|Large title|Title Large 40/52|Title 1 32/40 or another role as needed|
- On Windows, prefer the system's Segoe UI Variable and language fallbacks. For the web, choose available project fonts from Segoe UI, system-ui, Microsoft YaHei UI, PingFang SC and Noto Sans CJK SC. Never substitute images for missing glyphs or redistribute commercial fonts in the package.
- Inspect optical sizing in variable Latin fonts at actual sizes. For small Chinese text, check strokes and baselines first. Increase line height and font size as needed. Try 16/24 for long-form paragraphs. Favor regular and semibold weights. Avoid entire screens of bold text.
- End-align comparable quantities. Check support for tabular figures and reserve room for signs, grouping and units. Align mixed precision at the decimal separator without changing the values. Keep identifiers in reading order. Preserve filename extensions and the current and parent segments of long paths. Reserve monospace for code, key names and necessary identifiers.
- Test long translations, bidirectional text, Chinese punctuation, emoji, missing fonts and 200% text enlargement separately. On the web, use rem and unitless line height. Respect native text scaling. Allow labels and values to wrap. Automatic truncation alone cannot fix layout.

## geometry · Spacing, radii and density
[M] Fluent 2 uses 4 as the main spacing unit, with 2, 6 and 10 for fine adjustments. Common Windows 11 corner radii are 4px for persistent controls and row backgrounds, 8px for flyouts and dialogs, and 4px for tooltips. Platform control themes take precedence.
[D] Allow 6–8 between icon and text, 8–12 within control groups, 16–24 between sections and 16–32 for main page margins. Align outer boundaries and inner text columns to a shared baseline. Separate indicator bars from selection backgrounds so state changes leave text in place.
- Use square corners at adjoining surfaces, data regions and window edges. Small radii mark control boundaries. A page full of pills weakens the primary action. Avatars, status dots and switch thumbs can stay round.
- Try row heights of 32–36 for compact desktop layouts, 40–44 for regular layouts and 44–48 for touch-first layouts. Row height ≥ max(hit target, sum of measured line heights + vertical padding). Measure two-line descriptions, 200% scaling and menus separately.
- Try removing each divider in turn. Keep necessary strokes on controls that rely on outlines for recognition. Avoid stacked cards and shadows for repeated work rows.

## icons · Fluent System Icons style
- Prefer the project's existing Microsoft Fluent System Icons or platform SymbolIcon and FontIcon controls. Confirm the package version, font size, variant and license. If assets are missing, use original simple vectors on a shared grid or a text fallback. Avoid relying on private-use code points.
- Choose common logical sizes of 16/20/24 based on available assets. Use outlines by default and filled icons for the current item when helpful. Inspect strokes, openings, terminals and optical balance at small pixel sizes. Size the visual box and hit target separately.
- Give icon buttons accessible action names. Treat icons beside text as decorative. Distinguish logos, objects, actions and states. Convey alerts with shape and text. Prevent repeated announcements on labeled buttons.
- In RTL, mirror directional icons such as Back and Forward according to meaning. Decide separately for media playback, logos and code direction. Reserve colorful illustrations for the focal task in welcome or empty states. Prefer neutral icons in dense command areas.
- When graphics are needed, specify the canvas, geometric paths, light and dark boundaries, theme inversion and noise reduction. Avoid broad neon areas and unrelated decoration.
