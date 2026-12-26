# Color roles and themes

## roles

> Surface × foreground × boundary × state → semantic color. Component tokens ≻ functional roles ≻ base scales. Focus ≠ selection.

[G] [Color usage](https://primer.style/product/getting-started/foundations/color-usage/) separates foreground, background, and border roles. Pair strong backgrounds with onEmphasis. For component states, check component variables first, then functional roles. Use base scales to construct themes. [Token names](https://primer.style/product/primitives/token-names/)

- Page ≔ default background + default foreground. Use muted backgrounds for repository headers, table headers, code blocks, or secondary tool areas. Use default or subtler row separators. Test fields that rely on their boundaries for identification separately. Give overlays their own background, border, and shadow. Dark-mode overlays may be darker.
- Current navigation item ≔ semibold text + a short, thin underline or side rule, optionally with a faint fill. Reserve coral for orientation. Focus rings, selection, and errors can coexist. On hover, change the local background or link underline without moving text.
- Use accent for links and underline them as context requires. Title links may use body text color at rest if structure makes them recognizable. Reserve primary green buttons for actions that advance the task, following existing product theme rules where specified. Distinguish disabled from low priority. Keep supporting text legible.
- Remove color and check that selected rows, open items, errors, links, and the current page remain identifiable. Define color values by role and avoid inline hex sets on every row.

## pairs

> 11.10.1 light/dark · background ffffff/0d1117, text 1f2328/f0f6fc, link 0969da/4493f8. Retest on background changes. Expand this section for full values.

[G] The [Primer color table](https://primer.style/product/primitives/color/) reflects the site's current theme. The light / dark values below resolve `dist/css/functional/themes/{light,dark}.css` from [@primer/primitives 11.10.1](https://github.com/primer/primitives/blob/e484b61007d251589f298829ab5a817707023072/package.json). Variable prefix `--` and hex prefix `#` are omitted. Use these for checks or dependency-free adaptations. Another version installed ⇒ use that version.

|Role|light|dark|
|---|---|---|
|bgColor-default|ffffff|0d1117|
|bgColor-muted|f6f8fa|151b23|
|bgColor-inset|f6f8fa|010409|
|overlay-bgColor|ffffff|010409|
|borderColor-default|d1d9e0|3d444d|
|fgColor-default|1f2328|f0f6fc|
|fgColor-muted|59636e|9198a1|
|fgColor-accent|0969da|4493f8|
|fgColor-success|1a7f37|3fb950|
|fgColor-attention|9a6700|d29922|
|fgColor-danger|d1242f|f85149|
|fgColor-done|8250df|ab7df8|
|underlineNav-borderColor-active|fd8c73|f78166|
|control-bgColor-rest|f6f8fa|212830|
|control-bgColor-hover|eff2f5|262c36|
|control-bgColor-active|e6eaef|2a313c|
|button-primary-bgColor-rest|1f883d|238636|
|button-primary-bgColor-hover|1c8139|29903b|
|button-primary-bgColor-active|197935|2e9a40|

Contrast depends on the pairing. Dark-mode danger is legible on the default background and measures ≈4.44∶1 on 212830. White on 29903b measures ≈4.08∶1. The example adapts dark primary buttons locally with 1f7c33 on hover and 196c2c on press, and places important statuses on the body background. If exact original values are required, preserve them and report suitability. No color alone guarantees a pass.

## states

> Object × actual state → shape + text + color. Closed ≠ failed, queued ≠ merged, paused ≠ waiting.

A hue can convey different facts. Identify the object before choosing a role. Start with these mappings and defer to actual state enums and host icons.

|Object|Mapping|Common misinterpretation|
|---|---|---|
|Issue|Open green dot, completed purple check, not planned neutral slash|An issue can close as not planned. Avoid treating every closure as a failure|
|PR|Open green branch, draft gray dashed line, merged purple merge icon, closed unmerged red branch|Show approval, passing checks, queueing, and actual merge separately|
|Run|Waiting clock, running progress arc, success check, failure cross, canceled prohibition sign, skipped skip icon|Paused ≠ queued. A downstream job left unrun by an upstream failure adds no second failure|
|Diff|Addition pale green + plus sign, deletion pale red + minus sign, changed words darker|Preserve addition and deletion prefixes under selection and search highlights|
|Task panel|Running accent + action, paused attention + two vertical bars, failed danger + cause, skipped muted + reason|Sending a command does not confirm a state change|

Choose one primary status per row. Show lock, unread state, comment count, and permissions independently. Avoid making one red dot stand for several causes. Keep running states recognizable with animation disabled. Test light, dark, grayscale, and forced colors.

## themes

> User choice ≻ host ≻ system. Theme switch ≡ geometry and focus. Check overlays, selection, code, and forced colors.

- Theme input ≔ explicit user choice ≻ current host theme ≻ system preference ≻ local default. Switch role mappings, ≡ dimensions, scroll position, focus, and selection. Follow system changes only in automatic mode. Limit a preview to its root and the overlays it owns.
- Preserve existing light, dark, dimmed, high-contrast, and color vision accessibility themes. Keep system forced-color mapping enabled globally. Let icons inherit text color and use actual outlines for borders and focus. Supplement charts with textures, line styles, and text. Recompute custom label text colors against the actual fill or fall back to neutral text + a color dot.
- Set root theme attributes before the first frame to prevent bright flashes. Check native inputs, scrollbars, selection, code highlighting, image transparency, cross-root overlays, shadows, and backdrops. Composite translucent colors before measuring contrast. Avoid global transitions on every property during theme changes.
- The example `assets/theme.css` uses `data-ghui="light"` or `"dark"`. Local `--gh-*` aliases are independent of Primer. Use `--gh-line` for separators and `--gh-edge` for essential outlines. With no arguments, `scripts/contrast.py` checks only its two built-in solid palettes and declared pairs. With arguments, it reports the ratio and thresholds. Exit 0 indicates only that calculation succeeded.
