---
name: github-ui
description: "Use when designing, implementing, restyling or reviewing GitHub-style interfaces, Primer Product UI, Primer Brand, Octicons, GitHub Issues lists, pull request diffs or Actions log views. 适用于 GitHub 风格界面、仓库文件浏览、官网宣传页、局部样式与动效、深色主题、中文适配、交互原型、设计提示词和截图评审。仅涉及 Git 操作、提交、PR 内容、CI 配置、接口调用或仓库管理时跳过。"
---

# GitHub UI · Primer

让人一眼认出「在哪里、看哪个对象、状态如何、下一步能做什么」。默认采用 GitHub 产品工作区的布局、密度与交互。官网宣传页用 `surfaces/marketing`，明确模仿 GitHub Desktop 才用 `surfaces/desktop`，普通原生桌面应用用 `platform/native`。保留宿主的术语、品牌、数据和权限。

## 读法

`≔` 定义 · `⇒` 若左则右 · `→` 先后 · `∧ ∨ ¬` 且或非 · `≻` 优先 · `+` 并列 · `×` 组合 · `∩` 交集 · `Δ` 允许改 · `≡` 保留 · `≠` 区分 · `≈` 建议起点 · `@` 预设。括号先算。符号只压缩规则，用户可见文字用自然语言。

`[G]` GitHub / Primer 公开资料 · `[W]` Web 标准或实践指南 · 其余为设计建议。要求精确复刻 ⇒ 对齐指定截图、页面版本、身份、主题、视口和缩放，标出推断。项目依赖看锁文件和实际导出，示例值不代表所有版本。

1. 定界 ≔ 任务 × 宿主 × 对象 × 关键动作 × 证据。Δ ≔ 请求 ∩ 授权。≡ ≔ 明确锁定项 + Δ 外的布局、动作与数据契约。仅评审或提示词 ⇒ 只读。仅暗色 ⇒ 保持字号、几何与交互。功能未提供 ⇒ 不伪造入口、权限或成功状态。
2. 定形 ≔ 路径与标题 → 就近工具 → 对齐的内容行 → 次要详情。先用间距、字重、细线建立层级。常规面平整，浮层有深度。主操作每组至多一个，状态配文字或形状。迁移到其他产品时，映射对象关系，勿塞入无关仓库功能。
3. 定态 ≔ 触发 → 立即反馈 → 等待 → 确认 / 失败 / 未知。守住对象 ID、版本、草稿、焦点与返回位置。服务端决定的结果以对应回执为准。截图只能证明可见帧。

## 按需读

优先取一个页面小节 + 本次改变的维度。用下表直读 `references/模块.md` 中的 `## 小节`，或用脚本。遇到新风险再补读。简单调整可直接按上文做。跨轮保留目标、Δ、≡、已选小节、未决状态与证据即可。

|任务|模块与小节|
|---|---|
|需求翻译、迁移、交付|[brief](references/brief.md) resolve · map · output · examples|
|页面骨架、导航、窄屏|[layout](references/layout.md) shell · nav · split · narrow · density|
|明暗、颜色、状态|[color](references/color.md) roles · pairs · states · themes|
|文字、形状、图标|[visual](references/visual.md) type · surface · icons · labels · avatar|
|控件与键盘|[controls](references/controls.md) buttons · fields · choices · menus · dialog · hints · paging|
|反馈与异步|[feedback](references/feedback.md) busy · empty · message · async · batch|
|动效、手势|[motion](references/motion.md) timing · transitions · drag · reduce|
|本地化与 Markdown|[content](references/content.md) voice · cjk · markdown · editor · time|
|代码与文件|[code](references/code.md) repo · tree · blob · history|
|议题、批量、会话|[issues](references/issues.md) list · selection · detail · compose · timeline|
|筛选与检索|[query](references/query.md) filter · search · suggest · results|
|PR 与差异|[review](references/review.md) header · diff · thread · submit · merge|
|Actions 与日志|[actions](references/actions.md) runs · jobs · log · rerun|
|项目与收件箱|[projects](references/projects.md) views · table · board · roadmap / [inbox](references/inbox.md) triage · subscriptions|
|设置、版本发布|[settings](references/settings.md) shell · save · permissions · danger / [release](references/release.md) index · detail · assets · publish|
|个人与组织、图表|[community](references/community.md) profile · organization · discussions · wiki · packages / [charts](references/charts.md) activity · series|
|产品外观分支|[surfaces](references/surfaces.md) home · command · assistant · marketing · desktop|
|无障碍、实现|[access](references/access.md) contrast · focus · keys · targets · announce / [platform](references/platform.md) primer · web · native · canvas · scale|
|验收、截图、误用|[audit](references/audit.md) inspect · matrix · traps · evidence|

## 工具与验收

可选 Python 3.9+ 标准库，从技能目录运行。预设加小节按顺序去重。小节首个引用块是摘要，`--compact` 只取这行。熟悉的任务先取摘要，涉及精确参数、例外、权限或失败恢复时展开对应全文。`--max-chars` 超限返回可缩减的清单，不截断规则。字符数不等于 token 数。

```sh
python scripts/pick.py --list
python scripts/pick.py --find '草稿'
python scripts/pick.py '@pr' '@mobile' --compact
python scripts/pick.py review/thread review/merge
python scripts/pick.py '@pr' layout/narrow --count
python scripts/pick.py issues/list issues/selection feedback/batch --max-chars 2000
python scripts/contrast.py
python scripts/contrast.py '#777777' '#FFFFFF'
```

[主题变量](assets/theme.css) 与 [离线列表](assets/issues.html) 可局部复用。后者使用虚构数据，直接打开，刷新复原。只在需要时读资产。对比工具只检查不透明纯色。

交付前按 Δ 验主路径、失败重试、键盘返回、窄屏长文、主题与减少动态，并回查 ≡。实现 ⇒ 实际变更与测试结果。评审 ⇒ 影响排序 + 位置 + 触发 + 后果 + 证据 + 修复与复测。区分已测、推断和未测。
