---
name: google-ui
description: "Design, implement, refine or audit Google-style UI, components and motion. Use for Google UI 风格 / 谷歌界面 / Material Design 3 / M3 Expressive / Material You / Pixel UI, Gemini-style chat and AI feedback, Google Search, Gmail, Drive, Docs or Workspace-inspired layouts, design tokens, UI prompts and screenshot critique. 支持中文需求、局部改造、动效和可访问性。Exclude Google APIs, sign-in, data operations, generic Android work and unrelated visual styles unless a Google visual or interaction brief is explicit."
---

# Google UI

把需求转成可验证的 UI。使用公开的条件式简写，内部执行时按需展开。对用户按其语言和所需格式交付。保持业务语义，优先解决任务识别、操作与反馈。

## 1 · Resolve

`≔` 定义，`⇒` 条件成立时执行，`→` 顺序或转换，`∧ ∨ ¬` 与或非，`Δ` 允许改变，`≡` 保留，`∅` 空，`≈` 可调起点，`@` 作用层，`×` 组合，`+` 合并。`[G]` Google 官方原则或案例，`[W]` Web 标准要点，`[D]` 本技能建议。未标注的具体数值和实现策略按 [D] 处理。

```text
B ≔ task × target × environment × evidence
Δ ≔ requested layers ∩ authorized scope
K ≔ explicit locks + (existing layers outside Δ) + behavior/data contracts unless requested
P ≔ one base + optional modifier@named layer
plan ≔ B → Δ, K → P → relevant sections → implement or describe → verify Δ ∧ preserve K
```

- 先读明确需求与已有实现。区分 explain / prompt / spec / build / patch / audit。仅评审 ⇒ 只读。仅改动效 ⇒ 锁住排版、色值、文字、操作和数据。缺省取最小充分改动，明确要求重构时覆盖全部授权面。
- 既有项目复用控件、主题、导航、状态与术语。用户明确约束优先于风格默认值。必要的可用性、平台与真实性冲突 ⇒ 说明冲突并给可行方案。只在缺失信息实质改变结果且无法合理推断时询问。
- 选择一个基础方向。混合需求逐层指定所有者。保留宿主风格 ⇒ host + 指定局部。泛称 Google ⇒ 阅读/工作用 Workspace，单检索用 Search，原生个性化用 Pixel，会话用 Gemini。不强加品牌、渐变、玻璃或新功能。

## 2 · Route

按下表读取 `references/<模块>.md` 的对应二级标题。目标明确时直接取小节，无需通读或先运行工具。按新风险补读，复用已有结论。跨轮只保留目标、锁定项、已选角色、关键状态与待验事项。

|目标|模块|小节 ID|
|---|---|---|
|检索|[search](references/search.md)|entry · suggest · results|
|工作面|[workspace](references/workspace.md)|shell · list · editor · settings|
|表现力|[pixel](references/pixel.md)|hierarchy · cluster · scenes|
|AI 会话|[gemini](references/gemini.md)|shell · composer · stream · evidence|
|色字形与密度|[foundation](references/foundation.md)|color · type · shape · density|
|适配|[layout](references/layout.md)|fit · nav · viewport|
|控件|[controls](references/controls.md)|actions · fields · overlays · content|
|反馈|[feedback](references/feedback.md)|lifecycle · surfaces · copy|
|动效|[motion](references/motion.md)|choose · tune · runtime|
|图形|[art](references/art.md)|icons · illustration · signal|
|可访问性|[access](references/access.md)|measure · keyboard|
|实现|[platform](references/platform.md)|web · compose · flutter · canvas|
|验收|[audit](references/audit.md)|inspect · matrix · triage|
|形式约束|[contracts](references/contracts.md)|scope · geometry · events · transitions|
|结构化需求|[brief](references/brief.md)|grammar · outputs · examples|
|一手资料|[sources](references/sources.md)|google · platform|

可选用 Python 3.9+ 标准库。以下命令从技能目录执行，或用脚本绝对路径。无本地执行环境 ⇒ 按表直接读取和手工验算。
```sh
python3 scripts/guide.py '@chat' --max-chars 1600
python3 scripts/guide.py workspace/list controls/actions --count
python3 scripts/guide.py --list
python3 scripts/theme.py check
python3 scripts/theme.py ratio '#1F1F1F' '#FFFFFF'
python3 scripts/theme.py css --out google-theme.css
python3 scripts/theme.py demo --out example.html
```
- `scripts/guide.py` 支持预设 @chat、@files、@ime、@motion、@theme、@pixel、@audit、@patch、@async、@narrow、@signal、@form，可与任意小节混用。合并并去重完整章节，超限报错时缩小选择，字符数不代表 token。只在不确定时查询索引。
- `assets/theme.json` 为可改的 Web 示例值。复制后可用 `scripts/theme.py check --theme copy.json` 验证预设纯色配对。CSS 仅定义 .gu 下的 --gu-* 变量，data-theme 可为 auto/light/dark。不得覆盖宿主主题。实测最终合成界面。
- 需要可运行的 Web 参考时运行 demo 将主题注入 `assets/workspace.html` 模板，本地打开生成的 HTML。仅借用需要的结构与状态，勿把示例内容或品牌带入生产项目。

## 3 · Execute

1. 主体 ≔ 当前对象 + 真实状态 + 下一步。先确定阅读序与主要动作。用共享表面、对齐、距离和色阶分组，胶囊与高对比用于可识别的重点。内容连续时减少嵌套边框。
2. 动作 ≔ trigger → guard → pending → confirmed | failed | cancelled | unknown。按已有契约删去无关状态。输入、选择、滚动和焦点跨布局保持。反馈靠近原因，未知进度不用虚假数字。
3. 变化 ≔ 触发 + 目标 + 中断 + 减少动态。重复动作克制，强调服务明确事件。禁用动画也要能完成操作。以真实可用空间调整层级，窄屏先折叠次要项。
4. 检查适用项 ≔ 主路径、失败恢复、窄宽临界、长文字、键盘、焦点、明暗与减少动态。普通文字对比至少 4.5:1，必要非文本通常 3:1，细则读 access/measure。状态不能仅靠颜色。
5. 实现请求交付实际改动并运行可行测试。评审按证据和影响排序。区分已测、推断和未测，写明重要取舍。静帧不证明动态行为。当前官方参数或版本请求先核对一手资料。
