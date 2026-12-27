# Space rendering studies

Choose the comparison that answers the shot's hardest question. Keep the crop and viewing size fixed. Name the visible feature, the decision it informs and a check on the new scene. Distinguish an observation from a proposed treatment.

## Observations and mapped color

### What gives the Milky Way its shape?

Compare the same celestial coordinates in NASA's [Deep Star Maps 2020](https://science.nasa.gov/svs/deep-star-maps-2020/). The [faint stellar background](https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004800/a004851/milkyway_2020_4k_print.jpg) already shows a widening band split by dark lanes. The [Hipparcos and Tycho foreground](https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004800/a004851/hiptyc_2020_4k_print.jpg) makes individual bright points easy to locate. Find those points again in the [combined map](https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004800/a004851/starmap_2020_4k_print.jpg). These maps represent catalog data. If adding a separate bright-star catalog, check for duplicates in the background.

Compare the [ESO panorama](https://cdn.eso.org/images/screen/eso0932a.jpg), oriented with the Galactic plane horizontal. Follow a dark fork across the bright central bulge, then trace the thinner band out toward the edge. [ESO's production notes](https://www.eso.org/public/news/eso0932/) describe six-minute exposures. Use the mosaic to judge the distribution of light. Naked-eye brightness requires a different reference.

### How can a nearby cloud read as a wall?

In Webb's [Cosmic Cliffs in NGC 3324](https://science.nasa.gov/asset/webb/cosmic-cliffs-in-the-carina-nebula-nircam-image/), a dark pillar projects above the orange ridge into a blue cavity. Elsewhere wisps cross the bright edge. Trace the contour in grayscale and mark where its sharpness changes. The six near-infrared filters have assigned colors. Treat the blue and orange as a presentation choice.

## Public implementations

The links below identify components, application examples and a shader study. Check the actual revision and license before reusing code. Branch links can change.

### Should each star have an identity?

For a recognizable sky, Stellarium Web Engine uses [apparent magnitude and B−V color](https://raw.githubusercontent.com/Stellarium/stellarium-web-engine/master/src/modules/stars.c). Its [point calculation](https://raw.githubusercontent.com/Stellarium/stellarium-web-engine/master/src/core.c) dims faint stars at a minimum radius before dropping the weakest ones. Its [Milky Way module](https://raw.githubusercontent.com/Stellarium/stellarium-web-engine/master/src/modules/milkyway.c) fades the background as the field of view narrows from 20° to 10°. Check the same asterism across that zoom.

For a decorative field, [Drei Stars](https://raw.githubusercontent.com/pmndrs/drei/master/src/core/Stars.tsx) distributes points randomly and applies one time factor to their sizes. Compare moving and stationary views with that modulation disabled. Any remaining flicker needs a separate sampling check.

### How far does the camera travel?

- **Turn in place or orbit a planet.** [CesiumJS SkyBox](https://cesium.com/learn/cesiumjs/ref-doc/SkyBox.html) uses six faces. Its [vertex shader](https://raw.githubusercontent.com/CesiumGS/cesium/main/packages/engine/Source/Shaders/SkyBoxVS.glsl) uses the rotation of the view, so a lateral camera shift alone leaves distant directions stable. For an invented sky, compare [Nebularity's preview](https://raw.githubusercontent.com/manthrax/space-nebula/master/screenshot.jpg) with its [separate star and cloud passes](https://raw.githubusercontent.com/manthrax/space-nebula/master/src/Nebularity.js). A cube map alone gives no parallax inside the cloud.
- **Travel between stars.** Two astronomy applications illustrate different checks. [OpenSpace's Grand Tour](https://docs.openspaceproject.com/latest/profiles/default/index.html) describes constellations distorting a few light-years away from the Sun. [Gaia Sky 3.9.0](https://gaiasky.space/news/2026/gaiasky_3.9.0/) models emission by gas and the central bulge separately from absorption by dust. Track one star in front of a lane and one behind it. Which disappears as the lane thickens?

### Why does the cloud wash out the sky?

In the [Space 2D shader study](https://wwwtyro.net/2016/10/22/2D-space-scene-procgen.html), start at [density 0.1 and falloff 4](https://wwwtyro.net/media/2d-space-scene-procgen/nebulae-standard.png). [Raising falloff to 8](https://wwwtyro.net/media/2d-space-scene-procgen/nebulae-falloff.png) exposes dark gaps between thin ridges. Return to the first view and [raise density to 0.25](https://wwwtyro.net/media/2d-space-scene-procgen/nebulae-density.png). Compare how much of the sky remains dark. These values belong to this example.

## Commercial tools and closed-source works · visual references only

Use the published stills only for visible relationships. Keep the new composition and assets original. A commercial listing alone says nothing about source availability. Limit conclusions to the displayed frame.

**Where can a foreground subject sit?** In Space Graphics Toolkit's [star field](https://carloswilkes.com/Content/SpaceGraphicsToolkit/Stars_t.jpg), only a few points carry conspicuous halos. The [spiral galaxy](https://carloswilkes.com/Content/SpaceGraphicsToolkit/Spiral_t.jpg) concentrates brightness in a warm center. In the [Thauros gallery](https://www.fab.com/listings/e8efe6a6-3492-4dfe-9ec5-634c0035e0e1), compare the opening between blue and violet clouds with the much larger dark field beside a narrow arc. Try the same foreground silhouette in both kinds of space.

**Where does the light break?** In [Ambient GraphX's blue and gold view](https://cdn1.epicgames.com/ue/product/Screenshot/13-1920x1080-45ff43efe89d6a50fd5691cf6cd0837f.png?resize=1&w=1920), a dark ridge separates the gold opening at upper right from blue-gray haze below. In [SpaceEngine's Milky Way](https://spaceengine.org/media/2019/02/SpaceEngine_2019-02-06_22-18-12.jpg), branching shadows remain visible even across the brightest stretch. Check whether the largest dark shape survives at thumbnail size.

**What sets the scale?** In [No Man's Sky](https://www.nomanssky.com/media/legacy/uploads/2021/09/breathtaking-nebulas-3-1040w.jpg), a small ship at lower right gives scale to the red and green clouds around a deep blue opening. Cover the ship and compare the apparent distance.
