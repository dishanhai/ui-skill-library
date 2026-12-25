---
name: microsoft-fluent
description: "Design, build, adapt or review Microsoft-style UI and motion. Use for Microsoft Fluent 2, Fluent Design, Windows 11 / WinUI, Mica, Acrylic, Microsoft 365, Teams, File Explorer, Copilot-style assistants, Fluent UI React and WPF visual briefs. 支持微软风格、云母与亚克力材质、桌面交互、设置页、命令栏、检查器、设计提示词与截图评审。Exclude generic Windows troubleshooting, Microsoft Graph, sign-in, Office file operations, Copilot installation and unrelated design work unless there is a matching UI request."
---

# Microsoft Fluent

把自然语言、截图与目标代码转成明确的交付范围。优先完成用户的真实工作流，按照平台能力选择控件与材质。只按任务读取下面的小节。交付使用用户语言，不在实际 UI 上显示规则编号和工作记号。

## 1 · Resolve

`≔` 定义，`⇒` 条件行动，`→` 顺序或转换，`∧ ∨ ¬` 与或非，`≡` 保持，`Δ` 可改，`∖` 排除，`∩` 取交，`∅` 空，`×` 组合，`@` 作用层，`≈` 可调建议。`[M]` 微软原则或平台资料，`[W]` Web 标准要点，`[D]` 本技能建议。其余示例、断言及数值按 [D] 处理。

```text
B ≔ task × target × host × evidence
K ≔ explicit locks + untouched behavior/data/permission contracts
Δ ≔ (requested layers ∩ authorized scope) ∖ K
P ≔ one base + optional modifier@named layer
B → Δ,K → P → select relevant rules → deliver → verify Δ ∧ preserve K
```

- task ≔ explain / prompt / spec / build / patch / audit。评审只读。实现请求交付实际修改。仅改动效 ⇒ 保留几何、数据和动作。只读样式不扩大写入面。
- host ≔ WinUI / WPF / Win32 / Electron / Web / embedded / custom。先查真实依赖、目标系统与设计资产。Windows 11 参考窗口与系统材质，跨平台 Web 参考 Fluent 2，嵌入宿主遵其导航与权限。用户明确的约束和版本优先。
- base ≔ Settings 调值 / Explorer 管对象 / Office 编辑 / Teams 协作 / Copilot 辅助 / Console 诊断 / host 保持。混合时逐层选一个所有者，例如 host@layout + Fluent@controls。禁止默认更改品牌、协议和服务器判定。
- 缺少信息时按最小充分假设推进。真实冲突先量化差额，给可行处理。用户未指定的示例参数不能冒充官方值。需要最新事实或 API 时用 sources 对应官方资料核实。

## 2 · Select

按表读取 `references/<模块>.md` 的二级标题。优先一个工作场景和最相关的风险小节。目标明确时直接选段。跨轮保留范围、锁定项、角色、真实状态和待测风险，避免重复注入全库。

|主题|模块|小节 ID|
|---|---|---|
|方向与层次|[system](references/system.md)|intent · hierarchy · boundaries|
|窗口外壳|[windows](references/windows.md)|frame · nav · tabs|
|材质回退|[material](references/material.md)|choice · resources · fallback · composite|
|配色排版|[visual](references/visual.md)|theme · type · geometry · icons|
|响应适配|[layout](references/layout.md)|fit · reflow · dpi|
|命令与输入|[command](references/command.md)|priority · keys · menus|
|设置|[settings](references/settings.md)|groups · inputs · save|
|文件与检索|[explorer](references/explorer.md)|files · list · search|
|文档|[office](references/office.md)|ribbon · editor · review|
|协作|[teams](references/teams.md)|messages · presence · calls|
|AI 助手|[copilot](references/copilot.md)|composer · stream · action|
|数据监控|[data](references/data.md)|grid · telemetry · charts|
|反馈|[feedback](references/feedback.md)|status · overlays · words|
|动效|[motion](references/motion.md)|flows · timing · runtime|
|无障碍|[access](references/access.md)|contrast · keyboard · inclusive|
|框架实现|[implementation](references/implementation.md)|winui · wpf · react · desktop|
|评审|[audit](references/audit.md)|evidence · matrix · fixes|
|形式断言|[contracts](references/contracts.md)|scope · material · events · motion|
|示例|[samples](references/samples.md)|patch · spec · prompt|
|一手来源|[sources](references/sources.md)|fluent · windows · dev|

可选工具均为 Python 3.9+ 标准库。命令从技能根目录执行或使用脚本绝对路径。Windows 可将 python3 替换为 py -3。没有执行环境就按表直接读取。
```sh
python3 scripts/guide.py '@title' --max-chars 1600
python3 scripts/guide.py '@copilot' contracts/events --count
python3 scripts/guide.py --list
python3 scripts/layout.py 360 1000 1100 1280 --priority detail
python3 scripts/theme.py check
python3 scripts/theme.py ratio '#0F6CBD' '#FFFFFF'
python3 scripts/theme.py css --out fluent.css
python3 scripts/handbook.py --out Fluent-Workbench.html
```
- 预设 @start @mica @title @nav @compact @settings @files @search @office @teams @copilot @data @theme @icons @motion @async @a11y @review @web @patch 可与任意模块或模块/小节合用。选择器去重且保留完整小节，超限时减少选择。字符数不等于 token 用量。
- layout.py 计算单轴候选，参数用同一逻辑单位。theme.py 用 assets/theme.json 的示例 Web 值生成 .mf 作用域的 --mf-* 变量。按需复制 JSON 后用 --theme 验证自有亮暗值。程序只校验声明的纯色对。handbook.py 把规则与 assets/handbook.html 模板合成离线参考界面，只在要求示例或手册时生成。

## 3 · Execute

1. 对象 → 关键状态 → 下一步。保持标题、导航、命令、内容和检查器的清晰关系，内容对齐、重复行共面，窗口与浮层分级。识别度来自操作与结构，避免无效系统按钮、仿冒权限弹窗和满屏玻璃。
2. 持续窗口看 Mica，临时轻量浮层看 Acrylic，模态遮罩看 Smoke。实色回退和对比度主题优先于外观。Web 近似需明示。窗口拖区与交互区不重合。
3. 复用现有事件和验证。intent → pending → confirmed | rejected | unknown。回执绑定实体和尝试，未知不编造进度。命令溢出、改宽、切主题不丢选区、焦点、滚动和草稿。
4. 适用时验证主路径、失败、窄窗与 DPI、键盘、长标签、亮暗、禁透明、对比度主题和零动画。普通 Web 文字对比至少 4.5:1，必要非文本通常 3:1，例外读 access/contrast。
5. 按用户所需格式交付。评审先说有证据的高影响问题。实现说明已改范围、实际测试和重要限制。静帧不能证明原生材质、性能或键盘可达。
