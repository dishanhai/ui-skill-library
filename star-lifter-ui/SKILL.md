---
name: star-lifter-ui
description: "Design, implement or review GTSH Star Lifter UI, including the splash screen, emblems, self-test, main controls, observation, structural diagnostics and JEI recipe views for Project Star Harvester and Stellar Deconstruction. Also use when someone requests the Star Lifter UI style or wants to adapt it to another interface, prototype or mockup."
---

# Star Lifter UI

Show operators the scale of the megastructure, what the machine is doing and what they can do next on a single screen. Use the star and rings to convey scale, instruments to explain how the parts work together and controls that stay in place during operation.

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available alongside the scene checks below. Protect diagnostic cues and live values while simplifying ornament.

## Target surface

Find the actual viewport, input owner and operation before choosing instruments. For a JEI recipe, reserve ingredient slots, tooltip space and host navigation first. For an observation view, preserve the camera, picking and model silhouette. A compact HUD may need only one anchored instrument. Keep controls in reach when the GUI scale changes. In HTML previews, simulate the target bounds and input paths without adding a scrolling dashboard around the scene.

For a desktop monitor, borrow aligned measurements and clear fault states. Let the window own its menus, resizing and shortcuts. Check the smallest supported view, loss of data and return to the same object. Treat the wide terminal diagram as one scene example.

## Choose the scene first

Identify the main question the screen must answer. Read the relevant sections of [Composition and interaction for eight scenes](references/scenes.md). When scenes overlap, prioritize the current task. Give the model room during observation, highlight the affected part during diagnostics and keep status and actions in fixed positions during operation. Preserve the selected object and spatial orientation when switching views.

When adapting this style to another machine, retain the readout hierarchy, materials, annotations and spatial relationships. Redraw the subject, process and identifiers for the target machine. Use the four-ring topology, department identity and recipe records only where they match the machine's actual design. Make illustrative values in concept art distinguishable from measurements.

## Eight visual styles

| Style | Focus | Application in Star Lifter |
| --- | --- | --- |
| Hard Sci-Fi | Engineering realism | Build the composition around the harvesting mechanism. Incline the rings, show how they overlap in depth and include connectors and transfer nodes so operators can see how the megastructure works around the star. |
| Aerospace UI | Flight instruments | Give orbital paths and the model the same center and projection. Label major ticks with the quantity and unit, de-emphasize minor ticks and anchor guides to the corresponding structures. |
| FUI | Fictional user interface | Float tools near their targets or the viewport edge. Keep boundaries, focus and pressed states visible. Make static ticks easy to distinguish from interactive controls. |
| Industrial HMI | Human-machine interface | Keep operating status, reasons for blocking and start/stop controls in fixed positions. Arrange inputs, process and outputs in the direction of material flow. Distinguish expected readings from actual values. |
| Diegetic UI | In-world terminal | Make the screen feel like the machine's own terminal. Use verified sources for the corporate signature, Stellar Engineering Department name, project and equipment IDs. Each needs to appear only once to establish identity. |
| Glassmorphism | Translucent surfaces | Use local optical effects only where the renderer and theme support them. Otherwise use a solid tonal backing. Preserve contrast behind readings as the star moves. |
| Cosmic Sublime | Civilizational scale | Contrast a vast star with sparse, distant points of light and tiny engineering nodes. Leave deep space dark and give the outer rings room to extend. |
| Technical Illustration | Engineering diagrams | Explain the mechanism with section lines, orbital diagrams and leaders. Use solid lines for visible contours, dashed lines for hidden or projected geometry and separate arrows for flow. |

## Color and space

Follow the project's existing theme. In GTSH, use silver-blue and cold white for focus and instruments, restrained lavender for accents and amber only for warnings. Keep measured spectral colors distinct from UI roles. The following `EngineeringMarks` examples are optional starting points for standalone studies outside GTSH.

| Layer | Reference colors | Application |
| --- | --- | --- |
| Deep space and surfaces | `#080E17`, `#202B38` | Use for star fields, titanium-gray frames and readout backgrounds. Separate layers with opacity and fine edges. Avoid stacked glowing outlines. |
| Text and instruments | `#DCE6EF`, `#5AD7F5` | Use silvery white for body text and cool cyan for the current selection, measurement leaders and focus. |
| Heat sources and alerts | `#F1BE75`, `#F15B65` | Use warm gold for stellar energy flow. Reserve red for anomalies and pair it with an icon and a reason. Preserve actual spectral colors when they have physical meaning. |

Reserve an unobstructed model viewport and safe areas for text before placing local tools. Confine glow to the stellar surface, active nodes and energy flows. With blur, glow and motion disabled, luminance, outlines and text should still convey hierarchy and state.

## Seven approaches to typography

| Style | Application |
| --- | --- |
| Technical Typography | Preserve technical terms, equipment IDs, plus and minus signs, physical dimensions and letter case. IDs may use a monospaced face. Measure Chinese text using the actual glyphs. |
| Functional Typography | Lead with operating status and key readings, then available actions and constraints. Put secondary identity labels and supporting notes last. |
| Swiss Grid System | Align the identity bar, navigation, main view, inspector and action dock. Graphics can extend beyond the grid to convey scale. Keep text and hit areas within it. |
| Data-Dense Typography | Keep labels readable in compact rows and separate groups with space. On narrow screens, collapse secondary inspection details first. Preserve alerts, primary actions and the label and unit of each visible reading at every supported GUI scale. |
| Tabular Typography | Align parameters left and values right. Give units their own column. Align decimal separators without changing precision. For changing numbers, use tabular figures where supported and reserve space for the widest expected reading. Mark approximations with ≈ and make exact values available. Distinguish unknown values from zero. |
| Bilingual Typography | Lead with the active language. Use secondary English labels for institutions, titles and necessary technical abbreviations. Avoid repeating names in English interfaces. Omit secondary labels on narrow screens if needed. |
| Industrial Signage | Combine the emblem, organization name and ID into a stable nameplate. Label machine instance numbers, department codes and recipe record numbers separately. Never substitute one for another. |

Reuse `TerminalTypography.Role` for GTSH terminals. The standard preset uses 16 logical GUI units for titles, 12 for primary actions, 11 for body text, 20 for key values, 10 for labels and 12 for alerts. Choose the preset by viewport and respect slot height. Use the same metrics for wrapping, drawing and positioning. Let users expand long text. Never clip a critical number in a way that changes its apparent value.

## Checks before delivery

- Check composition, readings and states against the requested deliverable. For reviews, identify exactly what triggers an obstruction, misreading or unintended action. For a proposal-only request, stop at the proposal.
- Check the narrowest window, full screen, different GUI Scale settings, Simplified Chinese, Traditional Chinese, English, long values and the brightest stellar surface. Keyboard focus and pointer targets should identify the same control. States must be discernible through text or narration. Preserve all information with reduced motion.
- Before implementing in GTSH, verify the current code, language resources and SHBUI's UUK interfaces. Distinguish previews, pending synchronization, actual operating conditions and server acknowledgments. Follow the project workflow to capture the same scene before and after the change. Report what you verified.
