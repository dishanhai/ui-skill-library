# Rendering a sky at the scale of the shot

Choose a landmark the viewer should recognize after a turn, such as a fork in a dust lane. Decide what can pass in front of it. Keep the camera path, crop, seed and exposure fixed when comparing treatments.

## Decide what moves

| Shot | Representation to try | Observable check |
| --- | --- | --- |
| Title screen or fixed illustration | Compose a plate for the supported crops. Reserve an opening for the longest title. | At the narrowest crop the main light and the title still have separate silhouettes. |
| Rotating sky or planetary orbit | Sample a panorama or cubemap by world direction. Keep the planet and nearby objects in the scene. | Turn across a face boundary, then translate without turning. The star pattern stays continuous and the planet moves against it. |
| Travel between stars | Give nearby stars positions and stable IDs. Blend their distant representations out as the local ones appear. | Reverse along the same path. Nearby stars separate first and each bright star appears once. |
| Flight through a nebula | Give the traversed cloud extent and density in world space. Keep the remote galaxy directional. | Move sideways around a pillar. The opening behind it changes shape and reveals previously hidden stars. |

For a flat backdrop, state the camera limits. A slow pan across a picture can demonstrate framing. To evaluate parallax, translate the camera at fixed orientation.

## Build a readable mass

**Milky Way from within.** Start with unresolved starlight. Widen and brighten the band toward the core. Split it with an uneven lane that branches, narrows and briefly disappears. Let the opposite sky thin out. Hide the bright stars and inspect a grayscale thumbnail. Can you still find the core and follow the lane?

**Cinematic cloud.** Cut a cavity into a large shadow. Light a short section of the rim, extend a dark finger into it and let a few wisps cross the edge. Follow the direction of the wall with smaller filaments. If the cavity fills with haze, reduce the coverage of the faintest cloud first. Compare the silhouette again before adding detail.

For an optional blue-violet study, try a near-black sky `#020308`, muted dust `#261F2B`, diffuse blue `#394C86`, violet ridges `#7967BA` and sparse cool cores `#EAF4FF`. Treat these as display swatches. Respect host palette and warning roles. For an observational brief, identify the bandpasses, exposure and color mapping in the [reference studies](sources.md). Label assigned infrared colors and artistic choices separately.

## Place light at the right depth

1. **Separate stars from diffuse light.** Check which stars the background already contains. Match the viewing direction, projection and orientation before overlaying a catalog. At a fixed viewpoint, use apparent magnitude for brightness and a documented color index for subtle temperature differences. Check whether the input already includes extinction before applying dust.
2. **Filter the smallest stars.** Spread a faint point over neighboring pixels with weights that sum to one. Once it reaches the minimum footprint, reduce its intensity as it dims. Keep the seed tied to the star or sky direction. During a slow subpixel pan with bloom disabled, check that the summed light around an isolated point stays steady. In a vacuum, leave atmospheric twinkling off.
3. **Composite in linear light.** For a single dust layer, use `near + layer + T × far`, where `T = exp(−optical depth)` and `layer` is the light contributed by the medium after internal attenuation. Include both diffuse light and distant stars in `far`. At half transmission, a test star behind the layer contributes half its original light and an identical foreground star remains unchanged. Compare each star against its local background before tone mapping. For multiple depths, [accumulate transmission](https://pbr-book.org/4ed/Volume_Scattering/Transmittance) only along the path to each source.
4. **Check exposure.** Restore bloom gradually. Keep dark branches visible beside the brightest cores. Apply the host's display transform once at output. Keep scene glow and exposure changes away from live interface labels.

## Diagnose the delivered view

- **A cloud sticks to the reticle.** Rotate in place and follow the fork in the dust lane. Check for noise sampled in screen coordinates. Anchor the field to a sky direction or world position and repeat the turn. Decorative layers should leave input with the host.
- **The reticle disappears during a turn.** Replay the brightest crossing at maximum UI scale. Protect the reticle with a contrasting edge or quiet the background there. Recheck selection, warnings and keyboard focus with reduced motion enabled.
- **The frame rate drops inside the cloud.** Replay the same warmed camera path at the same resolution and quality. Compare frame times with the volume pass isolated. If it dominates, try skipping empty intervals. Check thin rims, foreground edges and motion trails before accepting the change. Record the device, settings, timings and any visual loss. A still image supports only the visible findings.
