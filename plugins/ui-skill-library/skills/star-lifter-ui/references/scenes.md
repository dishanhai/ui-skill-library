# Eight Star Lifter interface scenes

Use these class names and resources to find the GTSH implementation. For a standalone mockup, apply the composition principles directly. For existing features, follow the current registrations, layouts and synchronized data.

## 1. Splash animation · Cinematic Sci-Fi

**Guide the eye from deep space to the machine's identity, then to a working terminal.** Reveal the rings with light from the star's rim and keep the center dark. Show the corporate emblem, unfold the Project Star Harvester mark, then introduce the wordmark and self-test in sequence. Shrink the emblem into the terminal's identity bar so a single element connects the splash screen and workbench. Avoid peak stellar brightness as the wordmark appears.

For the main terminal entry point, see `StarLifterTerminalView` and `StellarBrandBoot`. Shorten the sequence for quick entry or reopening and keep Skip available. With reduced motion, use a static composition and a short fade-in in place of the camera move. If machine data is still pending after a skip, keep the waiting state visible.

## 2. Department emblem · Geometric Symbolism

**Keep the identity recognizable at nameplate size.** In the existing project, get artwork and names from `BrandRegistry`, `BrandClient` and `assets/gt_shanhai/branding/cosmos_union/brand_registry.json`. Distinguish the corporation, the Stellar Engineering Department (SED) and Project Star Harvester (SH). The main terminal splash screen uses the corporate and project marks. Include a department signature where the actual interface calls for it.

For a new emblem concept, reduce the central star, inclined ring arc and collection axis to geometric outlines. Use negative space to show crossings and occlusion. Test a small monochrome version before adding materials and animated outline strokes. Mark concepts as proposals. Scale existing emblems proportionally and preserve their clear space.

## 3. Startup self-test · Aerospace Diagnostics

**Show operators which check is running and where the result came from.** Use columns for module, check target and result. Once the controller wakes, reveal the checks for structure, four-ring topology, stellar observation, resonance and imaging in sequence. Pin the current item, de-emphasize completed checks and keep anomalies available for review. Use both text and shapes to distinguish pending, deferred, passed, blocked and fault states.

Get the timing from `StarLifterBootTimeline`. Verify results against `StarLifterBootLog`, `StellarBrandBoot` and the terminal snapshot. An unloaded chunk may justify a deferred state. Keep the result unknown when the snapshot is missing. Completion of the animation cannot establish that the structure has formed or that the machine is running.

## 4. Project Star Harvester recipes · Industrial Schematic

**Show the route materials take through collection and transport.** Draw four layers of collection rings outside the star. Use spokes, nodes and short arrows to connect the stellar surface, ring paths and output. Draw the near arcs solid and subdue the far arcs. Leave clear paths between nodes and material slots. The arrows should still show direction with the animated light trails paused.

In GTSH, look up `star_lifting` under `EngineeringRecipeTheme.HARVEST`, record `UUHI-STC-001`. Verify which recipes belong to the Guixu Star Harvesting Module. Keep the recipe record number separate from the main controller's equipment ID.

## 5. Stellar Deconstruction recipes · Scientific Visualization

**Show where material separates from a stellar layer and how it enters the confinement field.** Keep part of the stellar surface intact for reference. Expose boundaries at different depths with a wedge cutaway. Draw section lines, the magnetic confinement field and plasma transport paths separately. Put layer names outside the section and end each leader inside its layer. Without quantitative evidence, label the drawing as schematic and avoid inventing temperatures, thicknesses or proportions.

Look up `stellar_deconstruction` under `EngineeringRecipeTheme.DECONSTRUCTION`, record `UUHI-STC-014` for the Star Lifter main unit. Both recipe types share UI components including `EngineeringRecipeCard`. Reserve space for actual item slots, fluid slots, quantities and tooltips before cropping the illustration. Verify recipes, units and hit areas on the standard page and in full-screen preview. Hide the titles and check that outer-ring harvesting and the interior cutaway still distinguish the two pages.

## 6. Main terminal · Industrial HMI

**Read the operating state first, then decide whether an action is available.** On wide screens, consider the arrangement below. Take actual dimensions from `StellarWorkbenchLayout` and `StellarWorkbench`.

~~~text
 Machine identity     Operating status · Blocking reason     Window controls
 ───────────────────────────────────────────────────────────────────────────
 Navigation    │ Current page or model viewport │ Inspector
               │ Input → Process → Output       │ Parameter     Value   Unit
               │                                │ Selected part and reason
 ───────────────────────────────────────────────────────────────────────────
 Contextual feedback              Open inspector                  Start/Stop
~~~

On narrow screens, move the inspector into a drawer. Keep the primary action in the bottom bar and preserve the exit path and current selection. Share state between windowed and full-screen modes. Switching modes must never resend a command. Give immediate press feedback, show a pending state while awaiting acknowledgment, then show success or the reason for failure once the result arrives. Explain significant consequences before submission and offer Confirm and Cancel.

## 7. Megastructure observation · Cinematic Space Visualization

**Give the star and rings room while keeping recognizable points of reference for scale.** Use an oblique view to separate orbital layers. Let near structures cross the stellar surface and backlight the far contours. Collapse nonessential panels during observation, move tools to the edges and keep readings along the lower edge. When switching to a single ring, keep the stellar center or a neighboring node in view for reference.

See `StellarWorkbenchScene`, `ObservationLayout` and `StellarSceneGlass`. Use the same frame's visible region for camera framing, picking and leaders. Recalculate the viewport when a panel expands. Observation and selection must still work with motion paused. Previewing camera changes must leave the machine state intact.

## 8. Structural diagnostics · Technical HUD

**Help the operator connect an anomaly to a real part.** Start with the observation view and dim unrelated structures. Outline the selected ring segment and connect it to the inspector with a short leader. Order annotations by object, state, evidence and next step. When leaders collide, keep the current one and group the others in a selectable list. Avoid flashing the whole star to indicate a local fault.

Check the structural data in `StarLifterTerminalSync` against the current projection. If the fault data covers only the whole machine, show the machine-level cause. If it identifies only a ring, mark that ring. Never guess block coordinates for an unlocated fault. Check that text and model selections agree. Restore the previous camera angle and focus when returning to observation.
