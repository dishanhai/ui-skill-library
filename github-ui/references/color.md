# 颜色、语义与主题

## roles

> 表面 × 前景 × 边界 × 状态 → 语义色。组件令牌 ≻ 功能角色 ≻ 基础色阶。焦点≠选中。

[G] [颜色用法](https://primer.style/product/getting-started/foundations/color-usage/)把前景、背景、边界分开。强底配 onEmphasis。组件态优先查组件变量，功能语义次之，基础色阶用于构造主题。[命名](https://primer.style/product/primitives/token-names/)

- 页面 ≔ 默认底 + 默认前景。仓库头、表头、代码块或次层工具区用 muted 底。行分隔用 default 或更弱，靠边界才能识别的输入框需单测。浮层用独立 overlay 底、边与阴影。深色浮层也可能更暗。
- 导航当前项 ≔ 半粗文字 + 细短下划线或侧线，可加淡底。珊瑚色只作方向提示。聚焦环、选中、错误三者可叠加。悬停改变局部底色或链接下划线，不能挪动文字。
- 链接用 accent 并按环境提供下划线。标题链接可常态正文色，须能从结构认出。主按钮绿色留给推进任务的动作，产品主题另有规定则沿用。禁用与低优先级分开，说明文字仍须可读。
- 验证时去掉颜色，仍能分辨选中行、打开项、错误、链接与当前页。把颜色值落在角色层，避免每行内联一组十六进制数。

## pairs

> 11.10.1 浅/深 · 底 ffffff/0d1117，字 1f2328/f0f6fc，链接 0969da/4493f8。换底重测，完整值展开本节。

[G] [Primer 色值表](https://primer.style/product/primitives/color/)显示网站当前主题。下表按 [@primer/primitives 11.10.1](https://github.com/primer/primitives/blob/e484b61007d251589f298829ab5a817707023072/package.json) 的 `dist/css/functional/themes/{light,dark}.css` 解析，列为浅 / 深，省略变量前缀 `--` 和色号前缀 `#`。用于核对或无依赖的适配。项目装有其他版本 ⇒ 以该版为准。

|角色|light|dark|
|---|---|---|
|bgColor-default|ffffff|0d1117|
|bgColor-muted|f6f8fa|151b23|
|bgColor-inset|f6f8fa|010409|
|overlay-bgColor|ffffff|010409|
|borderColor-default|d1d9e0|3d444d|
|fgColor-default|1f2328|f0f6fc|
|fgColor-muted|59636e|9198a1|
|fgColor-accent|0969da|4493f8|
|fgColor-success|1a7f37|3fb950|
|fgColor-attention|9a6700|d29922|
|fgColor-danger|d1242f|f85149|
|fgColor-done|8250df|ab7df8|
|underlineNav-borderColor-active|fd8c73|f78166|
|control-bgColor-rest|f6f8fa|212830|
|control-bgColor-hover|eff2f5|262c36|
|control-bgColor-active|e6eaef|2a313c|
|button-primary-bgColor-rest|1f883d|238636|
|button-primary-bgColor-hover|1c8139|29903b|
|button-primary-bgColor-active|197935|2e9a40|

组合会改变结果。深色 danger 在默认底可读，落在 212830 上约 4.44∶1。白字在 29903b 上约 4.08∶1。示例暗色主按钮 hover 改为 1f7c33、按下 196c2c，重要状态放在正文底。均属局部适配。刻意要求原值时保留并报告适用性，颜色本身不承诺通过。

## states

> 对象 × 真实状态 → 图形 + 文字 + 颜色。已关闭≠失败，入队≠合并，暂停≠等待。

同一色相可代表不同事实，先分对象，再选角色。以下是产品映射起点，实际状态枚举与宿主图标优先。

|对象|组合|容易误报的情况|
|---|---|---|
|Issue|开放 绿圆点，已完成 紫勾，未计划 中性斜杠|未计划也可关闭。不能把所有关闭都画成失败|
|PR|开放 绿分支，草稿 灰虚线，已合并 紫合流，未合并关闭 红分支|批准、检查通过、排队、实际合并分别显示|
|运行|等待 时钟，执行中 进度弧，成功 勾，失败 叉，取消 禁止，跳过 跳过符号|暂停 ≠ 排队。上游失败导致下游未运行，不计两次失败|
|差异|新增 淡绿 + 加号，删除 淡红 + 减号，修改词段加深|高亮选择和搜索时仍保留增删前缀|
|任务面板|运行 accent + 动作，暂停 attention + 双竖线，失败 danger + 错因，跳过 muted + 原因|命令已发出不等于状态已变化|

行内状态只选一条主轴。锁定、未读、评论数、权限作为独立维度，避免用一个红点承载多个原因。禁用动画后仍能认出执行中。测浅色、深色、灰阶、强制颜色四种表现。

## themes

> 用户选择 ≻ 宿主 ≻ 系统。换肤 ≡ 几何与焦点。核对浮层、选区、代码和强制色。

- 主题输入 ≔ 用户明确选择 ≻ 宿主当前主题 ≻ 系统偏好 ≻ 本地默认。切换改角色映射，≡ 尺寸、滚动、焦点与选择。自动模式才跟随系统更改。预览只覆盖预览根和它拥有的浮层。
- 保留现有浅、深、暗淡、高对比、色觉辅助主题。不要在系统强制色下全局禁用映射。图标随文字颜色，边框和焦点有真实轮廓。图表辅以纹理、线型与文字。自定义标签色按实际底重新配字色或退回中性文字 + 色点。
- 主题首帧先确定根属性，避免亮屏闪烁。检查原生输入、滚动条、选区、代码高亮、图像透明区、跨根弹层、阴影及遮罩。半透明先合成到底再算对比。换肤期间不全局过渡所有属性。
- 示例 `assets/theme.css` 使用 `data-ghui="light"` 或 `"dark"`，局部别名 `--gh-*` 独立于 Primer。`--gh-line` 作分隔，`--gh-edge` 作必要轮廓。`scripts/contrast.py` 无参数只检内置两块纯色及声明组合，有参数时输出比值和各阈值，退出 0 仅代表计算成功。
