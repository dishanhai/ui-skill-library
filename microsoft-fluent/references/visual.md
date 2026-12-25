# Visual · 颜色、字体、几何和图标

## theme · 角色映射
[M] Fluent 2 以 neutral、brand、shared 分类颜色，以 global、alias 两层 token 分离原始值和使用语义。
[D] 项目若再设一层组件 token，则 global → alias → 局部控件。按语义映射，不凭相似十六进制替换。assets/theme.json 是本技能的 Web 回退示例，未从微软库导出。
|本包语义|Fluent React 常见候选，须核当前版本|职责|
|---|---|---|
|base / content / surface / panel|colorNeutralBackground1…6|应用环境、正文、控件、辅助面|
|text / secondary|colorNeutralForeground1 / 2|主要内容和次级说明|
|brand / on-brand|colorBrandBackground / colorNeutralForegroundOnBrand|提交、关键入口|
|link|colorBrandForegroundLink|可导航文字，必要时加下划线|
|divider / outline|colorNeutralStroke2 / 1|装饰分隔和必要边界要分开测|
|focus|colorStrokeFocus1 / 2|双层焦点或反差边|
|success / warning / error|状态前景与同类背景角色|必须有文字、状态语义或图形|
- 以最常停留的工作面为主基准，浅色背景略深、内容更亮。深色避免把层级仅交给阴影，保留相邻面亮度差和实体边缘。主题翻转要同步前景、链接、焦点、图标、图表、提示与系统表单。
- Windows 系统强调色、产品品牌色和危险色分别处理。主题品牌不自动替换警告或成功色。用户指定无青色时从宿主允许的蓝、紫、中性选择，保留足够对比。
- 导出 CSS 后以 .mf 为局部作用域，data-theme=light/dark/auto。Portal 另有根时同步主题。--mf-divider 不能单独承担输入轮廓，--mf-outline 可用于必要边界。实际背景变动后重新测。

## type · 两套字阶分开
[M] 下表取自 Windows 与 Fluent 2 Web 常见文字角色。斜线左右为字号与行高，原生使用有效像素，Web 使用 CSS px。相近角色的名字和数值并不总相同。
|职责|Windows|Fluent 2 Web|
|---|---|---|
|补充文字|Caption 12/16|Caption 1 12/16|
|正文与控件|Body 14/20|Body 1 14/20|
|强正文|Body Strong 14/20|Body 1 Strong 14/20|
|次级标题|Subtitle 20/28|Subtitle 1 20/26|
|普通页名|Title 28/36|Title 2 28/36|
|大标题|Title Large 40/52|Title 1 32/40，可按用途另选|
- Windows 优先系统 Segoe UI Variable 与系统语言回退。Web 按项目可用字体选 Segoe UI、system-ui、Microsoft YaHei UI、PingFang SC、Noto Sans CJK SC。禁止因缺字体把字形替成图。不随包分发商业字体。
- 拉丁可变字体的 optical sizing 要在真实字号看。中文小字先检查笔画和基线，必要时适当增加行高与字号。长文主段落可从 16/24 起试。字重一般 regular/semibold，避免整屏粗字。
- 数字列右对齐、等宽数字、符号与单位不漂移。文件名保扩展名、长路径保当前和父级。等宽体只给代码、键名和必要标识符。
- 长译文、双向文本、中文标点、emoji、缺字体、200% 文字放大分别测试。Web 用 rem 和无单位行高，原生遵循文本缩放。标签与值能换行，不把自动省略当修复。

## geometry · 间距、半径与密度
[M] Fluent 2 以 4 为主要间距单位，2、6、10 用于细调。Windows 11 常驻控件与行底常见 4px，浮出层和对话框常见 8px，Tooltip 常见 4px。平台控件主题优先。
[D] 图标与文字间 6–8，控件组内 8–12，分区 16–24，主页面边距 16–32。外边界与内文字列共享基线。指示条与选择背景独立，状态变化不推挤文本。
- 直角用于相接面、数据区与窗口边缘。小圆角表达控件边界。连续的整页胶囊会稀释主操作。头像、状态点、开关滑块可保留圆形。
- 紧凑桌面可从行高 32–36 起，常规 40–44，触控优先 44–48。行高 ≥ max(热区, 实测行高之和 + 上下留白)。两行描述、200% 缩放与菜单分别测量。
- 每一重分隔先尝试删去。依赖轮廓辨识的控件保留必要描边。重复工作行避免多层卡片与阴影。

## icons · Fluent System Icons 风格
- 优先项目现有 Microsoft Fluent System Icons 或平台 SymbolIcon、FontIcon。确认包版本、字号、变体与授权。没有资源时用同一网格的原创简洁矢量或文字回退，别赌私用区码点。
- 常用 16/20/24 逻辑尺寸按实际资源选。轮廓为常态，填充可表示当前项。笔画、开口、端点和重心在小像素下复核。图标视觉框与点击热区分离。
- 图标按钮有可访问动作名，带字图标视为装饰。标志、对象、动作、状态分开。警报用形状与文字，文字按钮避免重复播报。
- RTL 对返回、前进等方向图标做语义镜像。媒体播放、标志与代码方向按对象判断。彩色插图只放在欢迎或空态的任务焦点，紧密命令区优先中性图标。
- 需要图形时约定画布、几何轨迹、明暗边界、主题反转与降噪。避免大面积荧光和无关装饰。
