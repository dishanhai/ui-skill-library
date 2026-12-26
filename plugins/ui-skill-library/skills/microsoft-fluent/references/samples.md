# Examples · Interpreting tasks and choosing deliverables

## patch · Examples with local constraints
- “Give the existing Electron input a Microsoft look. Change only state feedback.” ⇒ host + Fluent@feedback, Δ{hover,focus,busy}, K{layout,labels,submit,protocol}. Use a local contrasting ring, bottom border and busy indicator. Never invent events for missing state sources. Test Chinese IME candidate selection, rapid typing, focus and dark mode.
- “Use Windows 11 styling without transparency or blur.” ⇒ Windows@hierarchy + Solid@materials. Use a neutral window base, a slightly brighter work surface, small radii within rows, a selection bar and essential strokes. Keep system colors in high contrast. Verify that filters and translucent layers are absent and the task hierarchy remains clear.
- “Fix only the problem where title-bar search drags the window.” ⇒ Δ{hit mapping}, K{geometry,appearance,route}. Check the SDK, scaling and drag regions. Exclude search and button rectangles. Retest double-click, window dragging, text selection and movement across displays.
- “Create an Office-style illustration for settings.” ⇒ Deliver only the specified canvas and graphics. Avoid converting the entire app to a ribbon or adding fictional accounts. Use the image tools available in the current environment for delivery.
- “Call Microsoft Graph and keep the original UI.” ⇒ This is a data integration request. Leave visuals unchanged. Preserve that constraint even if the user explicitly names this skill.

## spec · Reusable engineering brief
```text
B ≔ task × host × surface × audience × evidence
P ≔ base + optionalModifier@layer
K ≔ mustPreserve + disallowedChanges
E ≔ width × height × DPI × input × locale × theme × contrast × motion
A ≔ trigger → guard → pending → outcome → recover
T ≔ initialState → interaction → expectedObservation
```
- “Restyle a file manager 1100 units wide in Fluent. The inspector must stay visible.” ⇒ Explorer + Windows, with commands near their objects. With package defaults, full expansion requires 1192, a shortfall of 92. A 48-wide rail leaves 660 for the main area and 320 for the inspector. If all columns must still coexist at 360, report the conflict and offer accessible local horizontal scrolling or a subpage. Never silently hide required information.
- “Keep existing server decisions on the industrial equipment operations page. On wide screens, put navigation on the left, the model in the center and the inspector on the right.” ⇒ Preserve the main object. Subscribe the UI only to existing state and operation IDs. Wait for acknowledgments of start/stop requests. Never invent progress for unknown outcomes. In small windows, move details to a subpage with a way back. Provide three sets of acceptance images covering normal width, minimum width and error/permission cases.
- “Keep the chat assistant’s brand color and voice control.” ⇒ Copilot@context + host@color. Put Send and Stop in the same position. Bind state and drafts to the conversation. Link citations back to sources and base tool cards on actual events. Test retries, stale responses, scrolling up through long content and IME input.

## prompt · Design prompts and sample review
Include the target product, task, viewport, subject, hierarchy, content density, type and color roles, constraints and states to show in design prompts. For interactive work, list invisible behaviors as separate verification items.
- Desktop example. “Design a Windows 11-style local file manager at 1440×900. Put a compact path and search area at the top, a navigation tree on the left, a continuous file list in the center and only the current file’s properties on the right. Use a light gray shell, a brighter content surface, controls with 4px corners and fine borders where necessary. Mark the current row with a background and a narrow accent bar. Leave the system button area clear. Use the supplied filenames and add no usage figures or status values.”
- Dark mode example. “Design a dark Fluent 2 task inspector. Make the page name, selected task and clear actions visible on the first screen. Use layered neutral grays, cool white body text and restrained silver-blue accents. Reserve amber for warnings. Display only real stage labels. Use indeterminate progress for unknown totals. Expand details to the right and keep the work surface free of full-screen blur.”
- Sample review. “P1. When the window narrows to 680, Save disappears from the toolbar and has no entry in More. Only the keyboard path remains, with no visible way to save. Reserve space for overflow and move commands in groups. Check widths of 679, 680 and 681 and enlarged fonts.” This is an illustrative scenario. Replace it with actual observations in a real review.
- Delivery contract ≔ explain provides principles and examples, spec gives structure and events, prompt supplies ready-to-use text, build/patch implements changes and runs regression checks, and audit ranks findings by evidence and impact.
