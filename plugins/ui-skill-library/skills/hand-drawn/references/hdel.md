# HDEL · Hand-drawn editorial illustration

Use an illustration to explain one moment. A boat crossing a band of sunlight needs a recognizable sail, a direction of travel and an interruption in the reflection. Start with those three decisions. The rest of the coastline can recede.

## Reserve the reading area

Draw the actual text and controls first, including the longest title, focus outline and enlarged type. Mark the openings left in the frame. Place the visual event in one of those openings. In a narrow cut, bring the event closer or move a new caption outside the picture. When working behind an existing interface, keep its foreground fixed and recompose only the artwork.

Check a thumbnail in three values. Give the foreground one continuous dark mass, save pale paper for the key shape and group distant objects into a middle value. Try covering the accent color. The picture should still explain what happened.

## Cut the print

| Form | Direction of the cut | What to check |
| --- | --- | --- |
| Billowing sail | Bend a family of strokes toward the boom. Shorten them near the lit edge. | Preserve a wedge of paper between sail and mast. |
| Rock face | Follow one slope until a break in the plane. Change the angle across that break. | The cut changes at a ridge, even when the fill stays the same. |
| Moving water | Leave long gaps between uneven horizontal groups. Break the reflection at the hull. | The boat sits on the surface. Clear the water immediately around the bow. |

Give each ink a job. Try cool ink for land and sea, a warm second pass for the sun, and untouched paper for reflected light. A little grain unifies the sheet. Remove it during review to see which shapes actually carry the scene.

## A procedural option

Keep lettering and focusable elements in the host. Draw the illustration in a separate, noninteractive layer. For an all-GPU request, generate each visible mark in the shader. Identify any alternate rendering path clearly.

- **Scale.** Use a single length unit for both axes. Move the crop independently of scale so a disk stays round. At small sizes, remove secondary cuts before merging neighboring lines.
- **Direction.** For a surface with a curved edge at `y = f(x)`, repeat a line along `y - f(x)`. Bend its spacing with depth. Fade fine detail as the screen footprint approaches the line spacing. Compute derivatives on the continuous field before wrapping it.
- **Time.** Let the ripples shift the reflected color. Keep paper grain stationary and attach shading to the form. Provide a readable still, pause work offscreen and honor reduced motion. Keep the same drawing time when playback resumes.

## Try the crossing

Open [Crossing the strait](../assets/hdel.html) locally. With WebGL 2 available, pause the water and switch the cuts off and on. Compare the change of direction on the ridge, the sail and the water. At a narrow width the caption moves clear of the illustration. The heading and buttons remain live HTML.

Check keyboard focus and activation, resize while paused and compare two frames with reduced motion enabled. With WebGL unavailable the page displays a separate static vector print. Record which renderer you observed. A static preview cannot establish shader performance or motion quality.
