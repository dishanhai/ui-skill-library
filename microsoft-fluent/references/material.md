# Materials · Mica, Acrylic, Smoke and fallbacks

## choice · Start with lifetime and placement
[M] Windows 11 assigns the following roles to materials. Match each material to the surface's function.
|Placement and lifetime|Preferred material|Key behavior|
|---|---|---|
|Persistent backdrop of a top-level window|Mica|An opaque surface subtly tinted by the theme and desktop wallpaper. Windows underneath do not remain visible through it.|
|Tabbed title area and window base layer|Consider Mica Alt|Stronger tint and depth preserve the connection between the selected tab and its content.|
|Transient menu or flyout dismissed by tapping outside|Acrylic|Translucency, blur and tint keep text and boundaries discernible.|
|Background that needs to recede behind a modal|Smoke or host scrim|Reduces background distraction. Focus and input management enforce modality.|
|Text-heavy editors, lists and data tables|Content fill resource or solid surface|A stable reading background with visible essential dividers.|
- Use Mica once at the window base. Never stack Mica cards. The OS may switch to a neutral backdrop on focus loss or when Mica is unsupported. Avoid capturing the desktop every frame.
- API support alone does not establish suitability. Prefer default system control templates. Never add a second layer when a control already draws Acrylic or a scrim.
- Native material explicitly requested ⇒ first verify the host, OS, device, transparency settings and compositing support. On the web, describe only a visual approximation. If native rendering is unavailable, offer a solid alternative at the same level and explain the difference.

## resources · Native resources and drawing order
1. Check the OS, Windows App SDK, window type and existing resource dictionaries. The window backdrop sits behind all content. If an opaque page background lies above it, first check whether it hides the entire backdrop.
2. Prefer framework theme resources in WinUI. For example, consider LayerFillColorDefaultBrush for the content layer. Use transparency only to expose the intended surface underneath. Never reduce opacity on an entire parent container along with its text.
3. Keep standard control resources coordinated across normal, hover, pressed and disabled states. Remap custom colors through local resources. Update dynamically on theme changes and check menus, tooltips, dialogs and secondary windows.
4. Desktop and in-app Acrylic sample different regions. Choose according to actual API support. Prefer a stable background for persistent comparison panes. Never copy the screen or retrieve user wallpaper to stand in for system materials.
5. Match overlay stacking order to hit-test order. Translucent background ≠ click-through. Check window focus, display edges and DPI for separate floating windows. Release intermediate offscreen surfaces when animation ends.

## fallback · Fallback order
[D] OS high contrast or browser forced colors ⇒ honor system colors and essential borders first. Transparency off, battery saver, remote session, insufficient hardware or unavailable API ⇒ use the corresponding solid resources. Respect the user's system preferences.
- Mica → neutral window background for the current theme. Mica Alt → a more distinct neutral background with tab shapes and boundaries still visible. Acrylic → opaque overlay + necessary borders. Smoke → retain the host's modal scrim and inert background.
- Never claim desktop Mica on the web. Default to opaque. If explicitly requested and CSS backdrop-filter is supported, approximate background blur within a limited area of transient overlays. Implement the filter-free version first. Platforms vary in how they expose transparency preferences. Offer the product's existing off switch where needed.
- Reduced motion and disabled transparency are independent. Under reduced motion, remove travel or overshoot while retaining visual hierarchy. High contrast takes precedence over brand colors. Keep focus and selection shapes visible.
- Test sequence ≔ activate this window → bring another window forward → switch to dark mode → disable transparency → apply a contrast theme → restore. At each step record the actual surface type, text, dividers and focus. Use still screenshots only to assess visible differences.

## composite · Compositing and depth in light and dark themes
[M] Fluent 2 offers shadow levels from low to high. Web layouts often combine key and ambient shadows. On Windows, contour strokes can help define the contact edge.
[D] Use z0 window, z1 body, z2 interactive content, z3 overlay and z4 modal to describe relative depth. Avoid copying these numbers directly into CSS z-index. Start with surfaces and spacing. Reserve obvious elevation for surfaces that overlap other content.
- For ordinary source-over compositing on a simple opaque background, use C = α × F + (1−α) × B per channel in the actual working color space. Composite multiple layers from back to front. Blur, HDR, color management and images can affect results. Verify final pixels. Exclude textures and shadows when establishing text contrast.
- Recheck icons and text when hover overlays a selection highlight in dark mode. Define selected-hover explicitly if needed. Strokes are usually lighter on dark backgrounds and darker on light ones. Treat faint dividers as decorative only.
- Poor example ≔ heavy full-screen blur + glass on every row + glowing controls. Correction ≔ consistent base, legible primary content and limited translucency in popups. Test scrolling on low-end devices and at high zoom.
