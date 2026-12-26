# Implementation · Match the actual host

## winui · Windows App SDK / WinUI 3
[M] First check the project SDK, operating system, target framework and window type. Supported versions can set MicaBackdrop through Window.SystemBackdrop. Mica Alt corresponds to MicaKind.BaseAlt. This XAML fragment applies only to supported WinUI 3 versions. Do not copy it directly into WPF or UWP.
```xml
<Window.SystemBackdrop>
    <MicaBackdrop Kind="Base"/>
</Window.SystemBackdrop>
```
- Check type resolution in a Windows App SDK window with the Microsoft.UI.Xaml namespace. For older projects, prefer the existing implementation or solid colors. Avoid forcing an upgrade solely for restyling. For a low-level controller, follow official version requirements for IsSupported, target configuration, window activation and theme, and resource cleanup on close. Never use both backdrop paths at once.
- Check backgrounds throughout the visual tree first. Leave the base visible in title/navigation regions and use theme layer fills for main content. SystemBackdrop leaves title dragging, focus and hit testing to other mechanisms. Prefer system menus. Ensure contrast themes, disabled transparency and inactive-window fallbacks work.
- Use actual controls such as NavigationView, Frame, CommandBar, InfoBar and ContentDialog where available. Keep one navigation source and avoid event loops. In multiple windows, target the correct XamlRoot for ContentDialog and show dialogs serially as required by the framework. Use ThemeResource for theme changes and verify HighContrast resources.
- Minimum check ≔ build the existing project → open the target window → change scale and theme → click title-bar search and drag the window → disable transparency → exit multiple windows. Outside Windows, report only what you can verify.

## wpf · WPF / Win32
- .NET 9 introduced a Fluent theme for WPF. Check the actual target version and ThemeMode support. Where supported, choose System/Light/Dark on Application or Window, e.g. <Application ... ThemeMode="System">. For older WPF, keep existing ResourceDictionary entries and styles. Avoid copying WinUI XAML resources directly.
- For dynamic switching, use project-compatible dynamic resources or theming. Preserve named parts, focus, validation, default key handling and UI Automation in ControlTemplate. Reuse ICommand / CanExecute and existing bindings. Avoid calling business logic again in a click handler.
- For a native Win32 backdrop, check the target OS's DWM attributes, window styles and rendering path. Probe capabilities and return values first. Fall back to a neutral solid color on failure. Avoid global window transparency that sacrifices scaling, hit testing or accessibility for visual similarity.
- For custom WindowChrome, test caption buttons, system menu, edge resizing, taskbar visibility when maximized, cross-DPI movement, Alt+Tab and high contrast. Keep the native title bar when it meets requirements.

## react · Fluent UI React and general web apps
- Check dependency manifests, style hierarchy and providers first. Fluent UI React v9 commonly uses FluentProvider, webLightTheme, webDarkTheme, tokens and makeStyles from @fluentui/react-components. Theme and style APIs differ in v8. Avoid automatically installing both versions together.
```tsx
import { Button, FluentProvider, webDarkTheme, webLightTheme } from "@fluentui/react-components"
function Save({ dark, busy, save }: {dark:boolean, busy:boolean, save:()=>void}) {
  return <FluentProvider theme={dark ? webDarkTheme : webLightTheme}>
    <Button appearance="primary" disabled={busy} onClick={save}>
      {busy ? "Saving" : "Save changes"}
    </Button>
  </FluentProvider>
}
```
- This example shows only how a theme connects to a control. In production, place the Provider at the corresponding app root. Handle duplicate prevention, errors, focus and acknowledgments in the real save function. Avoid nesting a theme around each button. Confirm that Portal, menus and Dialog share theme and direction.
- Without a component library, use native semantics and this package's CSS variables. Use logical properties, container queries, :focus-visible, prefers-reduced-motion and forced-colors. Avoid global style leakage. In high contrast, use outline/border for focus and boundaries.
- For web pages, promise only Fluent visual relationships. CSS background effects cannot establish native Windows materials. Render user input as safe text and sanitized Markdown. Never execute scripts from input.

## desktop · Electron / WebView / custom drawing
- For Electron, check the actual Electron and Windows versions and BackgroundMaterial support first. The host owns native window materials. The renderer owns content layers. A fully opaque CSS background can hide the base. Use a solid fallback if capabilities fall short. Preserve context isolation, permissions, CSP and existing process boundaries.
- Keep frameless window drag regions separate from interactive controls. Exclude search, menus and buttons from dragging. Preserve OS gestures and title-bar insets. WebView does not own top-level window duties by default. Follow existing host integration for system themes, DPI and IMEs.
- For custom drawing in Qt, game HUDs or OpenGL, map brushes and materials by semantic role. Keep coordinate transforms, clipping, input and scrolling consistent. Sample only permitted local regions and prefer caching stable backgrounds. Use solid backgrounds for frequently updated work surfaces. Avoid using full-screen blur to create depth.
- Verify screen readers, system materials, font loading, frame rate and keyboard behavior on their respective platforms. A browser example cannot establish native effects.
