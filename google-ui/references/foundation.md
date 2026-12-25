# Foundation · 颜色、文字、形状、空间

## color · 主题角色
[G] 先选语义角色，再把颜色赋给控件。动态方案从同一个来源生成协调的亮暗主题。前景和对应背景成对使用。
[D] 将项目现有 token 映射到下表。无系统可用时再选 assets/theme.json。每个键只表达一个职责。

|用途|本地键|Material 近似角色|关键关系|
|---|---|---|---|
|环境、工作面、分区、上层|canvas / sheet / low / high|surface / surfaceContainer 系列|分组与遮挡决定色阶，不能由 DOM 深度自动递增|
|标题、正文、辅助|ink / sub|onSurface / onSurfaceVariant|辅助仍须可读|
|装饰分隔、必要轮廓|line / edge|outlineVariant / outline|line 不能单独标识控件边界|
|主动作|primary / on-primary|primary / onPrimary|实心用配对文字，文字按钮用 primary 配中性底|
|当前项|accent / on-accent|secondaryContainer / onSecondaryContainer|补勾选、图标或位置标记|
|次主题|support / on-support|tertiaryContainer / onTertiaryContainer|只给确有独立语义的内容|
|破坏、错误|danger / on-danger，danger-soft / on-danger-soft|error / onError，errorContainer / onErrorContainer|标出原因与修复动作|
|短消息|inverse / on-inverse / inverse-action|inverseSurface / inverseOnSurface / inversePrimary|避开输入法和固定操作|
|装饰|signal-a/b/c|定制|不直接承担可读性、焦点、进度或报警|

- 明色 ⇒ 浅环境承白工作面。暗色 ⇒ 深中性环境承略亮工作面。切主题同时更新系统控件、图标、代码、选区、弹层与原生滚动条。
- focus 在中性底使用。彩底上用相间内外双环或留实体间隙，按实际相邻颜色复核。success 表示已确认结果，不能替代文字。
- 背景非纯色 ⇒ 检查文字实际覆盖范围的最差位置。透明合成按最终渲染像素测，不能拿原始前景色直接套比值。渐变在动画的每个关键帧都要可读。
- 强制色彩模式 ⇒ 让系统颜色接管，补实线边界、勾与焦点轮廓。去阴影后仍须能辨识层级。
- 只有部分主题授权 ⇒ 不改其他方案的值，但检查共享 token 涟漪效应。动态配色与指定品牌冲突时先保留明确的品牌限制，给出静态回退。

## type · 排版和国际化
[G] 以 display / headline / title / body / label 分配任务。可变字重与圆润度服务语气，确保字形稳定。
[D] assets/theme.json 的 typePx 各项为 [字号, 行高, 字重]，web 按 16px 根字号换算 rem 和无单位行高。不要锁根字号。
- 单个页面先选 3–5 个角色。欢迎/关键数字用 display，页面名 headline，模块 section，行标题 title/label，长读 body，紧密行 row，次要信息 meta。正文内用字重而非全段品牌色。
- 拉丁参考 Google Sans Flex / Google Sans / Roboto，优先项目已授权安装的字形。简中可用 PingFang SC、Microsoft YaHei、Noto Sans CJK SC 与系统 sans-serif。繁中按语区选 TC/HK。代码优先项目等宽字体。字体不可用时保证无图标名称泄漏。
- 建议正文 15–17px、行高 1.5–1.75。连续阅读先试 32–44 个全角字或 55–80 个拉丁字符。CJK 不套拉丁全大写追踪。检查标点避头尾、长数字、混排、emoji 与上下行裁切。
- 数字列优先等宽数字与小数位对齐，单位有关联。数据变化不应拖动单位和操作位。字体不支持变化轴时选择已有字重，避免模拟粗体和持续重新排版。
- 本地化按扩展 30% 的字符串和真实长译文试排，关键按钮允许两行或独立一行。RTL 先用 start/end 与语言方向。路径、邮箱、代码和 ID 用双向隔离。

## shape · 形状与空间层级
[D] 用 4 为基本间隔，8 为重复节拍。图文间隔 8–12，行内 12–16，模块 20–32。按密度整体调整，图形光学修正可例外。
- 形状语义 ≔ 紧密连接 4，内控件 8–12，普通面 16，整块工作面 16–24，对话框约 28，单动作或激活指示可 fully rounded。表格行、长正文和标签不要逐个做胶囊。
- 同心嵌套可先试 r_inner ≈ max(0, r_outer−inset)，再按边界与触控修正。外边缘更圆，内接缝更直。只有真实裁剪需要才启用 overflow clip。
- 层级 ≔ 留白 → 表面色差 → 必要轮廓 → 短阴影。弹出、拖动和临时浮层才需要明显阴影。日常内容避免全屏磨砂、重复发光与大面积背景渐变。
- 空间诊断 ≔ 去掉所有描边与阴影再看一次。若内容分组消失，先修对齐、间隔和共享表面。若焦点或可点击性消失，补回必要轮廓与文字提示。

## density · 密度与读序
- 阅读模式优先行长、稳定宽度和段距。扫描模式优先共同基线、行高、关键列与对齐。触控模式优先可达热区，视觉对象可以更小。
- 以实际文本测量。重复行高 ≥ max(热区, 各行行高之和 + 上下内边距)。密度调小先减表面冗余和行间空白，别挤压行内字形或相邻热区。
- 首个屏幕辨识顺序 ≔ 所在位置 → 当前对象/状态 → 下一步。内容浏览页可让正文成为主角。多个独立对象允许各有局部动作，避免形成一排争夺注意的实心主按钮。
- 视线扫描到同列时信息含义稳定。时间、状态与操作不要随 hover 改列。需要临时动作时保留位置或覆盖非必要区域。
