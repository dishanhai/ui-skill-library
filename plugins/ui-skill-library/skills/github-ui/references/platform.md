# Platform implementation and resource boundaries

## primer

> Check lockfiles, installed exports and component status first. Catalog entry ≠ available public API. Reuse host wrappers.

[G] [Component status](https://primer.style/product/getting-started/component-status/) distinguishes Experimental, Ready and Deprecated. The [product catalog](https://primer.style/product/) also lists internal components. A display name alone does not guarantee a public export in your project.

1. Locate the existing theme root, component library, icons, fonts and routes. Check declarations, lockfiles, resolved versions, exports and types for React, Rails, CSS and Primitives separately. Prefer existing wrappers. A working example alone cannot justify a deep import.
2. Primer installed ⇒ check the version's [theme setup](https://primer.style/product/getting-started/react/theming/), style imports, portal target and icon dependencies. Load the respective color, size and typography resources. Test development and production builds. Avoid nesting a different global theme for one page.
3. Component search terms ≔ page structure (PageLayout, PageHeader, NavList, UnderlineNav), actions (Button, ActionMenu, ActionList), forms (FormControl, TextInput, SelectPanel), feedback (Banner, Blankslate), records (Timeline, DataTable). Check availability first for internal entries such as Filter, ListView and MarkdownEditor. Import unavailable ⇒ compose existing forms, semantic lists and buttons.
4. Styling only ⇒ use local aliases for semantic roles and host controls. New dependencies must fit project tooling and scope. Visual alignment grants no permission to copy branding or account data or act on a repository.

## web

> Semantic elements → scoped theme → shrinkable columns → keyboard and Back. Treat user content as data. Apply identical preview and display rules.

- Establish document order before visual reordering. Label app and repository navigation separately. Give the main region one primary purpose. Support opening resource links in a new tab and use buttons for local actions. Keep checkboxes, labels and More independent of any row button. Row clicks must respect text selection, right-clicks and modifier keys.
- Grid columns ≔ intrinsic state width + `minmax(0,1fr)` title + intrinsic trailing width. Explicitly allow flexible children to shrink. Allow breaks in long paths and scroll code blocks locally. Match scroll padding to fixed toolbar space. Include only necessary scroll areas in the keyboard path.
- Scope styles to a local root and share its theme with portaled overlays. Avoid global overrides of body, svg, button or color mode for one component. Match the first-frame theme across server rendering and hydration. Key rows by record ID. Preserve the editor across language and theme changes.
- Render user input as text. Use the host sanitizer and URL scheme policy for rich content in preview and final display. Treat remote content solely as data. Keep existing authorization, concurrency and error handling for real actions. Test offline behavior, deep links, Back, repeated triggers and focus restoration first.

## native

> Keep host units, windows, shortcuts and Back. Share semantics, adapt layouts by platform and isolate window state.

- On desktop and mobile, use native units, font scaling, title bars, keyboard behavior and back gestures. Map GitHub hierarchy and action groups to native lists, toolbars, split views and dialogs. Respect window controls and safe areas. Omit browser chrome.
- Multiple desktop windows ⇒ scope workspace, branch, selection and focus to each window. Switching windows must preserve shortcut ownership. Support keyboard resizing of splitters and both mouse and keyboard menus. Constrain restored windows to actual screen bounds.
- Mobile list → details → Back ≡ query, selection and first visible row. Keep input and confirmation reachable above the virtual keyboard. Stack buttons for large text. Pair long-press menus with buttons and provide alternatives to swipes. Use platform announcements for status.
- Check narrow windows, touch, scaling, system contrast and reduced motion. Existing design system ⇒ adjust the mapping layer and avoid reskinning every page. Share semantics and data across platforms without assuming common physical pixels.

## game

> Start with the player's action, controls and GUI scale. Borrow Primer hierarchy inside the game surface. Keep the same constraints in a React prototype.

- Identify the screen the player returns to and the controls that must remain reachable. Keep the host's theme, bindings, localization and focus order. A browser demo can simulate the game viewport and inputs. Label simulated outcomes and record the scales used.
- Minecraft recipe picker ⇒ output slot + semibold name + subdued ingredient counts. Use the Issues state marker for a machine condition the host exposes, such as missing material. Distinguish focus, preview and the active recipe. Keep the machine's selection and confirmation rules. Skip repository tools, bulk selection and responsive page columns.
- Open from the machine → move focus between recipes → cancel → check that the prior recipe and trigger focus remain. Reopen and confirm once. Check that the intended slot receives the click at each scale and that the inventory underneath receives none. Verify real server changes only after acknowledgment.

## canvas

> Logical layout → consistent pixel rounding → inverse hit mapping. Intersect clips and route input to the top layer. Check scale, focus and narration.

For games and custom rendering, reuse the host control tree, theme, localization keys, keyboard and narration. Mapping ≔ navigation → host tabs, list → row layout, checkbox state → host selection model, overlay → highest interactive host layer. For visual changes only, preserve actions, protocols and data sources.

- Lay out in logical units before converting to physical pixels. Round both edges consistently and subtract to get width. Invert the same transform for pointer input, accounting for scroll and viewport offsets. Intersect clip rectangles with parent clips. Restore clipping, blending and depth state after drawing.
- Only the topmost interactive target receives a click. Block background input under dialogs and prevent release events from leaking through on close. Let the host manage drag capture and cancellation. Support the full task in keyboard order. Narrate object, action and state. Disclose missing narration APIs.
- Match texture icons to the pixel grid where possible. Check hairlines and glyphs at actual GUI scales. Wrap text using measured font widths. Render only visible rows and a small buffer in long lists. Test repeated toggles, multiple scales, long names, focus loss and pause/resume.

## scale

> Baseline on equal workloads → paginate or virtualize as needed → retest scrolling and input. Focused row ⇒ ¬ recycle. Anchor scroll by stable ID.

- Measure initial display, sustained scrolling, filter input and comment opening with the same records, grouping, device, window and fonts. Record slow frames and memory. Small mock datasets cannot establish large-list performance. Skip complex virtualization if the baseline suffices.
- Start with stable pagination or cursors. Virtualization required ⇒ key height caches by object, available width, font, language and expansion state. Compensate for prepends using the first visible ID and pixel offset. Never silently recycle focused rows or active editors.
- Expand large diffs by file on demand. Batch syntax highlighting and inline differences. Show plain text first and flag unloaded files. Discard stale computations on view change and copy from original content. Throttle log following in background tabs and catch up from the last confirmed cursor on return.
- Boundaries ≔ 0 / 1 / 50 / 1,800 rows, 100-character names, very long code, font substitution, mid-list insertion and rapid page switches. Compare equal workloads before and after. Report environment, repetitions and variation.
