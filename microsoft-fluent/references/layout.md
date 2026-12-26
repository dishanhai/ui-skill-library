# Layout · Measurement, columns and DPI

## fit · Calculate how many panes fit
[D] W,H are the logical dimensions available after the host subtracts safe areas, non-client regions and other unusable space. Account for app margins separately. First ask which objects the user needs to see now. Raise the priority of the right inspector if it contains required inputs.
```text
N ≔ nav.width   C ≔ main.minWidth   D ≔ inspector.width
M ≔ marginEach   G ≔ gap   n ≔ number of visible panes
fits ⇔ W ≥ 2M + N + C + D + (n−1)G ∧ heightOK
C_actual ≔ W − 2M − N − D − (n−1)G
```
- scripts/layout.py uses the shell values in assets/theme.json to suggest layouts. The default prioritizes details and tries expanded navigation with details → icon rail with details → expanded navigation without details → rail without details → single-page reflow. --priority nav keeps expanded navigation first. Use hidden when details are unnecessary. The script checks horizontal fit only. Test H, fonts, long labels and real controls separately.
- The full-width default example needs 240+560+320+24+48=1192. A rail alongside details needs 1000. At 1100, the main pane gets 660. At 360, collapse navigation and move details to a subpage. With 12 on each side, the main pane gets 336 and the layout reports reflow. These values are adjustable. NavigationView has its own official thresholds.
- If a control's minimum width exceeds a single column, first wrap text, move secondary fields to a new line, collapse actions or allow local scrolling. When required details become a subpage, provide a way back. Never rely solely on CSS to hide an entry point.
- Include host panels in container measurements. Measure the window or sidebar interior directly instead of using screen resolution. Avoid feedback loops where a responsive mode alters its own measurement and repeatedly switches back. Bound splitter dragging and provide keyboard controls and a way to restore defaults.

## reflow · What to preserve across breakpoints
- State vector ≔ route + objectId + selection + anchor + sort + filters + draft + focusIntent. Resizing changes only how state appears. If the focused control disappears, focus an equivalent entry point or parent heading unless the user has already moved focus.
- In a crowded header, collapse infrequent commands first, hide supporting descriptions next, reduce search to an entry point and split commands over two rows if necessary. In the body, wrap metadata first. Preserve status and object identity. Keep the primary action and Back reachable.
- In short windows, shrink welcome areas and whitespace. Keep top and bottom overlay buttons visible and scroll the body independently. Reserve measured space for fixed command and input bars. Custom-drawn terminals below 480×270 can use one column or pagination. Preserve the primary action, status and return path.
- On the web, give shrinkable columns min-width:0 or minmax(0,1fr). Let long IDs wrap and scroll code, two-dimensional tables and canvases locally. Avoid nested scrolling on the same axis when the host already scrolls.
- Simultaneous access to the auxiliary area ⇒ non-modal side-by-side panes. Temporary replacement of the work surface ⇒ overlay or details page. Decide how to close and restore focus before moving content into an overlay. After returning in a narrow window, check the previous item, scroll position and draft.

## dpi · Multiple displays and scaling
- Label epx / DIP, physical pixels, CSS px and logical game pixels separately. Convert at API boundaries. Never multiply scale again for controls that scale natively. Apply the usual s=DPI/96 only at boundaries known to need that conversion.
- Map the left and right edges of a logical rectangle to physical coordinates separately. Compute width from their difference. Round shared edges consistently. Use the same transform chain for clipping, drawing, non-client drag regions and hit testing.
- When moving between displays, refresh the monitor work area, scale, title insets and text measurements. Include font, language, scale and available width in cache keys. Keep tooltips on the target display.
- Test display scaling at 100/125/150/200%, in-app font sizes, 200% web text and 400% browser zoom in turn. Check 1px dividers, cursors, icons, scrollbars, pointer hit testing and IME candidate placement. Enlarging a screenshot alone is insufficient.
