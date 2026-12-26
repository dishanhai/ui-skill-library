# Minecraft mod screens

## Trace one action in the target version

Identify edition, game version, loader, UI framework, menu or screen owner and companion overlays from the checkout. Check which side validates and executes the intent. A read-only recipe preview, an open container and a world HUD can display the same item with different permissions. Use the project's actual controls, item renderer, key mappings, localization and narration. Confirm available APIs before writing integration code.

| Layer | Preserve | Test |
| --- | --- | --- |
| HUD, hotbar and world labels | Crosshair, status, chat, subtitles and existing mod overlays | Bright sky, dark room, mounted play, held key on screen open |
| Container | Menu identity, real slots, carried stack, quick moves, player inventory and hotbar | Split, partial transfer, last slot, invalid destination and close during drag |
| Recipe viewer such as JEI | The category's allocated rectangle, ingredient hit areas, existing transfer affordance and navigation | Hover near a page edge, show alternatives, inspect uses and return to the original recipe |
| Machine control | Target, authoritative sample, permissions and real command path | Missing input, output full, unavailable energy, target unloaded and a late reply |
| Multiblock preview | Facing, local origin, layer, zoom, selected part and expected state | Rotate, hide a layer, switch mode, resize and return to the same part |

## Build a slot map before restyling

Trace an actual item from menu slot to backing index, drawing origin, accepted actions and transfer destinations. A filtered row and a recipe ingredient do not acquire a real slot ID. Render a sample with its required count and a distinct outline. Keep stack quantity, durability and focus legible. Preserve the recipe's empty cells. Show alternative inputs as alternatives. Only offer recipe transfer if the host supports it.

On drag, place the preview under the pointer, mark eligible targets and revalidate on release. Discard local previews on cancellation. Use the container's own carried-stack and close paths for real items. Never restore an old inventory snapshot from the UI. Offer a source-then-destination path where supported.

## Measure in the space that owns the widget

- Record the scaled screen size, the container's origin, fixed slot rectangles and overlay exclusions. Measure labels with the active game font. Keep a critical amount and its unit together. Put secondary text in a reachable detail view before shrinking slots.
- Trace one point from a local slot to the screen and back. If the callback already gives local coordinates, avoid a second translation. For a custom pan or zoom, invert the draw transform for picking exactly once. Intersect hits with every parent clip. Tooltips can escape a panel only through the owner's overlay pass.
- At each supported GUI scale, test the center, the last included pixel and the first excluded pixel on adjacent slots. Resize with a tooltip open. Verify the active item, focus rectangle and label still agree. Repeat with long Chinese and English names, a large count, reduced motion and keyboard navigation.

**Forge 1.20.1 reference.** [Screens](https://docs.minecraftforge.net/en/1.20.1/gui/screens/) documents GUI scale and the translation already applied in `renderLabels`. [Menus](https://docs.minecraftforge.net/en/1.20.1/gui/menus/) describes the order of added slots, `quickMoveStack` and the signed 16-bit network limit of a vanilla `DataSlot` on that version. For large quantities verify the installed sync path at its boundaries. Other loaders, frameworks and versions can change these assumptions.

## Distinguish the evidence

For a design or offline prototype, identify assumed values and simulated transitions. When testing a loaded game, record build, loader, scale, resolution, language, input, action and observed result. If multiplayer is in scope, check two users competing for one output, failure on one side and final quantities on both sides. A successful render cannot establish transfer correctness.
