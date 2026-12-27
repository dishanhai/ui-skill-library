---
name: hand-drawn
description: >-
  Create, compare or review hand-drawn illustrations and interface details.
  Use for field guide art, sketchbook scenes, watercolor, ink, pencil, cutouts,
  hand-drawn patterns, sketch-style icons and HDEL (hand-drawn editorial
  illustration), including engraved shader backgrounds. 用于手绘风格研究、
  手绘编辑插画、版画背景、博物图鉴、绘本、线稿、水彩、水墨、涂鸦和手绘界面。
  Skip oil painting, brand identity, handwriting recognition and placing existing art.
---

# Hand-drawn illustration

Only when reviewing UI behavior or layout, use the [eight-step audit](../vibe-ui-ux/references/audit.md) if available. Keep standalone illustration critiques focused on the drawing.

## Target surface

Identify the subject, the action or feature that must read, the crop and the smallest real placement. Keep standalone art independent of UI. Pick a medium and specify where a stroke changes direction, a wash ends or paper shows through. Test whether the distinguishing shape survives without texture.

In an interface, apply drawing to the requested layer. Preserve host layout, live text, hit areas, focus, input, cancellation and feedback. Keep quantity badges and state cues clear of hatching. Test at the intended scale against the busiest background, including a high-contrast or texture-free view.

For HDEL editorial illustration, read the `hdel` guide under `hand-drawn`. Shape directional cuts around the subject and keep the foreground fixed when replacing a background.

## Match the deliverable

- **Research.** Compare actual works on a common subject. Use [paired studies](references/cases.md) to locate primary sources. Open the relevant images, cite the originals and distinguish observation, documented process and your interpretation. If an image is unavailable, limit claims to the evidence you can inspect.
- **Review.** Stay read-only. Name the affected placement, what became hard to distinguish, why, the smallest useful adjustment and a retest. Separate a reported concern from a reproduced failure.
- **Prompt or direction.** Give the requested text in the user's language. Describe pose, focal shape, mark, color, empty space, crop and exclusions. Keep a prompt-only request to text.
- **Artwork or implementation.** Produce the requested asset or change. Preserve supplied constraints and inspect the result in its destination when possible. Keep text and controls editable where the host supports them.

## Draw with intent

For HDEL, engraved scenes or print-like motion, use [editorial illustration](references/hdel.md). The [offline sailing study](assets/hdel.html) lets you compare the same scene with and without directional hatching. A background request leaves the interface above it intact.

1. **Choose a telling view.** A side view can expose the difference between two similar beaks. A front view can hide it. Establish the gesture and major gaps before feathers or grain.
2. **Choose a mark for a reason.** Use [media and scale](references/media.md) for construction, failure cases and export checks. In a mixed treatment give each medium a job, such as wash for distance and dry ink for the foreground.
3. **Control variation.** Keep common proportions and light direction across a set. Vary weight at overlaps, ease off at a lit edge and leave one quiet area. Compare alternatives with the same subject, scale and crop.
4. **Redraw the smallest use.** For a 20 px sailboat, keep mast, open sail gap and hull. Drop ropes first. If the sail still closes, widen the gap and test against neighboring icons without labels. Keep the action's accessible name in the live product.

Report the actual files or findings and which sizes, backgrounds or interactions were checked. A rendered comparison can reveal a closed gap. Recognition by users requires a separate test.
