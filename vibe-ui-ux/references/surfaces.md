# Choosing a layout for the target

Name the action in one sentence. For example, “While steering with both thumbs, the driver needs to spot low fuel and reach the pits.” Mark what must stay visible and which inputs are occupied. Choose one surface per interaction, then the relevant inputs below. A menu over a race has a different focus owner from the live HUD. Keep them separate even if both share a theme.

Preserve explicit requirements and the host's existing behavior. A style can supply type hierarchy, value contrast, icon weight, spacing rhythm and feedback. Before reusing a specimen's structure, name the user action served by each region. Remove unrequested navigation bars, marketing headers, metric cards and sidebars that have no such action. If a monochrome sketch still looks like an unrelated dashboard, redraw it around the action before polishing.

For layout choices, pair the host with the dominant user task. The same collection can call for a gallery, a comparison or a queue of failures. Use the task section when supplied or read `vibe-ui-ux` guide `tasks`. For unnecessary repetition and alternate layouts, see `patterns`.

## unknown

Check the active screen, parent window, nearby controls, bindings and project dependencies. A style name, PNG reference or HTML demo alone cannot identify the target. If the difference matters, ask where the action happens and how it is controlled. Until then, describe the selection, decision, result and recovery without committing to a layout or framework.

## game

Establish whether play continues, who owns input, and what must remain visible. Reserve the usable player viewport after split screen, safe insets, subtitles and existing overlays. Measure with the game's fonts and logical UI scale. Keep drawing, clipping, picking, focus and tooltip bounds consistent. Use the host's widgets, bindings and narration. Avoid scroll-dependent primary actions.

In a prototype, reproduce the play area, input paths and state transitions. Keep demo controls outside the target frame. Check the smallest supported view and largest UI scale, long translations, contrast in motion, reduced motion, entry, cancellation and return. Distinguish simulated checks from tests on the loaded build. Choose the more specific game section below when known.

## game-hud

**Live HUD.** Protect the reticle, road, threats, thumb zones and other cues before placing status. Anchor urgent information near the decision. Keep routine counters stable at the periphery and details available on demand. Avoid stealing focus on updates. Pair critical color with a shape or label. Test over moving bright and dark scenery while steering or aiming. Check that acknowledging a prompt cannot also trigger a gameplay action.

## game-menu

**Menus and dialogue.** Determine whether the world pauses. Give the first useful choice visible focus, retain separate selected and focused states, and keep current button prompts in a predictable location. Opening a modal transfers input to it. Back exits one layer and restores focus without firing through to play. Test remapping, repeated presses, an unavailable option, focus after reflow and interrupted confirmation.

## game-inventory

**Inventory, recipes and loadouts.** Start with slots, quantities, valid destinations and the player's comparison or transfer. Keep equipped, focused, previewed and pending items distinct. Preserve stack operations, shortcuts and tooltip space. On drag, follow the pointer, preview the destination and restore on cancellation. Offer a select-then-place path. Test invalid drops, split stacks, full destinations and a late rejection. Commit server-owned changes only on matching confirmation.

## game-terminal

**Machine or strategy terminal.** Reserve the process, map or model view first. Align live readings and units to the object. Keep the blocker and relevant action together and reachable as details expand. A model inspection should preserve its camera and selection. Test stale data, a pending command, rejection and return after resizing. Never infer production or success from decorative animation.

## game-world

**World-space interface.** Attach labels to the relevant object or surface. Use the same frame's camera and projection for drawing and picking. Respect depth and occlusion. Provide a readable alternative if distance, motion or angle obscures a critical cue. Distinguish looking around from interacting. Try turning the camera during a press, moving behind cover and leaving range before release. A stale target must never receive the action.

## desktop

**Desktop app.** Start with the document or selected object and the window's own menus, commands and shortcuts. Keep selection, undo, secondary windows and focus scoped correctly. Check keyboard-only use, minimum window size, display scaling and moving between monitors. An editor inspector can dock beside its canvas when the workspace supports it.

## mobile

**Native phone or tablet app.** Follow the platform navigation stack and safe areas. Keep the next action within reach and preserve work across rotation, resizing and Back. Check large text, the virtual keyboard, screen reader order and gesture conflicts. Offer a visible alternative to hidden swipes. A full-screen mobile game uses the matching game section with touch input.

## embedded

**Panel or device.** Work inside the actual parent bounds. Account for hardware keys, encoder steps, gloves, viewing angle and refresh constraints where relevant. Preserve local exit and fallback states. Test loss of connection and interruption during a command. Never assume a full browser viewport, pointer or software keyboard.

## web

**Website or web app.** Choose document flow for reading or a workspace for ongoing tasks. Use semantic controls and meaningful navigation, deep links and browser history where relevant. Check reflow at narrow widths, zoom, keyboard order and return from detail. A game's public guide can use a contents list and article scrolling. A playable inventory embedded on the same page follows its own interaction rules.

## input-gamepad

Test with the controller alone. Match directional moves to visible neighbors. Show active bindings, provide digital alternatives and verify focus after Back, filtering, controller disconnect and reconnect. Check readability at the player's viewing distance.

## input-keyboard

Expose visible focus and shortcuts. Verify traversal, activation, cancellation and focus restoration. When a field or overlay consumes a key, suppress the corresponding gameplay action and key repeat.

## input-pointer

Check centers, edges and clipped targets at every supported scale. Use the inverse drawing transform for hits. Verify scroll ownership, drag capture, release outside and cancellation. Keep essential information available without hovering.

## input-touch

Reserve reach and occlusion zones. Size targets using the host's units and actual device. Track concurrent contacts independently. Release one finger while another stays down, then test system cancellation and gesture edges.

## Evidence and scope

These are design recommendations. Check project versions and input support before choosing specific APIs.

- [Xbox Accessibility Guideline 112](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/112) covers navigation order, input methods and returning from menus. [Guideline 102](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102) illustrates contrast over gameplay.
- [Unreal Engine 4.27 UMG safe zones](https://dev.epicgames.com/documentation/en-us/unreal-engine/umg-safe-zones?application_version=4.27) illustrates device insets and orientation checks. Obtain margins from the target.
- [Forge 1.20.1 screens](https://docs.minecraftforge.net/en/1.20.1/gui/screens/) explains GUI scale, relative coordinates, focus, dragging and narration for that version.
