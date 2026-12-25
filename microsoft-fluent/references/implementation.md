# Implementation · 对应真实宿主

## winui · Windows App SDK / WinUI 3
[M] 先核对项目 SDK、操作系统、目标框架与窗口类型。支持的版本可通过 Window.SystemBackdrop 设置 MicaBackdrop。Mica Alt 对应 MicaKind.BaseAlt。下例只展示已支持的 WinUI 3 XAML 片段，不能直接复制到 WPF 或 UWP。
```xml
<Window.SystemBackdrop>
    <MicaBackdrop Kind="Base"/>
</Window.SystemBackdrop>
```
- 在有 Microsoft.UI.Xaml 命名空间的 Windows App SDK 窗口上下文中检查类型解析。旧版项目优先已有实现或实色，不能仅为换肤强制升级。使用低层 controller 路径时按官方版本要求检查 IsSupported、配置目标、窗口激活与主题、关闭时资源释放。不要同时使用两条背景路径。
- 先检查整个视觉树的背景。保留基础层可见的标题/导航区域，主要内容用主题层填充。SystemBackdrop 不负责处理标题拖动、焦点或命中。菜单优先系统控件。应用对比度主题、透明关闭和非激活回退应有效。
- 可用 NavigationView、Frame、CommandBar、InfoBar、ContentDialog 等真实控件。导航源单一，事件避免回环。多窗口 ContentDialog 指向正确 XamlRoot，按框架约束串行显示。ThemeResource 跟随主题，核对 HighContrast 资源。
- 最小验证 ≔ 原项目构建 → 打开目标窗口 → 改缩放和主题 → 点击标题栏搜索并拖窗 → 禁透明 → 多窗口退出。非 Windows 环境只报告能验证的部分。

## wpf · WPF / Win32
- .NET 9 的 WPF 引入 Fluent 主题，核对实际目标版本和 ThemeMode 能力。支持时可在 Application 或 Window 选择 System/Light/Dark。示意为 <Application ... ThemeMode="System">。旧 WPF 保留现有 ResourceDictionary 与样式，不把 WinUI XAML 资源直接粘贴过来。
- 动态切换用项目兼容的动态资源或主题机制。ControlTemplate 保留命名部件、焦点、验证、默认按键和 UI Automation。命令沿用 ICommand / CanExecute 与原绑定，避免点击处理器再调用一次业务。
- Win32 需要原生 backdrop 时查目标系统支持的 DWM 属性、窗口样式和渲染路径。先检测能力与返回值，失败进入中性实色。不能用全局透明窗口换取视觉相似却丢失缩放、命中与无障碍。
- 自定义 WindowChrome 需测窗口按钮、系统菜单、边缘缩放、最大化保留任务栏、跨 DPI、Alt+Tab 与高对比。已有原生标题可满足时不替换。

## react · Fluent UI React 与通用 Web
- 先查依赖清单、样式层级和 provider。Fluent UI React v9 常用 @fluentui/react-components 的 FluentProvider、webLightTheme、webDarkTheme、tokens、makeStyles。v8 的主题和样式 API 有区别，不自动混装两个版本。
```tsx
import { Button, FluentProvider, webDarkTheme, webLightTheme } from "@fluentui/react-components"
function Save({ dark, busy, save }: {dark:boolean, busy:boolean, save:()=>void}) {
  return <FluentProvider theme={dark ? webDarkTheme : webLightTheme}>
    <Button appearance="primary" disabled={busy} onClick={save}>
      {busy ? "正在保存" : "保存更改"}
    </Button>
  </FluentProvider>
}
```
- 仅演示主题和控件连接。真实项目把 Provider 放在对应应用根，save 函数持有真实防重、错误、焦点和回执。不要为每个按钮嵌套主题。确认 Portal、菜单与 Dialog 的主题和方向一致。
- 无组件库时用原生语义与本包 CSS 变量。使用逻辑属性、容器查询、:focus-visible、prefers-reduced-motion 和 forced-colors。避免全局样式污染。高对比下用 outline/border 表达焦点与边界。
- 页面 Web 版只承诺 Fluent 视觉关系，CSS 背景效果不等于 Windows 系统材质。渲染用户输入用安全文本和经过处理的 Markdown，不能执行输入中的脚本。

## desktop · Electron / WebView / 自绘
- Electron 先核对实际 Electron 版本、Windows 版本和 BackgroundMaterial 能力。宿主负责原生窗口材质，渲染层负责内容层，CSS 的背景若完全不透明会遮盖底面。实际能力不足时用实体回退。保留上下文隔离、权限、CSP 和原有进程边界。
- 无框窗口拖区与控件交互区互斥，搜索、菜单与按钮排除拖动。保留操作系统手势与标题栏保留宽度。WebView 不默认承担顶层窗口职责。系统主题、DPI 和输入法桥接按现有宿主实现。
- Qt、游戏 HUD、OpenGL 等自绘按语义角色映射画笔和材质。坐标变换、裁剪、输入与滚动一致。只在允许的局部区域做采样，优先缓存稳定背景。高频工作面保留实体底，不靠整屏模糊建立层次。
- 读屏、系统材质、字体加载、帧率和键盘行为必须在对应平台验证。浏览器示例不能证明原生效果。
