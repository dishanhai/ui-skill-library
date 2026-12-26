# Ore UI 的证据与适用边界

核对日期 2026-12-26。查具体行为先找目标客户端版本、平台和 GUI Scale。跨版本材料可以解释设计动机，不能拼成某一版本的完整界面。下表最后一列都是本包的设计或测试建议。

## 先分清三种材料

- **官方说明** 指开发团队的文章、公开源码与产品变更记录。修复记录能证明某个版本处理过该问题，不能证明所有平台现在都具备该行为。
- **界面观察** 区分实际看过的界面截图、只读到的网页结构及公开图注。社区材料单独标明。静帧不用于反推逻辑像素、时长、热区或状态优先级。
- **本包推导** 包括八条原则的命名、Classic / Industrial / Cosmic 三套配色、组件尺寸、整数栅格、动画数值、响应式断点、组件状态矩阵和评分权重。它们都可根据宿主、平台与用户目标调整。W3C 的 Web 要求另列。

## 官方工程资料

| 来源与定位 | 原文能证明什么 | 如何使用 |
|---|---|---|
| [Mojang/ore-ui](https://github.com/Mojang/ore-ui) · main，README 的 What is this?、Packages、Documentation | Mojang 将它描述为游戏 UI 的部分 Web 基础设施。列出 Bedrock、React、TypeScript 和已公开的 React Facet。该处的手柄导航包仍标为后续计划 | 先确认宿主组件、输入和数据订阅的归属。仓库没有给出可直接套用的完整 Bedrock 皮肤、字体授权或 53 项组件规格 |
| [React Facet](https://react-facet.mojang.com/) · 首页，未限定客户端版本 | 介绍基于可观察状态的 React 游戏 UI 更新，以及对原生端共享对象引用的支持 | 在已有技术栈内缩小高频更新范围，例如只让电量读数与进度响应变化。无需为视觉风格换框架 |
| [Introduction to DataDriven UI](https://learn.microsoft.com/en-us/minecraft/creator/documents/scripting/intro-to-ddui?view=minecraft-bedrock-stable) · Microsoft Learn，2026-05-05，CustomForm、MessageBox 和回调示例 | Bedrock 脚本表单展示文本框、下拉、开关、滑块和双按钮对话框。表单可在保持打开时响应变化 | 如果项目实际使用 Bedrock 脚本，先核对模块版本与支持能力。表单 API 的存在不能推断任意皮肤都可替换 |

## 官方设计过程和可复测案例

| 场景与来源 | 开发团队说明 | 应转为的具体检查 |
|---|---|---|
| 新建世界 · [Creating “Create New World”](https://www.minecraft.net/en-us/article/creating-create-new-world) · 2022-05-24，可用性研究、初稿和第二次迭代 | 玩家看不清开关状态，滚动可能误改参数，术语难懂。团队调整状态、对比、结构及选项说明，并多轮测试原型。当时仅向部分 Windows 10 与 Xbox 玩家推出 | 不看颜色也能分辨开关。滚轮掠过滑块时只滚列表。模拟距离等设置旁直接说明变化的后果。用新玩家完成创建所需的步骤验收 |
| 世界选择 · [Beta & Preview 1.20.30.22](https://feedback.minecraft.net/hc/en-us/articles/18619357250701-Minecraft-Beta-Preview-1-20-30-22) · 2023-08-17，Updated Play Screen | 预览版试验响应式世界组件，拆开新建与从模板创建，并区分好友和 Realms | 为新建、套用模板、进入已有世界分别写出路径。这里属于预览阶段，不能照搬其标签数量 |
| 世界与联机入口 · [Bedrock 1.21.60](https://feedback.minecraft.net/hc/en-us/articles/34034576387469-Minecraft-1-21-60-Bedrock) · 2025-02-11，Play Screen | 当时分为 Worlds（本地与局域网）、Realms、Servers，好友入口右上，按平台分批推出 | 同名世界切换来源时保持稳定 ID。窄屏重排后仍可发现好友、模板和编辑入口。不要把该版本右上位置设成跨产品硬规则 |
| 设置与输入框 · [Bedrock 26.0](https://www.minecraft.net/en-us/article/minecraft-26-0-bedrock-changelog) · 检索 MCPE-229178、MCPE-230779、Extra large UI | 修复悬停错误获取输入焦点、失焦后无法输入和超大界面缩放错误 | 键盘编辑 A，移鼠标到 B，键入仍去 A。之后显式聚焦 B，应能编辑。切大字号后重新命中同一行 |
| 成就 · [Bedrock 1.16.210](https://feedback.minecraft.net/hc/en-us/articles/360057677072-Minecraft-1-16-210-Bedrock) · Achievement Screen | 记录概要、详情、奖励框和锁定外框，也记录输入提示挡住详情与滚动条的问题。当时有平台和旁白条件例外 | 提示行占据布局空间。最后一项详情、锁定条件和滚动条同时可见。切换网格或列表后保留当前成就 |
| Realms · [Bedrock 26.30](https://www.minecraft.net/en-us/article/minecraft-26-30-bedrock-changelog) · Realms、Realms Hub | 处理成员加载前误闪空列表、角色不能执行清空却能点击、保存后退出异常，以及存档操作展示了错误对象大小等问题 | 测慢响应、空结果、拒绝、目标切换。弹窗核对所选存档 ID 和容量。只有加载完成且确实为零才展示空态。服务端验证始终保留 |
| 界面演进 · [Bedrock 26.50](https://www.minecraft.net/en-us/article/minecraft--bedrock-edition-26-50-changelog) · User Interface | 新增成就网格选项，更新亮度界面与聊天设置下拉项，处理世界按钮文字截断、物品拖动层级、设置纵向导航旁白及心愿单错误与空态 | 用长译名、投入槽上方的拖影、键盘逐行导航、服务不可达分别验收。不要将网络错误解释成空结果 |
| 多输入 · [Minecraft Accessibility](https://www.minecraft.net/en-us/accessibility) · Core accessibility settings、Bedrock Edition，另见上一行的 26.50 | 官网列出键盘、触摸、手柄导航及旁白、GUI 缩放。26.50 还涉及滚轮、触摸与鼠标切换、窗口化 Android 命中、肩键翻页及暂停页首焦点朗读 | 同一任务分别以键鼠、手柄、触摸完成，切换输入不丢选择，带标题栏时复测坐标。肩键只作快捷方式，仍保留可见翻页动作 |

## 已目检的界面截图

通过隔离浏览器查看下列原网页中的截图。中列只列可见事实，右列才是本包的解释和建议。教程作者叠加的彩框、箭头、编号和遮罩均排除在设计依据外。

| 截图与定位 | 可见事实 | 本包如何运用 |
|---|---|---|
| [Microsoft Learn · Create Custom Grass Blocks](https://learn.microsoft.com/en-us/minecraft/creator/documents/resourcepack?view=minecraft-bedrock-stable) · 2026-01-28 更新，Test the pack 第 7 步后，游戏版本未注明 | 顶部同时显示 Create New World 与 Resource Packs。左侧有世界预览、创建与分类入口。右侧 My Packs 展开，缩略图、名称、大小和 Activate 归到同一项，其他折叠标题仍可见 | 可借鉴「创建上下文留在左边，局部操作紧邻对象」。图片没有证明界面采用哪代渲染器，不能拿这张图标定新版 Ore UI |
| 玩家 [プレイ画面が変わった](https://note.com/omastu7crafter/n/n06f5df29bf1b) · 2025-04-16，正文第一张，构建未注明 | Worlds 标签下有短线，同时 Realms 外有亮色矩形。两端有 L/R，底栏分列返回与打开提示。世界行依次显示缩略图、名称与模式、大小和日期、独立编辑区 | 两个位置可同时有不同标记。可让短线指示当前页，外框指示移动焦点。静帧本身不能证明切页时机。检查手柄移到下一页签后原选择仍可辨识 |
| 同一篇第二张，Realms Plus 通知 | 背景变暗，居中矩形弹窗顶部有标题与关闭，插图和正文区右侧有滚动条，底部继续按钮与正文区分离，另有手柄关闭提示 | 长译文只滚动内容区。低高度时确保继续和关闭都可达。该图是通知，不能推断成员管理的权限流程 |
| [MiniaTuria · Bedrock 安装教程](https://miniaturia.club/en/tips/installation-addon-survival/) · 第 2 节图 3、6，同页主菜单图可见 v1.21.71，其他图未逐张标版本 | 世界网格上方并排放置绿色 Create new world 和浅色 Import world。卡片上图下文，编辑入口独占底行，模式与实验标签在名称下方 | 对照上一份玩家列表截图可提取共同字段。跨布局保留数据与编辑动作，不能据两图推定是窗口宽度自动触发了切换 |
| 同一教程第 2 节图 4、7、8、9 | Edit World 左边有预览、Play、Play on Realms 与分类。右边模式和难度用横排选项，选中面绿色并有短线，下方带说明。Duplicate world 浅色，Delete world 红色。资源管理把 Active、Available 与逐项操作分开 | 区分任务主操作、当前值与危险操作。复制与删除应分别命名并确认目标。颜色之外保留位置、标记和动词 |

## 正文、网页结构与图注

| 材料 | 实际可读信息 | 应用边界 |
|---|---|---|
| 官方网站 [Minecraft 首页](https://www.minecraft.net/en-us) · 当次英文页面，主导航、活动区与 Gameplay Trailers | 站点把游戏、商店、探索和社区分组。活动区使用场景配图、短标题、描述与动作链接。预告片按作品切换，配相应链接 | 可借用场景与短动词建立主次。游戏设置应优先保证扫描密度与直接操作，宣传页的整幅画面不必带入 |
| [新建世界设计文章](https://www.minecraft.net/en-us/article/creating-create-new-world) · 正文图注顺序 | 文中可分别定位当时的新页面、原有长滚动设置区、讨论草稿与后续迭代 | 不把中途稿当最终规范。对照旧版长列表检查是否把高频操作埋到末尾 |
| [音频设置讨论](https://feedback.minecraft.net/hc/en-us/community/posts/36960637452557-Let-s-talk-about-our-updated-audio-settings-Bedrock) · 置顶首帖，页面标注 2025-09-01，已编辑 | 帖文提到逐项说明、滑块响应与音频设置示例图。页面标示作者为 Registered User | 只作界面背景。社区评论和主观流畅感不能证明触控阈值、动效时长或性能提升 |
| 社区 [Minecraft Wiki · Ore UI](https://minecraft.wiki/w/Ore_UI) · 修订 3959479，Design system、Usage、Control icons | 条目将 **Ore UI Developer Pages** 定位为 Bedrock 开发模式内的展示区，列出多组控件图注、控制器提示和使用场景 | 这是社区对开发界面的记录。未进入开发模式，不据此声称有官方公开控件网站或所有版本均可打开的开发入口 |
| 社区 [Font](https://minecraft.wiki/w/Font#Bedrock_Edition) · 修订 3940826，Bedrock Edition，及 [Ore UI 控件目录](https://minecraft.wiki/w/Ore_UI#Design_system) | 前者将 Minecraft Ten 列为部分菜单标题字，Mojangles 列为常用像素字。后者图注也区分 Hero 和 Primary 的字形角色。官方 [Bedrock 1.16.0](https://feedback.minecraft.net/hc/en-us/articles/360044928311-Minecraft-Nether-Update-1-16-0-Bedrock) 的 MCPE-45857 只确认当时默认聊天字体改回 Mojangles | 展示字留给短标题，正文和本地化优先可读性。字体角色不等于分发许可，也不保证中文覆盖 |

## 从控件目录补齐测试

下面左列来自上述 Wiki 的 Design system 图注，右列是本包增加的验收问题。完整的 16 种状态及其适用性见 [交互状态](interaction-states.md)，每个组件的实现策略见 [组件规范](components.md)。

| 图注明示的对象 | 本包要求逐项验证 |
|---|---|
| Hero 绿色配 Minecraft Ten，Primary 绿色配 Mojangles，Secondary 白色，Destructive 红色 | 按住移出再松开是否取消，焦点框会否被位移裁掉，加载中重复确认能否导致二次操作，危险动作能否退出 |
| Checkbox、Radio、Toggle、Toggle button、Tab | 键盘焦点移到未选项目时，已有选择能否辨认。互斥范围与多选范围是否一致。只读或禁用时是否仍解释原因 |
| Dropdown、Slider、Text field | 展开时方向键由谁接收。拖动中丢失捕获如何恢复。输入法候选确认会不会误提交。错误是否保留草稿 |
| Modal、Tag 变体 | 弹层关闭后是否回到触发者。标签是否仅承担说明职责，避免把静态标签做成按钮 |

**观察限制**　官方新建世界文章的图片未能在本地浏览器中加载。Developer Pages 依据 Wiki 原文与图注，未直接目检其整套状态图。未在 Bedrock 客户端逐帧取样。若下游项目要求对齐某一版本，先取得目标构建可用的截图、输入记录和授权范围，再记录分辨率、GUI Scale、输入方式与状态序列。包内示例预览只展示本包实现。

## 独立的 Web 可访问性依据

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) 的 1.4.3 和 1.4.11 分别约束文本与识别控件或状态所需的视觉信息。普通文本通常至少 4.5:1，大号文本和必要的非文本信息通常至少 3:1。禁用控件等例外见原文。
- 同一规范的 2.5.8（AA）通常为 24×24 CSS px，2.5.5（AAA）通常为 44×44 CSS px，各自有例外。2.5.7 要求非必要拖动提供单指针免拖动路径。游戏逻辑单位要先换算，不能直接据此宣称符合 WCAG。
- [WAI-ARIA APG 键盘指南](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) 的 Focus VS Selection 与自动选择章节讨论漫游焦点及延迟切页。[模态对话框模式](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) 给出焦点圈定、Escape、危险流程初始焦点和关闭后恢复建议。APG 用于实现参考，不能代替辅助技术实测。
