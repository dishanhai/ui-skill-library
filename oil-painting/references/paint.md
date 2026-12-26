# Paint handling and digital transfer

Choose one question per comparison. Keep the viewpoint, crop and size fixed when testing a different way to lay paint.

## How should the eye cross a field?

| Painting | Look for | A decision to try |
| --- | --- | --- |
| Jacob van Ruisdael, [Wheat Fields](https://www.metmuseum.org/art/collection/search/437549), about 1670 | Dark masses frame a road under an expanse of clouds. People interrupt the route into the distance. | Build a connected light path from foreground to horizon. Soften edges as they recede. |
| Paul Gauguin, [Haystacks in Brittany](https://www.nga.gov/artworks/53129-haystacks-brittany), 1890 | Neighboring green parcels hold the dark and white silhouettes of the cattle. | Lock the interlocking shapes in flat color first. Allow a change of plane to carry an edge. |
| Vincent van Gogh, [Wheat Field with Cypresses](https://www.metmuseum.org/art/collection/search/436535), 1889 | Wheat, hills, clouds and trees carry different rhythms. The upright dark interrupts the sweep of the land. | Draw a few paths over the thumbnail, then lay shorter marks along each. Give the stillest object the firmest contour. |

Describe a choice in the individual work. Another canvas by the same painter may solve a different problem.

## What should happen at a boundary?

- **Glaze.** A transparent or translucent layer changes the color below while keeping it visible. Try it across a distant plane, then reclaim a single near edge. If the shadow loses all internal structure, lighten the underlying mass or reduce coverage. [National Gallery on glazing](https://www.nationalgallery.org.uk/paintings/glossary/glaze)
- **Wet into wet.** Work neighboring colors before the first has dried. Let them mingle along one turn. Keep a clean load of the accent color for the next distinct mark. If everything converges on one muddy midtone, stop working across that boundary. [Wet in wet](https://www.nationalgallery.org.uk/paintings/glossary/wet-in-wet)
- **Broken color.** Keep short touches of neighboring hues distinct. Step back to see how they group. For light on a cheek, let similar-value warm and cool strokes describe the turn, reserving the darkest interval for the eye. If the face fractures, reduce value jumps inside each plane. [The Met on color experiments](https://www.metmuseum.org/essays/post-impressionism)
- **Impasto.** Thick paint catches real light along a raised edge. Decide which marks deserve relief. On a shell, pull a loaded stroke around the lip and keep the sand comparatively flat. If the ground looks embossed, lower its relief first. [Impasto](https://www.nationalgallery.org.uk/paintings/glossary/impasto)

These decisions can coexist. A soft transition at the horizon and a crisp ridge on a foreground rail can describe distance in the same picture.

## A digital brush pass

Use these checks for a painted raster, procedural renderer or shader only as relevant. A digital relief cue is an approximation.

1. Work from the large shapes. Give sky, water and rigid architecture separate masks. Sketch a direction for each. Where a form curves, rotate successive dabs with its tangent. Break or narrow them at the occluding edge.
2. Vary pressure along the path. A loaded start can widen into a body, then split into dry tips. Change the spacing in groups. Repeated evenly spaced ovals look stamped. Keep the ground visible through deliberate gaps.
3. Keep hue variation inside the value family of the plane. For simulated ridges, derive a light and dark edge from the same stroke and a consistent light direction. If using a height field, light its local slope. Inspect with the relief disabled. The subject should still read.
4. At the final size, merge marks that shimmer or fill gaps. Use stable positions in image or object space. Cache static art and avoid repainting randomized strokes on each frame. In motion, check a stationary camera, a pan and a stopped frame. Keep a static option for reduced motion.
5. At a UI boundary, reserve a quieter area for the longest real text and current focus. If a crop removes it, recompose, change the crop or use a host surface underneath the label. Test success and failure on the same backdrop. Bake only the art into the exported bitmap.

## A worked direction

A red-roofed signal tower on a winter headland, seen across the bay. A low sun grazes the roof. Group the stone and cliff as one cool dark against pale air. Sweep the clouds sideways above the upright tower. Stack short interrupted gold touches across the water and leave a still band of horizon. Save raised warm strokes for the lantern rim. Wide cover, room at left for live lettering.

For a quieter version keep the same light, horizon and tower. Merge the cloud strokes, reduce the water to a few bands and retain only the edge of the lantern. Compare the two at cover size and again beside a live title.
