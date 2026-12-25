# Brief · 让规则可复用

## grammar · 可选的结构化输入
接受自然语言、表格、已有代码或以下短式。用户无需填写模板。符号仅作公开约定，保留既有变量名和业务词。遇到无法确定的缩写先读邻近定义。
```text
task   ≔ explain | prompt | spec | build | patch | audit
base   ≔ Search | Workspace | Pixel | Gemini | host
scope  ≔ Δ{target.layer,...} + ≡{mustPreserve,...} + ¬{exclude,...}
env    ≔ surface × viewport × input × locale × scheme × motion
state  ≔ source --event[guard]→ target / effects / fallback
verify ≔ given → action → observable result
```
- 层可取 layout/type/color/icon/art/motion/copy/behavior。Δ 是允许改动的集合，不代表每项必须改。≡ 包括隐含依赖，例如仅调字号也要保护命中与裁剪。排除项作用于对应层。
- 明确指向同一属性且冲突 ⇒ 先遵循更具体、较新的用户限制，保留真实约束。无法同时满足时给出一处具体冲突及可行选择。无关部分继续。不要求用户提供内部代号。
- 例 ≔ patch · host + Pixel@motion · Δ{toggle.motion} ≡{layout,labels,handler,network} ¬{overshoot} · verify reduced→toggle→value+focus stable。
- 自然语言等价表达为“只改开关动效，保持布局、文本、业务和请求。普通模式平滑移动，减少动态时直接到目标，焦点不变。”
- 交接时只保留决定、证据和未决项。禁止将符号、规则编号、推理过程或内部检查清单写进面向用户的界面。

## outputs · 产出契约
- explain ⇒ 给最有辨识度的设计关系、一个产品例子和可落地建议。用户问来源或当前行为时核对官方页面、版本与平台。
- prompt ⇒ 交付可直接投喂的提示词，含产品/任务、关键构图、状态、字体与颜色角色、明确排除、验收。图像提示词与工程约束分开，静帧不可验证的行为放交互说明。
- spec ⇒ 页面结构 → 组件角色及状态 → 断点降级 → 事件与失败 → 验收。包含数值时标明项目值、标准或建议。需求未定的业务参数保持未定。
- build / patch ⇒ 读取真实实现，先形成最小工作路径，再替换样式与反馈。交付可运行的目标，复核保留项与回归，报告实际修改、验证和缺口。禁止用概念说明代替用户要的实现。
- audit ⇒ 结论按影响排序，给证据、定位、后果、修正与复测。只读请求不能改动。只问样式时别扩写商业、品牌或运营方案。

## examples · 任务变换样例
1. “只把文件夹页改成 Drive 风格，保持现有左侧过滤器。” ⇒ Workspace@surface + workspace/list。过滤位置、字段、排序与行为不变。用 sheet 承列表，accent 表示选中，动作在行尾常驻可达。测试长名称与筛选后的多选。
2. “仅给输入框加 Gemini 光效，禁紫色、禁模糊。” ⇒ host + Gemini@signal。把项目色调的明暗变化限制在局部边缘。仅在真实 pending 播放。无事件源保留静态，不新增请求。
3. “Android 设置要活泼，关闭动画也能用。” ⇒ Pixel + workspace/settings。组内接缝小圆角，选中同时有位置和语义。关闭动画直接显示结果。失败恢复到确认值。
4. “给搜索建议加键盘，只修这个。” ⇒ Search@suggest。改输入与弹层的活动项关系，原查询、网络与样式均不变。IME 选词后不重复提交，Esc 先关建议。
5. “用 Google 登录，界面保持原样。” ⇒ 仅身份集成，不触发视觉改造。若显式调用本技能，仍服从保持原样。
6. “审查一张深色聊天截图。” ⇒ Gemini + audit/inspect。仅报告可见层级、裁剪及可估计的对比风险。把实机输入、停止响应和读屏列为待测。
7. “展示一组 Google 风格图片提示词。” ⇒ 按单张目标定视口、主体、对齐、文字占位和必要状态。避免写入不可见技术细节与互相矛盾的镜头要求。
8. “将 Gemini 的编辑器放进 Workspace，但保留现有表格密度。” ⇒ Workspace@layout + Gemini@composer。入口局部强调，表格读序、列宽、操作热区与筛选保持。
