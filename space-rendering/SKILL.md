---
name: space-rendering
description: >-
  Research, design, implement or critique starfields, galaxy panoramas, cosmic
  dust and nebulae in illustrations, shaders, skyboxes and interface backgrounds.
  用于宇宙星空渲染、银河暗带、星云、深空背景与星际飞行的设计、实现和评审。
  Skip unrelated astronomy questions, generic dark themes and cockpit controls alone.
---

# Space Rendering

## Target surface

Choose the viewpoint and the largest camera move. Separate the sky from the foreground. A fixed menu needs a quiet crop, an orbit needs stable distant stars and a fly-through needs depth in the traversed region. Keep the host's controls, input, warning colors and focus independent of the sky. Check legibility when the brightest cloud passes behind them.

For commercial or closed-source references, use only the visible qualities of public imagery. Describe the framing, light, color and scale. Keep implementation advice grounded in public technical sources or your own clearly labeled design. A still cannot establish motion or performance.

## Choose the work

- **Research.** Use the [source guide](references/sources.md) to compare the same visual question across an observation, a public implementation and a finished image as relevant. Open the cited view. Distinguish a catalog rendering, a long exposure, assigned colors and a fictional scene. Separate what you saw from what the author documented.
- **Art direction or prompts.** Name a focal mass, a quiet region and a scale cue. Trace where the brightest band breaks, which stars disappear behind the dust and where a nearer light stays sharp. Preserve the requested medium, crop and palette. For a prompt, describe those relationships in the user's language.
- **Implementation.** Choose the simplest representation that survives the camera move in the [rendering guide](references/rendering.md). Reuse the target renderer, projection and exposure. Compare a fixed seed before and after each change. Check usage rights separately before incorporating any code or imagery.
- **Review.** Stay read-only. Identify the affected view, the visible defect, a likely cause and a check that distinguishes it from other causes. When reviewing the surrounding interface, use the [eight-step audit](../vibe-ui-ux/references/audit.md) if available. Keep standalone image reviews focused on the sky.

## Test the composition

In the [offline sky study](assets/sky.html), hide bright stars and switch to grayscale. Follow the main band across the frame. Toggle dust and compare the same faint stars on either side of a split. Restore color and change exposure at the edge of the nebula. Compare the galaxy from within and the edge-on example. Which edge disappears first?

The study uses original, fixed views. For a moving scene, replay a slow turn, sideways travel and the reverse path where applicable. Report which checks ran in the actual renderer and which remain predictions.
