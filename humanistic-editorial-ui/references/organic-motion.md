# Organic Hand-drawn Motion

When designing hand-drawn motion graphics for icons, status illustrations or handwriting, start with a still frame that conveys the meaning on its own. Choose one gesture, such as lifting a paper corner to signal a page turn. Keep the outlines asymmetric, vary stroke width slightly and use matte ink colors. The image should remain clear when motion stops.

## Three gestures

Open the [offline examples](../assets/motion.html) directly and compare the motion with the [drawing code](../assets/motion.js). All three icons return to their starting positions together every 4.8 seconds. Reuse only the graphics relevant to the task. Leave the captions and playback controls on the demo page.

| Icon | Cycle | Motion and pause |
| --- | --- | --- |
| Thinking | 2.4 s | Let the four-pointed star contract slightly, then extend its long and short points in sequence. Draw and retract the short strokes in turn. Pause once the star settles. In the radial flower variant, extend and contract each petal along its own axis while keeping the center intact. |
| Syncing | 4.8 s | Move the satellite at varying speed along a tilted ellipse. Draw the back half of the orbit, then the planet, then the front half. Draw the satellite once, on the layer for its current half of the orbit. Switch layers outside the planet’s outline so the satellite slips behind the planet and reappears naturally. |
| Page turn | 2.4 s | Keep the spine fixed. Lift the right page at its outer edge and turn it left across the spine. Narrow the page as it turns edge-on. Let ink lines bend with the paper and disappear behind it where covered. Let the corner settle just after the page lands, then pause for reading. |

The reference GIF for the radial flower runs for 7.6 seconds per cycle (190 frames at 40 milliseconds each). The example borrows its irregular radial outline and staggered timing while retaining the Thinking icon's 2.4-second cycle.

### Reuse the drawing function

Load the script with a plain `<script src="motion.js"></script>` tag. Give each icon its own Canvas 2D surface. Set its width and height from the displayed dimensions and device pixel ratio. This example draws a still frame of the Syncing icon.

```js
const ctx = document.querySelector('canvas').getContext('2d');
const palette = { ink: '#f2e7d4', clay: '#ef946d', paper: '#1d1c1a' };
EditorialMotion.draw(ctx, 'syncing', 0, palette);
```

The second argument accepts `thinking`, `flower`, `syncing` or `page`. The third is elapsed time in seconds. The drawing function fills the canvas with `paper`, so use the actual background color of the surrounding surface. Have the host schedule `requestAnimationFrame` according to state. Divide the difference between timestamps by 1000 to get seconds. A single page turn finishes within 2.4 seconds and returns to the still frame. There is no need to add the `.he-loader` spin animation. In the demo, drag the scrubber or use the arrow keys to pause at a specific time.

## Connect the movements

- For **organic morphing**, anchor the flower center, book spine or other pivot. Move local control points in the direction of force. Use subtle squash and stretch to preserve visual weight. Narrow the shape slightly as it grows taller. Vary the amplitude and arrival time on each side for asymmetric motion.
- For **anticipation**, move slightly in the opposite direction before following an arc. Accelerate as the shape opens and ease out near the end. The opening and settling phases can differ in length. One short rebound is enough.
- For **staggered motion**, start adjacent strokes in sequence. Begin each stroke before the previous one settles so the overlapping action keeps the gesture continuous. Let the main gesture drive secondary motion. After it stops, let details such as the paper corner follow through naturally under their own momentum.
- During a **moving hold**, keep only tiny local changes. For complete stillness, pause contour updates too. Favor stillness while reading, typing or performing frequent actions.
- For **stroke animation**, divide curves into initial contact, travel, turns and lift-off. Reveal each stroke in the direction of writing. Slow down around bends, accelerate with the gesture and vary width with pressure. Pause briefly at the end, then fade the stroke if the action calls for it. For uniform strokes, combine SVG `pathLength="1"` with a dash offset. For tapered strokes, move a mask along the centerline to reveal a filled contour of varying width. Mask intersecting strokes separately.

## Amplitude and timing

Start at the low end of each range and adjust at the actual display size. Avoid applying every change to the same area.

| Property | Suggested value | Reference |
| --- | --- | --- |
| Contour displacement | 0.3%–1.2% | Use the shorter dimension of the main shape. Move local control points along the normal. |
| Stroke width variation | 5%–15% | Use the original stroke width. Preserve tapered tips and interior gaps. |
| Local stretch | 4%–16% | Use the original length of the point, petal or other detail. |
| Overall breathing amplitude | 1%–4% | Use the original size of the main shape. Vary only one axis if needed. |
| Slight rotation | ±2°–6° | Rock gently about the pivot. Calculate orbital motion separately. |
| Local delay | 30–120 ms | Measure the interval between the starts of adjacent gestures. |
| Hand-drawn line boil | 8–12 fps | Update only the slight variations in the outline. |
| Overall motion | Target 60 fps | Evaluate displacement, trajectories and major deformations continuously from elapsed time. |

Drive both rhythms from the same clock. In seconds, set `t = elapsed % period`. Use the continuous phase `t / period` for the main gesture. For the contour, use `floor(t × 10)` to select small, predesigned variations, giving 24 or 48 samples per cycle respectively. The difference between the last and first samples should be similar to that between neighboring samples. After a dropped frame, recover the position from elapsed time. Avoid accumulating displacement or drawing random numbers on each frame.

Avoid mechanical constant-speed rotation, synchronized scaling, rapid jitter, repeated bouncing, gelatinous deformation, glossy finishes, neon glow, particle trails and heavy motion blur. Remove unrelated text, graphics, controls and persistent decorative animation.

## States and acceptance checks

1. **Distinguish demos from live actions.** Demos may loop and offer Pause. A real page turn happens once and the action takes effect immediately. Animate waiting only while a task is active. For a long wait, a static message can take over. Stop on success, failure, cancellation or exit. Show results based on actual acknowledgments. Keep status text and available actions visible.
2. **Check reduced motion.** When the system or host requests reduced motion, show a clear still frame immediately. Disable movement along paths, breathing and line boil. Honor changes during playback too. Announce only meaningful state changes to screen readers.
3. **Check spatial relationships.** Pause at the target size and at smaller sizes. Check that the star points stay distinct, the flower center has no gaps, the satellite passes behind the planet correctly and underlying ink never shows through the turning page. If lines merge, remove secondary texture first. Keep contours recognizable on both light and dark backgrounds.
4. **Check timing.** Watch at least two complete cycles, then slow down the frames on either side of the loop boundary. Compare position, velocity, stroke width and visibility to catch jumps or a repeated final frame. Check cycle length and actual rendering performance separately. Report untested platforms and frame rates.
