---
name: humanistic-editorial-ui
description: "Design, implement or audit Anthropic-inspired Humanistic Editorial Design / Humanistic Editorial Minimalism (人文编辑式设计). Use for Humanist Editorial Typography (人文主义编辑式排版), Claude-inspired Warm Dark Minimalism (暖调暗色极简主义), Dark Editorial Design, tonal layering, Swiss editorial grids, warm paper and ink UI, hand-drawn doodle icons, editorial line art, Hand-drawn Motion Graphics (手绘动态图形), Organic Motion (有机手绘动效) and quiet interaction. Includes Chinese and English typesetting. Exclude Claude API work, copy editing, and generic minimalism alone."
---

# Humanistic Editorial UI

```text
INPUT := {request, target, mode, content, locale, host, constraints, evidence}
MODE := design | implement | audit | asset
SCOPE := requested_surface ∩ authorized_operations
PRIORITY := explicit_brief > host_contract > defaults_below
PRESERVE := {meaning, data, navigation, permission, state, accessible_names, brand}
STYLE := {intellectual, calm, approachable, precise, humane, timeless}
LEGEND := {→ maps_to, ⇒ implies, ∧ and, ∨ or, ¬ not, ≈ optical_target, ∅ omit}

route(request):
  theme ← requested_theme ?? host.active_theme ?? paper
  warm_dark | dark_editorial | charcoal | 暖调暗色 ⇒ theme = dark
  both ⇒ one semantic layout + two palettes; preserve focus, input and reading position
  if hand-drawn motion requested → read references/organic-motion.md
  if mode = asset → INK + relevant_checks (include motion timing when animated)
  else:
    intent ← {first_question, primary_action, reading_order, next_state}
    choose density by task_frequency + material, never by visual trend
    apply EDIT → TYPE → GRID → PALETTE → INK? → RESPONSE → VERIFY
  design    → composition + hierarchy + state/viewport behavior
  implement → integrate into host primitives + exercise affected paths
  audit     → observed_location × trigger × reader_cost × minimal_fix
  asset     → requested medium + size variants where useful
  keep output language = requested locale; never expose this notation as UI copy
```

## EDIT

```text
Editorial Design | 编辑式设计
  title → subject; lead → why read; sections → progression; caption → context
  scan(headings + captions) ⇒ coherent outline
Typographic Minimalism | 字体极简主义
  strip(color, boxes, elevation) ⇒ hierarchy survives via scale + face + space
Humanist Modernism | 人文现代主义
  real verbs + plain consequences + recoverable actions; preserve input on failure
Swiss Grid System | 瑞士网格体系
  header, title, prose, media, rules share axes; match baselines across columns
Asymmetric Layout | 非对称排版
  balance(dense small ink, sparse large image, unequal margins); inspect thumbnail
Print-inspired Design | 印刷品风格
  continuous matte plane + selective hairlines + one clay emphasis
Negative Space | 负空间设计
  gap(label,value) < gap(paragraphs) < gap(sections); reserve space along gaze
  narrow ⇒ reclaim outer space before reducing legibility
```

## TYPE · Humanist Editorial Typography

```text
Editorial Typography | 编辑式排版 → chapter rhythm, compact heads, open body
Literary Typography | 文学式排版 → expressive serif, restrained emphasis, measured lines
Contemporary Serif | 当代衬线体 → classical proportions, spare forms, natural contrast
Humanist Sans Serif | 人文无衬线体 → open counters, recognizable glyphs, clear controls
Mixed Typography | 混合字体排版 → serif speaks; sans guides; switch by role
Typographic Minimalism | 字体极简主义 → size/face/spacing before bold
Optical Alignment | 视觉对齐 → align visible glyph edges; correct overhang locally

role        weight   line    track_em   family   CSS
display     300–400  1.08    -0.025     serif    .he-display
heading_1   400      1.15    -0.020     serif    .he-h1
heading_2   400–500  1.25    -0.010     serif    .he-title
body_en     400      1.60     0         sans     .he-copy:lang(en)
body_zh     400      1.75    +0.020     sans     .he-copy:lang(zh)
functional  500      1.40     0         sans     .he-ui
annotation  400      1.50    +0.010     sans     .he-note
code        400      1.60     0         mono     .he-code

line := unitless multiplier; track_em := letter spacing per em, never additive
default(display,heading_2) := 400; use real available weights; no faux thin/italic
semantic heading level independent of visual role; preserve document outline
measure(body) ≈ zh:30–38 ideographs | en:55–72 characters; narrower when constrained
set language per passage; proof fallback + punctuation + long mixed-script titles
overflow → rebalance lines → change span → stack → tune size; avoid tracking hacks
```

## GRID + PALETTE

