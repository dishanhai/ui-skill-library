# Platform · Adapt to the existing stack

## web · Web / Electron / React / Vue
- Inspect theme entry points, overlay roots, state store, keyboard policy and component library. Use one token source and the existing package manager. Keep routing, network layer, bundler and framework intact for style changes.
- Existing MUI / Angular Material / Web Components ⇒ verify theme slots against the installed version. A Material name cannot guarantee all M3 components. Use public theme APIs before local component overrides.
- Plain web ⇒ scope generated .gu variables to a named workspace. Sync theme/computed variables to portal roots. Use auto for system dark mode and prioritize manual choice. Derive local values with CSS custom properties. Keep :root clean. Sample CSS provides tokens without a global reset.
- Use native main/nav/aside, button, form, details and dialog elements in document areas. Use logical properties, container queries, :focus-visible and prefers-reduced-motion. Fall back to normal flow for unsupported features.
- Key components by entity ID. Clean up requests on lifecycle changes. Bind callbacks to operation identity. Preserve IME, caret, selection and scroll. Keep live regions smaller than the full conversation.
- In Electron preserve window drag regions, native shortcuts and accessible title bars. Exclude interactive areas from dragging. Test WebView system fonts, zoom and IME. Keep real accounts and credentials out of static prototypes.

## compose · Android / Jetpack Compose
- Check APIs supported by Gradle/BOM, Material3 and adaptive dependencies. Use only components available in the target version. Follow project rules for experimental APIs or theme stable controls.
- Centralize colorScheme, typography and shapes in MaterialTheme. On API 31+ use dynamicLightColorScheme / dynamicDarkColorScheme where permitted. Otherwise pair static light and dark schemes. Test fixed brand colors in both.
- Use actual window size classes. Choose navigation and list-detail layouts by available space. Assign one owner each to Scaffold content padding, system bar insets and IME insets. Avoid double-counting safe areas.
- Hoist state to the appropriate scope. Keep rememberSaveable for small saveable UI state. Manage long tasks, domain data and persistent drafts through the app architecture. Give LazyColumn stable keys and restore focus on return.
- Use dp for layout and sp for type. Allow long labels to grow in height and scale fonts. Decorative icons can have null contentDescription. Name independent actions with localized strings. When merging switch row semantics, prevent duplicate announcements from two targets.
- Separate spatial morphs from color changes. Honor system animation scale. Test actual Back behavior, TalkBack, hardware keyboard, rotation, split screen and process restoration as applicable.

## flutter · Flutter
- Check SDK and project ThemeData. Use colorScheme, textTheme, component themes and ThemeExtension as needed. Derive light and dark from one brand seed if suitable. Verify matching on roles after color overrides.
- Use LayoutBuilder constraints to choose NavigationBar, Rail or Drawer. Measure parent containers for nested views. Account for SafeArea, keyboard viewInsets and Scaffold resizing once.
- Bind stable Key values to list items. Reuse and dispose editing, focus and scroll controllers within the owner's lifecycle. Check lifecycle and operation identity before applying async results.
- Prefer Material semantics, ripples and touch sizing. Pair custom painting with Semantics, Focus and Shortcuts/Actions. Respect text scaling and reduced motion. Verify Material theme compatibility with system navigation.

## canvas · Native desktop and custom UI
- In WinUI, Qt, SwiftUI or games reuse native lifecycles, controls and input. Map Google roles to host resources, brushes, materials and states. Size controls in logical units using host metrics, measured glyphs and input needs. Treat CSS dimensions as web examples. For an HTML prototype reproduce the target interaction and scaling.
- Three coordinate spaces ≔ logical layout, rendered pixels, pointer position. Share a transform and inverse. Intersect parent clipping with child hit regions. Check through scrolling, zoom and animation.
- Invalidate glyph caches by font, size, scale and language. Separate static backgrounds from dynamic content. Avoid rebuilding paths or measuring full text per frame. Cut decorative sampling first to meet the measured frame budget.
- Read existing server or app data for layout. Never interpolate fake states, progress or confirmations. Separate motion clocks from business updates. Disclose missing host screen reader bridges and avoid unsupported accessibility claims.
