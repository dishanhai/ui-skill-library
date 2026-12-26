# Layout · Responsive decisions

## fit · Measure available space first
Let W,H be usable logical dimensions of the current window or embedded container. Subtract safe areas, soft keyboards and fixed host regions only where the system has yet to account for them.
- [D] Side by side ⇔ W ≥ Σ minimum usable column widths + Σ gaps + outer margins ∧ H fits core actions. Derive minima from the longest essential text, hit targets, type scale and content. Measure before choosing thresholds.
- Example ≔ 248 navigation + 560 task area + 320 inspector + 2×16 gaps + 2×24 margins = 1208 CSS px. At 1120 an 80 rail reduces the need to 1040. Below 1040 move the inspector to a subpage or overlay. If the task still lacks space, reflow into one column and release the 560 minimum.
- [G] Common Android width thresholds are 600/840/1200/1600 dp. Compact height is <480dp. Use the project's available window class API. Measure web containers separately. Treat thresholds as candidates and verify how many panes actually fit.
- Keep one state machine across breakpoints. Change only how state is presented. Avoid flicker during drag resizing and feedback loops between container measurements and display mode.
- Narrow and short pages or menus ⇒ allow vertical scrolling, move secondary footer items to a menu and keep key actions reachable. Give nested scrolling visible boundaries and exits. Cap reading width on wide screens. Use extra space for context or margins.

## nav · Navigation and detail
- Few peer destinations ⇒ compact bottom bar or wide-screen rail. Deep hierarchy and long names ⇒ drawer/sidebar. Linear flow ⇒ Back and step status. Avoid duplicate navigation at the same level.
- selection ≠ focus ≠ hover ≠ expanded. Mark the current destination semantically. Tabs switch local panels, filters change collections and buttons act. Give each its own keyboard model.
- List → detail preserves selected ID, sort, filters and anchor. Use side-by-side panes when wide and single-page navigation with Back when narrow. Preserve drafts while shrinking. Removed item ⇒ restore a neighbor or parent heading.
- Keep a persistent inspector nonmodal with a path to the main surface. If it covers most of the work area, use an explicit modal or full page. Restore the trigger on drawer close. Each Esc exits only the top layer.
- Keep page title, search scope and inspector title on the same object. While switching, prevent stale details from appearing under a new identity.

## viewport · Fixed regions and input methods
- On the web use minmax(0,1fr), min-inline-size:0 and max-inline-size:100%. Allow wrapping in flex columns. Use the actual viewport with a fallback for 100dvh. Limit horizontal scrolling to local charts, code, tables and similar content.
- Let the bottom editor grow with content. Reserve room for the last item through normal flow or synchronized height measurements. Set scroll-padding. Keep fixed headers and footers clear of focus, the last line and errors.
- On mobile check virtual keyboards, gesture areas, landscape and collapsing browser bars. Preserve page state through keyboard height changes. Provide keyboard and reset options for draggable splitters.
- In games/canvas use logical GUI dimensions, a shared coordinate system for hits and clipping, and measured text widths. Preserve business logic, networking and refresh rate.
- For compact game menus at ≤480×270 logical units try a single column or drawer. At 320×240 retain title, status, primary action and Back. Make secondary items scrollable.
- For a live HUD, reserve the play area and input zones first. Keep essential readings visible without scrolling. Move secondary details to the pause menu if available. Test simultaneous inputs, release and cancellation at each UI scale.
- Test both sides of each breakpoint independent of device models. Add short heights, larger text, doubled line counts, RTL and slow fonts.
