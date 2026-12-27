# MC Pixel Art for item slots

Use the smallest visible slot to judge whether a player can find the right item. A magnified copy helps locate a defect. Keep the project's palette, light direction, native grid and established silhouette. Use original drawings or assets cleared for the requested use.

## Choose the test

| Player reports | Reproduce | Check the fix |
| --- | --- | --- |
| “The key looks like a coin.” | Hide labels and inspect the shaft against both slot backgrounds at 1×. | Trace a connected edge from the bow to the teeth. Keep a light face beside a dark edge so a thin shaft survives both backgrounds. |
| “Every tier looks the same.” | Put adjacent tiers in the same row and remove hue. | Give each tier a distinct cut or tooth pattern inside a small change area. Keep the shared grip and contact point aligned. |
| “The ring fills in.” | Show the slot through the hole. Switch its background and step through the frames. | Keep an open patch of transparent pixels inside a closed rim. Remove stray highlights in the opening. |
| “The whole item jumps.” | Freeze on the same frame at 1× and 3×. Mark a fixed corner, then step through the loop including its wrap. | Change only the intended highlight or moving part. Check every frame against the same origin and untrimmed dimensions. |
| “The count hides the tier.” | Try the longest supported count and the shortest durability bar separately, then together if the host permits it. | Move the identifying feature into visible space. Leave the slot size, quantity, bar and hit area under host control. |

## Keep a family consistent

1. Start from a single master at the real resolution. On a new 16 × 16 key, reserve the upper half for the bow and a few lower cells for teeth. Mark protected areas, the variant region and the frame anchor in source coordinates.
2. Compare same-size silhouettes before shading. Reopen a gap or shorten a tooth when two variants merge. Then use a small value ramp to separate front, edge and shadow. Keep one-pixel bridges continuous.
3. Compare the revised sprite with its master at native size. Check unchanged regions before exporting, including transparent cells and the origin. At integer magnification inspect diagonals, accidental pinholes and isolated pixels. Repeat against adjacent items in the player's actual layout.
4. Toggle count and durability independently. Keep the base sprite unchanged. Check selected, disabled and focused slots with the real renderer. An icon-only edit must leave click targets and item identity intact.

## Try the offline study

Open [the key workshop](../assets/pixel-art.html). Switch metals and compare the teeth. The ring and shaft share a master. Choose a fault and compare the 1× and 3× samples with the enlarged grid. Step through four frames. The registration marks stay still as the highlight moves. In the drift example the entire key shifts right on alternate frames. Reset restores the original sample.

These keys, palettes and fault cases are original examples. The study uses CSS pixels and simulated overlays. Record the actual GUI scale, background, affected variant and frame when reporting a client defect. Use [pixel rendering](pixel-rendering.md) when the same sprite looks correct outside the game but blurs or bleeds in the atlas.
