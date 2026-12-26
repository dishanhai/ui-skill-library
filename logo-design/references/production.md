# From drawing to usable artwork

Start with the placement that could invalidate the design. Use the sections that apply to the requested output. The dimensions below illustrate a brief. Derive limits from the actual artwork and medium.

## Find the first failure

| Symptom | Isolate the cause | Change to try |
| --- | --- | --- |
| A hole closes in a tab | View the exported file at its displayed size. Compare the same contour on a pixel boundary and half a pixel away. | Widen the opening or remove a secondary join in the compact version. Compare both at 1× and 2× density. |
| The reversed mark looks heavier | Display both versions at equal optical size. Compare illuminated edges and enclosed spaces. | Tune the white strokes or the interior corners independently. Recheck the light version unchanged. |
| A centered shape looks off balance | Hide the guides and check the visual mass, including any tail or diagonal. Compare crops in the actual mask. | Shift the artwork inside the canvas. Keep the layout box and hit target stable. |
| Two apps get confused | Hide names and shuffle the icons among unrelated apps. Then remove color. | Keep one shared rule, vary the dominant silhouette or abbreviation, and repeat the selection task. |
| People see the metaphor but misread the name | Show the lettering to a reader without explaining it. Ask for the exact spelling. | Restore the compromised letter or move the secondary idea into a separate symbol. |
| A stamp fills in | Compare an actual impression with the one-ink paths. Check the supplier's smallest reproducible gap and line. | Open the narrowest cut or use a different approved variant. Verify on the material. |

### Measure a gap before redrawing

For a square 96-unit drawing fitted into a 16 px box, a 3-unit channel projects to just 0.5 CSS px at that size. Use the smaller of the width and height scale factors for a non-square viewBox. Include any built-in padding. This estimate flags a risk. Inspect the rendered result because alignment, display density and rasterization affect the edge.

## Work through a bilingual example

Suppose a tide journal called **潮笺 Tideleaf** needs a 180 × 40 px header and a 16 px tab. A possible cue is a page whose lower edge turns into one rising wave.

1. Draw the page as a single filled contour. Compare one broad cut at its foot with several fine ripples. In the small drawing retain the rise of the wave if the individual ripples merge.
2. For the header, place the symbol before both names and reserve the actual insets. Check the dense strokes of 潮 next to the lighter Latin forms. Try a stronger Latin weight or adjust its height before compressing either script. Read back both names exactly.
3. Reduce the available width. Record the first width where the names crowd the mark or collide with navigation. Try a stacked combination or change the layout if both names are required. Use the symbol alone only where the brief allows it.
4. Derive clear space from a reproducible part such as the depth of the wave. Test against nearby text and a competing logo. Record the smallest arrangement that still reads cleanly. This is a proposed rule until proofed.

For a standalone tab, use the compact shape. For a home link, preserve the destination and accessible label through the change. Check focus at the switch in both directions. The same symbol next to an already named link can be decorative.

## Proof the relevant variants

- **Screen.** Use the real tab, launcher mask, sidebar or splash area where possible. The local proof page fits static artwork into 16, 24, 32, 48, 64 and 160 CSS px square boxes. Built-in margins count. A wide signature needs its own width test. The gray switch removes hue. To check a cutout, one ink or a reversed drawing, load that artwork separately.
- **Print.** Use the requested physical size and substrate. Confirm whether white means exposed material or a separate ink. Ask the producer about tolerances when they determine the design. Keep a screen simulation labeled until a sample exists.
- **Recognition.** To test recall, remove the image and collect an unaided description or sketch. To test identification, ask for a choice among plausible neighbors. To test category meaning, ask what service an unfamiliar mark suggests before revealing the name. Record the task, audience and confusions separately.

## Deliver what the user can reuse

- Keep the editable source separate from final exports. For SVG, set a deliberate viewBox, preserve proportions and verify cutouts, clipping and stroke scaling. Avoid external font or image dependencies in standalone exports. Keep editable type when needed and check font permissions before distributing files.
- For bitmap output, export at the requested dimensions from the best available source. Inspect the actual pixels on light and dark backgrounds for fringes. Embedding a bitmap in an SVG wrapper does not produce editable vector paths.
- Open the exported file independently. Compare it with the approved direction and check spelling, color values, transparency and margins. For a family, note which file belongs to which product, background, size or motion setting.
- If only concepts were requested, describe the decisive comparison and the next proof. If a check was simulated or still needs a printer, user group or device, say so.
