# Motion · Animation and interruption

## choose · Match motion to spatial relationships
[G] Prefer standard motion for frequent utility actions. Consider more expressive spatial springs for key actions or clear emotional feedback.
[D] Specify only trigger → target → property → end state → interruption → reduced per change. Keep task completion independent of animation.

|Relationship|Technique|Start and end|Reduced motion|
|---|---|---|---|
|Same object expands|container transform|Morph outline to target, then reveal content|Switch layout directly, retain anchor|
|Peer switch|shared axis / indicator|Move indicator in actual direction, fade content in briefly|Mark selection directly|
|No spatial continuity|fade through|Old content exits before new appears|Replace directly|
|Menu, hint|anchor scale + fade|Grow slightly from anchor to full size|Show/hide directly|
|Press|state layer / ripple|Spread from pointer or center, reverse on cancel|Static fill|
|Switch, checkbox|thumb / shape morph|Match position and icon to actual value|Final state and screen reader status|
|Delete, sort|reflow|Neighbors fill gap, focus moves to adjacent item|Lay out directly|
|Long task|progress|Bind to real events, indeterminate if unknown|Static text, Cancel only if supported|
|First AI chunk|local gradient exit|Fade as text arrives, keep body stable|Retain status and body|

## tune · Timing, easing and physics
- [D] See assets/theme.json for standard timing keys. Try 100–160ms for short moves, 160–220 for menus, 220–320 for panels and ≈400 for emphasis. Exit faster than entry. Allow immediate reversal during continuous actions. Tune by device and distance.
- Use distance-aware easing or native springs for spatial changes. Prevent overshoot in opacity, color, clipping and progress. Use overdamping or critical damping for precision tools and slight underdamping for one-off emphasis. Avoid sustained oscillation in text, long lists, progress and alerts.
- For custom physics use x'' + 2ζω x' + ω²(x−target) = 0. Time is in seconds, ζ is the damping ratio and ω is angular frequency. Try ζ≈0.85, ω≈20/s. Prefer platform solvers. Never pass angular frequency directly as stiffness. With mass m, k=mω² and c=2mζω. Use analytic solutions or bounded substeps for long frames. Snap to target on convergence.
- Reverse from current position and velocity. Track the pointer throughout gestures. Interpolate only on release. Fade across excessive distances. Avoid cumulative delays per row.
- Emphasize one visual element at a time. Cancel loops on stop, failure, backgrounding or leaving the viewport. Apply system reduced-motion changes immediately. Support submit, focus restoration, dismissal and cleanup without motion.

## runtime · Implementation and performance
- Build final states and the unanimated flow first. Avoid transition:all. Prefer local transform/opacity. Keep one focusable input during animation. Hold text width stable to prevent per-frame wrapping.
- FLIP ≔ read initial bounds → apply final layout once → read final bounds → invert the visual layer and animate to identity. Batch reads before writes. Check text scaling distortion and focus position. For costly reflow animate only the panel shell.
- Settle to actual UI state after mid-animation resize, rapid repeats, route teardown, duplicate submission or foreground return. Discard stale completion callbacks by version. Clear temporary styles and inert even without transitionend.
- Background scrolling, glyph animation, shadows and filters may trigger paint. Measure layout, compositor layers and long frames. At 60Hz a frame has about 16.7ms total, at 120Hz about 8.3ms. The app gets only a share. Report device, interaction, samples and percentiles. Require measurements for smoothness claims.
- Record and compare idle/trigger/midway/complete/reverse. If motion impairs recognition, shifts targets or distracts readers, shorten travel, remove overshoot or switch directly.
