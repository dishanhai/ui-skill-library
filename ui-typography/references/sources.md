# Evidence and limits

Use these sources to check a specific claim. The [worked cases](cases.md) are design recommendations. Recheck the target build, language, font files and rendering host before attributing a visible defect to a typeface.

## What the studies measured

- **Convergence.** [HumanSignal's vendor study](https://humansignal.com/blog/ai-has-a-house-style-we-measured-it-across-10-labs/) gave ten models ten briefs each. Of 100 sites, 47% included Inter and 30% included IBM Plex Mono. A site could include both. [One Tool, One Taste?, preprint, appendix A.7](https://arxiv.org/html/2609.38183v1) found Inter in body styles on 36 of 72 reachable course sites. Its Chromium check read computed family names. Neither study establishes the quality of a family, its frequency in Chinese apps or which font drew each glyph. [Anthropic's examples](https://claude.com/resources/articles/improving-frontend-design-through-skills) describe a shift toward Space Grotesk after discouraging other defaults. A blacklist can simply move the pattern.
- **Brand fit.** In [Doyle and Bottomley's pretest, Table 1](https://www.statsclass.org/stat210/Notes/Font_Appropriateness_and_Brand_Choice.pdf#page=4), participants rated Snowdrift more appropriate than Arial for ice cream and Arial more appropriate than Snowdrift for life insurance. The authors deliberately selected contrasting pairs. This illustrates context sensitivity and gives no estimate of site conversion.
- **Reading.** In [Wallace et al., §6.2.4](https://jdobr.es/pdf/Wallace-etal-2022-Font-Individuals.pdf#page=30), each participant tested five faces. Their favorite was fastest 20% of the time and slowest 20% of the time. This was an English reading task. In a [115-person Simplified Chinese phone study, abstract](https://academic.oup.com/iwc/article/33/2/177/6354130), size and line spacing affected reading time. Only size showed a significant effect on accuracy. Test both variables on the intended device.

## Reproduce the font measurements

Both files come from the same Google Fonts revision. The figures below express font measurements at 16 pixels per em. Screen rasterization, shaping, optical sizing and fallback can change a live result.

**Glyph height.** For [Noto Sans SC 2.004-H2](https://github.com/google/fonts/blob/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf), set weight 400. With Pillow 12.2.0 and FreeType 2.14.3, measure isolated characters using [getbbox with the left baseline anchor](https://pillow.readthedocs.io/en/stable/reference/ImageFont.html#PIL.ImageFont.FreeTypeFont.getbbox) (`anchor="ls"`) at sizes 1000 and 4000. Multiply each box height by 16 and divide by its test size. Both scales gave these rounded results.

| Character | 中 | 国 | H | x | 0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Box height in px | 14.70 | 14.00 | 11.73 | 8.69 | 12.14 |

The same baseline and size allow distinct glyph heights. The table measures boxes. It cannot determine whether a pairing looks balanced.

**Digit advances.** For [Inter 4.001](https://github.com/google/fonts/blob/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf), use weight 400 and optical size 14. Map digits through `cmap`, compare the original and [tabular](https://learn.microsoft.com/en-us/typography/opentype/spec/features_pt#tag-tnum) glyphs from GSUB lookup 62, and read [horizontal advances](https://learn.microsoft.com/en-us/typography/opentype/spec/hmtx). In this file, `1` and `8` advance 833 and 1267 units respectively. All ten tabular digits advance 1328 units each. Multiply the sum by 16/2048. Before kerning or tracking, `1111` and `8888` occupy 26.03 and 39.59 px by default, then 41.50 px each. Check available width again after enabling tabular digits.

## Standards and product examples

- [CSS Fonts 3 §5](https://www.w3.org/TR/css-fonts-3/#font-style-matching) specifies matching and fallback. [CSS Font Loading §3.3](https://www.w3.org/TR/css-font-loading/#dom-fontfaceset-check) explains why a missing family can pass `check()`. Inspect [Rendered Fonts in Chrome](https://developer.chrome.com/docs/devtools/rendering/apply-effects/) for the selected text.
- [Chinese Layout Requirements §§6.1, 6.3 and 6.4](https://www.w3.org/TR/clreq/) discuss punctuation, mixed-script spacing and character frames. This is draft guidance. [Google's 骨 sample](https://developers.googleblog.com/noto-a-cjk-font-that-is-complete-beautiful-and-right-for-your-language-and-region/) illustrates regional forms. [Adobe](https://blog.adobe.com/en/publish/2021/04/08/source-han-sans-goes-variable) describes adapting Latin glyphs to Source Han Sans.
- [Ant Design](https://ant.design/docs/spec/font-cn/) recommends 14/22 for its administrative UI. [Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/typography/type-sets) uses 14/18 for compact body and heading roles with different weights. These are product conventions. For web accessibility check [WCAG 2.2 §§1.4.3–1.4.12](https://www.w3.org/TR/WCAG22/#contrast-minimum) at the applicable conformance level. For games consult [Xbox Guideline 101](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display) on viewing conditions and readable alternatives.
