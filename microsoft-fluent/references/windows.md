# Windows · Shell, navigation and window behavior

## frame · Title bar and non-client area
[M] The standard title bar supports system move, resize, restore, close and window management behaviors. For custom title areas, check how the target framework and version calculate drag regions.
[D] Layout sketch ≔ app mark / Back / tabs or file title | free drag area | optional global actions | system-reserved area. RTL layout, scaling and button widths affect logical start and end.
1. Native behavior suffices ⇒ keep the native title bar. Extension needed ⇒ use the host's TitleBar, AppWindowTitleBar or equivalent. Preserve the system menu, title, activation state, double-click behavior, snapping and accessible name.
2. Read the actual left and right insets. Drag region ≔ available title area ∖ union(caption buttons, Back, search, menus, tabs, scrolling areas, interactive controls). Making the whole title layer draggable intercepts presses, text selection and drag-and-drop.
3. Windows App SDK versions may handle interactive regions differently by default. Check the installed version and prefer built-in behavior. When calculating rectangles manually, use one coordinate space. Distinguish XAML effective pixels from physical pixels required by the API. Recalculate on load and when DPI, window size, title text or visible actions change.
4. Long title ⇒ collapse secondary commands first, reduce search to a named control and retain a recognizable filename and unsaved marker. Prevent overlap among caption buttons, search and title text. Preserve drag space when height is tight.
5. De-emphasize the shell on focus loss while keeping unsaved, offline and error states accurate. Test maximize, restore, moving between displays at 100%→150%, mouse dragging, touch, the window system menu and screen readers.

## nav · NavigationView and paths
- [M] Windows NavigationView in automatic mode uses LeftMinimal, LeftCompact and an expanded left pane. A typical medium range is 641–1007 effective pixels, with expansion possible at ≥1008. Controls may have custom thresholds. An explicit PaneDisplayMode takes precedence.
- [D] Use navigation for primary destinations only. Top navigation suits a few flat sections. Use trees or breadcrumbs for deep directories and tabs for mutually exclusive views within a page. Commands cannot represent the current page.
- Active item ≔ subtle background + narrow accent bar + accessible current location. hover ≠ selected ≠ keyboard focus. In collapsed mode, use recognizable icons with names available via keyboard and touch. Avoid a second indicator when the component supplies one.
- Preserve selection and the set of expanded tree nodes when collapsing the pane. Show the current location even when its destination moves into overflow. Use one routing state for page changes and history navigation. Avoid updating selected and then triggering navigation a second time.
- Back closes the topmost transient layer first, then handles child routes and guards unsaved edits. In a browser, avoid intercepting all system Back actions. Label global search and filtering within the current scope differently.
- In deep breadcrumbs, keep the current location and nearest parent visible. Intermediate items may move into a menu. Style a non-navigable final segment as plain text. The sidebar and breadcrumbs must agree on the path.

## tabs · Multiple documents and windows
- Tab ≔ object identity + readable title + unsaved/failure indicator + way to close. Keep meaningful suffixes in long titles and distinguish duplicate names by parent path. Show pin, detach and reorder only when supported.
- Follow host shortcuts for creating, closing and moving tabs. Offer visible menu alternatives. When the active tab closes, focus an adjacent tab. Follow product behavior for the last tab, either returning to the start page or closing the window. Handle unsaved changes first.
- Manage state per window. Each window owns its focus, selection, scroll position and active dialogs. Synchronize shared domain data across windows by version. Apply theme changes to every root and overlay.
- Separate tab dragging from title-bar window dragging. Move windows back into a visible work area when a monitor disconnects. Avoid basing layout on full physical display dimensions.