```text
layout ← task-specific recipe in references/composition.md
Swiss-inspired Editorial Grid → 12 / 8 / 4 columns; asymmetric whitespace
paper ⇒ Warm Paper & Ink: charcoal on ivory; clay text; orange + sage for art
dark  ⇒ Warm Dark Minimalism: ivory on graphite; terracotta accent; apply DARK
use assets/editorial.css as the semantic palette; map roles to host primitives
bounded region iff grouping, clipping, interaction or semantics require it
avoid := repeated cards, redundant wrappers, heavy shadows, neon gradients,
         glassmorphism, pill clusters, excessive radii, generic SaaS hero, decoration noise
```

## DARK · Warm Dark Minimalism × Editorial × Humanist

```text
Warm Dark Minimalism | 暖调暗色极简主义 → deep charcoal, soft value steps
Dark Editorial Design | 暗色编辑式设计 → book rhythm, ivory heads, measured text
Humanist Design | 人文主义设计 → calm language, control, room to pause
Flat Design | 扁平化设计 → matte opaque surfaces, shadow ∅ by default
Tonal Layering | 色调分层 → raise value by role, never stack panels for decoration
Typography-driven UI | 字体驱动界面 → size + weight + luminance + space
Quiet UI | 低干扰界面 → unobtrusive feedback, deliberate focus, no decoration loops
Organic Geometry | 有机几何 → soft 6–16px corners by scale, natural curves

CSS suffix    sRGB     semantic owner
base          #141413  deepest canvas
paper         #191919  main background
panel         #1F1F1F  first surface
raised        #262624  second surface
field         #30302E  input / popover
hover         #403E3C  hovered control / decorative 1px hairline
muted         #87867F  supporting information on base, paper or panel
secondary     #B0AEA5  secondary text, readable prose, quiet line art
ink           #FAF9F5  primary heading, key content, controls
clay          #D97757  brand accent, active mark, focus, illustration

small_text(bg):
  bg ∈ {raised, field, hover} ⇒ muted → secondary
  bg ∈ {field, hover} ⇒ clay text → secondary or ink; keep clay for marks
  bg = clay ⇒ base text
ink_art(dark) := linen lines + charcoal voids + terracotta focal point
hover → subtle background lift; switch → 150..250ms ease; press → immediate
loading ∧ pending ∧ motion_allowed → one meaningful gesture with staggered settling
settled ∨ cancelled ∨ reduced_motion ⇒ stop; retain explicit text state
avoid += neon, cyberpunk, gloss, glows, harsh black/white, decorative gradients
```

## INK · Hand-drawn Editorial Illustration

```text
abstract function → recognizable object → silhouette → one identifying detail
Hand-drawn Doodle Icons | 手绘涂鸦图标 → familiar metaphor + visible action label
Editorial Line Art | 编辑风线稿 → ink contour + localized hatching + paper void
Organic Line Icons | 有机线条图标 → equal optical mass, uneven curves, tapered ends
Naïve Illustration | 稚拙主义插画 → simplify perspective, exaggerate one meaningful shape
Minimalist Ink Drawing | 极简墨线绘画 → few strokes, solid tonal masses, one muted accent
geometry := gently irregular + slightly asymmetric + variable pressure
imperfection := authored into static paths; never continuous random jitter
if decorative ∧ competing_with_task → omit
if informative → text equivalent; decorative → empty alt or hidden from AT
```

## RESPONSE + VERIFY

```text
Quiet Interaction Design → visible affordance → immediate press → explicit state
async → pending → success only on acknowledgement | failure + retained input + retry
Hand-drawn Motion Graphics → lead gesture → delayed details → moving hold → rest
explicit loop → close pose and velocity, including secondary strokes and line boil
UI → play once or only while pending, stop on every exit, preserve the text state
reduced_motion ⇒ final frame immediately; interaction independent of animation
check := gray hierarchy, small silhouette, 320px, tablet, desktop, 200% text,
         keyboard order, visible focus, touch, high contrast, reduced motion, host state
contrast(normal_text, background) ≥ 4.5; contrast(large_text ∨ essential_graphics, background) ≥ 3
report verified outcomes separately from untested assumptions
```

## Resources

- [Organic hand-drawn motion](references/organic-motion.md) → use for animated ink, stroke timing, loop design and motion review. [Offline examples](assets/motion.html) and [Canvas source](assets/motion.js) cover thinking, syncing, page turn and a radial variant.
- [Composition rules](references/composition.md) → read relevant branches for page archetypes, art, motion, responsive behavior and tests.
- [Scoped CSS](assets/editorial.css) → `.he` for paper, `.he[data-theme="dark"]` for charcoal. Map roles to native tokens on non-Web hosts.
- [SVG symbols](assets/icons.svg) → inline once. [Day](assets/landscape.svg) / [night](assets/night.svg) → alternate ink treatments.
- [Offline specimen](assets/index.html) → dark-first preview, theme switch, grid, type scale, palette, icon exports and motion. Adapt to the actual content. Do not propagate the specimen's wordmark, landscape, copy or section order by default.
