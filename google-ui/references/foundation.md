# Foundation · Color, type, shape and space

## color · Theme roles
[G] Choose semantic roles before assigning colors to controls. Derive coordinated light and dark dynamic schemes from one source. Pair foregrounds with corresponding backgrounds.
[D] Map existing project tokens to the table. Use assets/theme.json only without an existing system. Give each key one purpose.

|Use|Local key|Approximate Material role|Key relationship|
|---|---|---|---|
|Environment, work surface, section, overlay|canvas / sheet / low / high|surface / surfaceContainer family|Set tone by grouping and overlap, independent of DOM depth|
|Headings, body, supporting text|ink / sub|onSurface / onSurfaceVariant|Keep secondary text readable|
|Decorative divider, essential outline|line / edge|outlineVariant / outline|line alone cannot define a control boundary|
|Primary action|primary / on-primary|primary / onPrimary|Pair filled buttons with matching text. Use primary on neutral for text buttons|
|Current item|accent / on-accent|secondaryContainer / onSecondaryContainer|Add a check, icon or position marker|
|Secondary theme|support / on-support|tertiaryContainer / onTertiaryContainer|Reserve for a distinct meaning|
|Destructive actions, errors|danger / on-danger, danger-soft / on-danger-soft|error / onError, errorContainer / onErrorContainer|Show cause and remedy|
|Brief messages|inverse / on-inverse / inverse-action|inverseSurface / inverseOnSurface / inversePrimary|Avoid IME and fixed actions|
|Decoration|signal-a/b/c|custom|Keep readability, focus, progress and alerts independent of these colors|

- Light ⇒ white work surface on a pale background. Dark ⇒ slightly brighter work surface on dark neutral. Switch system controls, icons, code, selection, overlays and native scrollbars together.
- Use focus on neutral surfaces. On color use contrasting inner and outer rings or a solid gap. Verify actual adjacent colors. Use success for confirmed outcomes alongside text.
- Nonuniform background ⇒ check the worst point beneath actual text. Measure final rendered pixels for transparency. Raw foreground colors alone give invalid ratios. Keep gradients readable at every keyframe.
- Forced colors ⇒ let system colors take over. Add solid boundaries, checks and focus outlines. Keep hierarchy recognizable without shadows.
- Partial theme authorization ⇒ leave other schemes unchanged and check shared token effects. If dynamic color conflicts with explicit brand limits, preserve those limits and offer a static fallback.

## type · Typography and localization
[G] Assign display / headline / title / body / label by task. Vary weight and roundness to suit tone while keeping glyphs stable.
[D] Each typePx entry in assets/theme.json is [size, line height, weight]. For web convert to rem and unitless line height using a 16px root reference. Leave the actual root size adjustable.
- Start with 3–5 roles per page. Use display for welcomes/key figures, headline for page names, section for modules, title/label for rows, body for reading, row for dense lines and meta for secondary details. Emphasize body text with weight. Avoid coloring entire paragraphs with brand hues.
- Latin references include Google Sans Flex / Google Sans / Roboto. Prefer installed, licensed project fonts. For Simplified Chinese try PingFang SC, Microsoft YaHei, Noto Sans CJK SC and system sans-serif. Match Traditional Chinese to TC/HK by region. Prefer project monospace for code. Prevent exposed icon names on font failure.
- Try 15–17px body text with 1.5–1.75 line height. For reading start with 32–44 full-width or 55–80 Latin characters per line. Avoid Latin all-caps tracking in CJK. Check line-edge punctuation, long numbers, mixed scripts, emoji and vertical clipping.
- Prefer tabular digits and aligned decimals in numeric columns. Associate units with values. Keep units and actions stable during updates. Without variable axes choose available weights. Avoid synthetic bold and constant reflow.
- Test 30% expansion and real long translations. Allow key buttons two lines or their own row. Use start/end and language direction for RTL. Apply bidi isolation to paths, emails, code and IDs.

## shape · Shape and spatial hierarchy
[D] Use 4 as the base interval and 8 for repetition. Try 8–12 between icon and text, 12–16 within rows and 20–32 between modules. Adjust together for density, allowing optical corrections.
- Shape roles ≔ tight joins 4, inner controls 8–12, standard surfaces 16, full work surfaces 16–24, dialogs ≈28, single actions or active indicators optionally fully rounded. Avoid individual pills for table rows, long text and every label.
- For concentric nesting start with r_inner ≈ max(0, r_outer−inset), then adjust for boundaries and touch. Round outer edges more than inner seams. Enable overflow clip only for actual clipping needs.
- Hierarchy ≔ whitespace → surface tone → required outline → short shadow. Reserve strong shadows for popups, drags and temporary overlays. Avoid full-screen frost, repeated glows and broad background gradients in everyday content.
- Diagnose spacing ≔ remove outlines and shadows temporarily. If grouping vanishes, fix alignment, spacing and shared surfaces first. If focus or clickability disappears, restore essential outlines and text cues.

## density · Density and reading order
- Reading favors line length, stable width and paragraph spacing. Scanning favors shared baselines, row height, key columns and alignment. Touch favors reachable hit areas. Visuals may be smaller.
- Measure real text. Repeated row height ≥ max(hit area height, sum of line heights + vertical padding). For higher density trim redundant surfaces and inter-row space first. Preserve glyph room and separate hit areas.
- First-view recognition ≔ location → current object/state → next step. On browsing pages let content lead. Independent objects may have local actions. Avoid rows of competing filled primary buttons.
- Keep meaning consistent down each column. Hold time, status and action columns stable on hover. Reserve space for temporary actions or overlay nonessential content.
