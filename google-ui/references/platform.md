# Platform · 按已有技术栈适配

## web · Web / Electron / React / Vue
- 读取现有主题入口、弹层根、状态存储、键盘策略和组件库。选择同一 token 来源，保持项目包管理器。样式修改不要替换路由、网络层、打包器或框架。
- 已使用 MUI / Angular Material / Web Components ⇒ 对照已安装版本查主题插槽。库名含 Material 不保证具备所有 M3 组件。先用公开主题接口，再写针对组件的局部覆盖。
- 普通 Web ⇒ 将生成的 .gu 变量作用于明确工作区，portal 根同步 theme/computed variables，系统暗色采用 auto，手动选择优先。局部派生用 CSS 自定义属性，避免直接污染 :root。示例 CSS 仅含 token，无全局 reset。
- 文档区用 main/nav/aside、button、form、details、dialog 等原生元素。用逻辑方向属性、容器查询、:focus-visible、prefers-reduced-motion。给不支持的能力提供正常流回退。
- 组件 key 绑定实体 ID。请求在生命周期内清理，回调绑定操作身份，保留 IME、光标、选区和滚动。不要把整个会话设置为 live region。
- Electron 保留拖窗区、原生快捷键和可访问标题栏。可交互区域排除拖窗。WebView 测系统字体、缩放和输入法。静态原型不请求真实账户或凭证。

## compose · Android / Jetpack Compose
- 先确认 Gradle/BOM、Material3 与 adaptive 依赖支持的 API。只使用目标版本可用的组件。实验性 API 需满足项目约定，否则稳定控件配自定义主题。
- 在 MaterialTheme 统一 colorScheme、typography、shapes。API 31+ 且产品允许时使用 dynamicLightColorScheme / dynamicDarkColorScheme，否则回退静态亮暗配对。固定色品牌在两方案各自测对比。
- 使用实际窗口尺寸类，导航与 list-detail 模式由可用空间决定。Scaffold 提供的内容 padding、系统栏与 IME inset 分配唯一负责层。勿重复补安全区。
- 状态提升到合适作用域。rememberSaveable 只存可保存的小型 UI 状态，长任务、领域数据和持久草稿按应用架构管理。LazyColumn 指定稳定 key，焦点随返回恢复。
- 使用 dp 布局、sp 字体。长标签不依赖固定高度，支持字体放大。装饰图标 contentDescription 可为 null，独立操作提供可本地化名称。开关行合并语义时防止两个点击目标重复播报。
- 位置形变与颜色变化分离，遵循系统动画倍率。真实回退、TalkBack、硬键盘、旋转、分屏和进程恢复根据范围实测。

## flutter · Flutter
- 核对 SDK 与项目 ThemeData。使用 colorScheme、textTheme、组件主题和需要的 ThemeExtension。亮暗可从同一品牌种子派生，覆盖颜色时同步验证 on 角色。
- 依据 LayoutBuilder 可用约束选 NavigationBar、Rail 或 Drawer。嵌套式场景测父容器。SafeArea、键盘 viewInsets 与 Scaffold 尺寸调整只处理一次。
- 列表绑定稳定 Key，编辑控制器、焦点和滚动控制器在拥有者生命周期内复用与释放。异步结果更新前核对生命周期和操作身份。
- 优先 Material 控件的语义、波纹与触控尺寸。自定义绘制同步 Semantics、Focus 和 Shortcuts/Actions。遵循文本缩放与减少动效偏好，验证 Material 主题与系统导航兼容。

## canvas · 原生桌面与自绘 UI
- WinUI、Qt、SwiftUI 或游戏渲染应复用原生命周期和系统输入。把角色映射到资源、画笔、材质与状态，不要强行嵌入网页实现。设计意图可移植，CSS 数值按实际 DPI 和字形测量重算。
- 三个坐标空间 ≔ 逻辑布局、渲染像素、指针位置。共享同一变换与逆变换，父级裁剪与子级命中取交集。滚动、缩放、动画中也检查。
- 字形缓存按字体、字号、比例和语言失效。静态背景与动态内容分离，避免每帧重建路径或测整篇正文。在实际帧预算内先减装饰采样。
- 布局读服务器或应用已有数据。不能用帧插值伪造状态、进度或确认。动效时钟与业务更新分离。宿主缺少读屏桥接时明确限制，不虚报无障碍支持。
