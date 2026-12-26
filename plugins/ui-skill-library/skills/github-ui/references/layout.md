# Layout and navigation

## shell

> Global path → object navigation → local tools → workspace. Default ≤1280px. Allow extra width for diffs and boards.

[G] [Primer layout](https://primer.style/product/getting-started/foundations/layout/) distinguishes the app header, content area and panes. Standard pages often cap width at 1280px including padding. Use one column below 768px, up to two from 768px and optionally three from 1400px. Content padding is typically 16px from small through large and may reach 24px from 1280px. Pane padding is 16px. The app header scrolls away.

Design outward from the object. Global ≔ collapsible menu + ownership path + search + a few personal shortcuts. Local ≔ repository navigation + object title, visibility and actions. Workspace ≔ local filters + content + optional properties. Existing shell ⇒ preserve it and add only missing layers.

- In tools, show real data in the first viewport. Align the header with the content edge. Separate regions with thin rules on a shared background. Repository overviews can put About on the right, settings pages can put navigation on the left, and wide diffs and boards can exceed the cap.
- Show the object path once per page. For long titles, move actions down and keep the number beside the title. Local filters may stick. Account for stacked sticky heights so keyboard jumps leave headings, matching rows and focus visible.

## nav

> Links for destinations, tabs for panels, segments for modes, buttons for commands. Back ≡ query + row ID + focus.

[G] [UnderlineNav](https://primer.style/product/components/underline-nav/) links peers with consistent leading icons. [Navigation principles](https://primer.style/product/ui-patterns/navigation/) call for clear location cues and a route from child pages to their parent.

- New destination ⇒ real link, copyable URL, Back/Forward and current-page marker. Swap panels in place ⇒ tab keyboard model. Change modes in one view ⇒ segmented control. Invoke a command ⇒ button. Choose semantics by behavior even if controls look alike.
- Horizontal item ≈ 16px icon + name + optional muted count. Mark the active item with semibold text and a 2px underline. Tint only the hovered item. Move infrequent items into More first and mark the active item there, or use a scrollable strip that keeps it visible.
- Group vertical navigation by task. Indent only one real level of children. On long paths, keep root and current object, with an expandable middle. Hide breadcrumb separators from screen readers.
- Back ≔ scope + query + sort + page or cursor + row ID + focus. Stale position after refresh ⇒ original row first, then a neighbor in the same group, then the results heading.

## split

> Content width minus fixed tools ≥ sum of column minimums + gaps ⇒ side by side. Collapse lower-priority panes first.

Available width W ≔ container content-box width − fixed tool columns inside it. The content box already excludes padding. Fit test ≔ W ≥ left minimum + usable main minimum + right minimum + sum of actual gaps. Count absent panes as 0. Measure minimums with long content first. When host sidebars affect space, use container width.

- Example ≈ tree 240 + gap 24 + body 560 + gap 24 + properties 280 = 1128. W=1100 ⇒ move properties after the body or open them from a summary. W=800 ⇒ move the tree into a drawer. Selecting files ⇒ prioritize the tree. Reading comments ⇒ prioritize the body.
- Support keyboard resizing, minimums, maximums and reset on splitters. Clamp widths as windows shrink and restore preferences as space returns. While scrolling one region, avoid wheel contention between the page and both panes.
- Mount one interactive copy per object. Switching between drawer and persistent pane ≡ tree expansion, query and selected path. Follow the focused element if it survives, otherwise focus the new trigger. Resize back and forth by 1px across the breakpoint to check for oscillation.

## narrow

> Wrap → group infrequent actions → stack trailing columns → collapse side panes. At 320px, check primary action, Back and long names.

[G] [Primer responsive design](https://primer.style/product/getting-started/foundations/responsive/) considers 320px width, 256px height, zoom and input preferences. Adapt in this order as space shrinks.

1. Let search and titles shrink or wrap first. Give flexible children a minimum width that permits shrinking. Keep icons and short states visible. Move actions down. Never hide overflow by clipping the whole page horizontally.
2. Group related infrequent actions in a named More menu. Keep the primary action, selected count and exit visible. Move trailing metadata to line two and open right-hand properties from a summary. Closing a drawer returns to the original row.
3. Wide table read by object ⇒ use rows with field names. Two-dimensional comparison required ⇒ scroll locally and retain headers. Allow copying or wrapping code and long hashes. Make scroll areas focusable. Expose full row titles beyond hover.
4. Account for virtual keyboards, browser chrome and bottom safe areas. Cap overlay height, scroll the body and keep input and Cancel reachable. Check 320px width, long Chinese text, 200% text size, short landscape screens and current focus. Record device and simulated viewport results separately.

## density

> Full rows in view ≔ floor(available list height ÷ measured row height). Trim secondary details first. Check hit areas separately.

[G] [Size tokens](https://primer.style/product/primitives/size/) at a 16px root font give control sizes of 24 / 28 / 32 / 40 / 48px. Medium spacing is 8 and normal horizontal padding is 12 per side. These are visible dimensions. Check touch targets separately.

- Compact directory ≈ 32–40px per single line. Two-line issue ≈ 12 top + 22 title + 2 gap + 18 metadata + 12 bottom. Grow for wrapping without clipping avatars or buttons. For touch, increase space inside rows first.
- Spacing ≈ 4–8 from icon to text, 8 between related actions, 12–16 within blocks, 24–32 between sections. Share a column grid between headers and rows. Align states, titles and numbers vertically. Check nested containers for redundant borders and padding.
- Full rows in view ≈ available list height divided by measured row height, rounded down. Move secondary metadata first, then adjust spacing. Preserve text size and focus rings. Test 0, 1, 2 and many rows plus an error message inserted mid-list.
