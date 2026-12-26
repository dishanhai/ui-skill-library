# Evidence and limits

## Browser measurements

The [ASUS global homepage](https://www.asus.com/) and [ROG global homepage](https://rog.asus.com/) were compared at **1280 × 720 CSS pixels**. The values below come from computed styles and pointer hover on matching components. They describe this sample. Region prompts depend on location and session, and campaigns rotate.

| Component | ASUS | ROG |
| --- | --- | --- |
| Region prompt | 640 px wide, white, 16 px radius | 640 px wide, `#181818`, square |
| Primary button, rest → hover | `#006CE1` → `#0051A8`, 8 px radius | `#CC000E` → `#B20012`, square |
| Stay button | 2 px `#006CE1` outline | 2 px `#FF1929` outline |
| Campaign heading | TT Norms Pro Medium, 44 px | Trade Gothic LT Pro Bold, 46 px, uppercase |
| First campaign image on hover | Scale 1.1 over 1 s | Scale 1.2 over 0.4 s |

The typefaces are CSS family declarations. The ASUS stylesheet resets that image transform at widths up to 1279 px. The [Chinese homepage](https://w3.asus.com.cn/) includes Microsoft YaHei in the simplified Chinese font stack. These are stylesheet observations. Recheck the actual font, layout and input at the requested size.

Using the [WCAG 2.2 contrast calculation](https://www.w3.org/TR/WCAG22/#contrast-minimum), `#006CE1` paired with white gives about 4.96∶1. On `#181818` the same blue gives 3.58∶1, below the 4.5∶1 threshold for ordinary text. These calculations assume opaque, uniform colors.

## Product and identity references

- [ASUS press assets](https://press.asus.com/media/corporate-assets/2/albums/47/) list gray, light gray and white wordmarks. The [Zenbook launch](https://press.asus.com/news/press-releases/201) identifies the A monogram on Pro and S lids. [Zenbook 14 OLED design](https://www.asus.com/blog/elegance-and-power-for-the-connected-era-zenbook-14-oled/) describes glossy and matte finishes in the same color.
- [Zenbook S14 UX5406](https://www.asus.com/us/laptops/for-home/zenbook/asus-zenbook-s-14-ux5406/) introduces benefits such as quiet operation and privacy. Under “Colored by nature” the product team connects the two finishes to stone and snow.

## Application references

- [MyASUS for motherboards](https://www.asus.com/support/faq/1045109/) identifies its screenshots as version 4.0 and uses the ROG MAXIMUS Z790 HERO example. [MyASUS overview in Chinese](https://www.asus.com.cn/support/faq/1038301/) shows home and device settings in sections 1 and 2. The notebook views include battery care and fan profiles.
- [System diagnosis](https://www.asus.com.cn/support/faq/1045716/) covers one-click, custom and symptom-based checks, results and history. Features differ by device and driver.

The application evidence comes from official manuals and screenshots. Recovery examples in the controls guide and the fictional laptop study are design exercises. Verify hardware behavior on the intended client.
