# 将规范接入现有工程

按项目选一条路径。浏览器可直接打开 [组件展示](../examples/component-gallery.html) 和 [设置](../examples/settings.html)。Canvas、React 与模组接线是移植示例，不能据此推断某个项目已经支持这些运行时。

## 先确定归属

| 先查哪一层 | 要确定的事实 | 最小改动 |
|---|---|---|
| 入口与退出 | 哪个菜单、路由或快捷键创建页面，谁负责返回、重建和释放 | 复用原入口和导航栈。记录原动作、条件和快捷键，再逐项映射 |
| 状态与权限 | 设置是本地草稿、立即生效还是服务端控制，现有回执如何识别 | 适配读模型和动作接口。不要在渲染器内创建第二份库存、权限或业务状态 |
| 组件与主题 | 项目已有哪些按钮、槽位、主题键、字体和输入路由 | 优先扩展样式或皮肤。保留原角色、语义、文案键、命中和旁白 |
| 渲染器 | 坐标、剪裁、图集、层级、资源重载及线程由谁管理 | 先移植一行带按钮的真实设置，验证各缩放和输入，再铺开 |
| 打包 | 宿主与映射版本、客户端专属依赖、资源命名、网络兼容范围 | 在现有构建入口验证每个目标。不要为了这套样式引入另一前端框架 |

**令牌契约。** 以 [tokens.json](../assets/tokens.json) 为可移植输入。加载时按 `version` 判断兼容，未知版本报错。主题 ID 只在已注册集合选择，默认 `classic`。例如 `themes.classic.primary` 对应浏览器 `--ore-primary`。`geometry` 是逻辑 px，`motion` 是 ms。校验所需键、有限非负数值和颜色格式。主题失败回到最后完整可用主题并报告诊断，禁止把部分新值写进默认主题。原生工程可在构建期转成宿主颜色和尺寸表。离线网页直接载入 [ore-ui.css](../assets/ore-ui.css)，不要让双击打开依赖远程 CSS、模块服务器或运行时请求本地 JSON。改完映射后读取三个主题的计算样式与 JSON 逐项比较。

**组件组合。** 以 `Action` 为例，外层负责稳定身份、语义、命中与焦点，内层负责底座、面、图标、标签和进行中标记。按钮强度只换语义色。把 `pressed` 作为短暂输入，把 `checked` 或 `selected` 交给数据源，把 `focusVisible` 交给输入系统。三者可并存。完整优先级见 [状态矩阵](interaction-states.md)。

## HTML、CSS、JavaScript

放在与示例同级的 HTML 中可切换一段本地预览。原生按钮统一鼠标、触摸、键盘和辅助技术的激活路径。`click` 负责提交，按下事件只做视觉反馈。手柄确认也只转一次激活。避免同时监听 `keydown` 和 `click` 两次修改数据。[原生按钮](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) 与 [指针事件](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) 的触发机制见 MDN。

```html
<!doctype html>
<html lang="zh-CN" class="ore" data-theme="classic">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>读数预览</title>
<link rel="stylesheet" href="../assets/ore-ui.css">
<style>
  body { padding:16px; background:var(--ore-background); color:var(--ore-text-primary) }
  #units span { inline-size:1em; visibility:hidden }
  #units[aria-pressed=true] span { visibility:visible }
</style>
<button id="units" class="ore-button primary" type="button"
        aria-pressed="false" aria-controls="reading">
  <span aria-hidden="true">✓</span>完整读数
</button>
<output id="reading" for="units">1.2 kW</output>
<script>
  const units = document.getElementById('units');
  const reading = document.getElementById('reading');
  units.addEventListener('click', () => {
    const full = units.getAttribute('aria-pressed') !== 'true';
    units.setAttribute('aria-pressed', String(full));
    reading.textContent = full ? '1 200 W' : '1.2 kW';
  });
</script>
</html>
```

示值为固定换算样例。真实读数应由同一源格式化。普通不可用按钮用原生 `disabled`。若需要保留焦点并解释原因，`aria-disabled` 仍需在统一动作入口拦截点击、快捷键和程序触发，旁边显示原因。[MDN 对 aria-disabled 的说明](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled) 解释了语义与行为的区别。

## React / TypeScript

在已有 TSX 工程中加载同一份 CSS，并把 `ore` 类加到界面根容器。让父组件持有视图偏好，每次更新只接收一个意图。用稳定实体 ID 作列表 key，避免按焦点下标或主题名重挂载控件。翻译从宿主传入。下面的父级可把 `onToggle` 绑定到 `() => setFull(v => !v)`，并根据同一 `full` 渲染读数。[React 的 TypeScript 文档](https://react.dev/learn/typescript) 说明了 props、事件和状态类型。

```tsx
type UnitsProps = {
  label: string
  full: boolean
  readingId: string
  onToggle: () => void
}

export function Units({ label, full, readingId, onToggle }: UnitsProps) {
  return (
    <button type="button" className="ore-button primary"
      aria-controls={readingId} aria-pressed={full} onClick={onToggle}>
      <span aria-hidden="true" style={{ width: "1em" }}>{full ? "✓" : ""}</span>
      {label}
    </button>
  )
}
```

远端动作则用可区分的 `idle / pending / unknown / rejected / confirmed` 状态替代本地切换。入口同步检查现有在途操作，随后再调度渲染。不要在每次组件渲染或动效结束时发送请求。何时解除锁定见 [游戏面板](game-ui.md)。

## Canvas 与 SVG

用 DOM 控件负责任务和旁白，Canvas 画材质或复杂场景，SVG 画简单图标。不要在画布上保留一套可点击热区，又让覆盖其上的 DOM 重复接收同一手势。纯画布应用需把同一节点树的名称、角色、值、状态、焦点和动作暴露给宿主可访问性桥。

以下函数供**无边框、无内距、CSS 已确定宽高**的独立画布绘制一个已解码的 16×16 位图。画布过小时返回 false，由调用者改用更小图标或文字。绘图坐标直接采用缓冲像素。容器尺寸或像素比变化时重新调用，避免在同一上下文上反复乘倍率。[MDN 的高清 Canvas 示例](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas) 提供了缓冲区与 CSS 尺寸分离的依据。

```js
function paintIcon(canvas, bitmap) {
  const box = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(box.width * dpr), h = Math.round(box.height * dpr);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const size = 16 * Math.floor(Math.min(w, h) / 16);
  if (!ctx || !size) return false;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(bitmap, Math.floor((w-size)/2), Math.floor((h-size)/2), size, size);
  return true;
}
```

SVG 示例为原创 8 格减号。在已有文本的按钮内隐藏装饰语义。纯图标按钮在外层提供动作名称，再扩大外部命中框。用整数闭合区块，避免居中描边跨半格。

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"
     width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
  <path fill="currentColor" d="M1 3H7V5H1Z"/>
</svg>
```

## Java 与 Minecraft 加载器

先从构建配置和实际依赖确认游戏版本、加载器、映射、客户端源集、屏幕父类及已有共享 UI 组件。下面是**各自独立的文档快照**，切换版本需重新确认。不要把同名方法、参数顺序、坐标系或网络宽度跨行照搬。

| 文档目标 | 接入位置和行为 | 易错检查 |
|---|---|---|
| [Forge 1.20.1 Screens](https://docs.minecraftforge.net/en/1.20.1/gui/screens/) | 客户端 `Screen.init` 依当前宽高创建控件。`addRenderableWidget` 同时加入交互、旁白和绘制。`GuiGraphics` 处理图形与剪裁。容器界面在客户端模组事件总线的 `FMLClientSetupEvent` 中经 `enqueueWork` 调用 `MenuScreens.register` | 恢复 `PoseStack` 和剪裁，别把已经缩放的鼠标再换算一次。保留父类控件、槽位与提示的绘制顺序 |
| [NeoForge 1.21.6–1.21.8 Screens](https://docs.neoforged.net/docs/1.21.8/gui/screens/) | 在物理客户端的模组总线 `RegisterMenuScreensEvent` 注册容器界面。`GuiGraphics` 向 `GuiRenderState` 提交，位姿为 `Matrix3x2fStack`，按提交与渲染阶段区分 | 自定义提交要带正确变换后的 bounds 和剪裁快照。按层组织覆盖，`nextStratum` 单向前进。不要照搬旧版 Z 平移技巧 |
| [Fabric 1.21.11 Custom Screens](https://docs.fabricmc.net/1.21.11/develop/rendering/gui/custom-screens) | 该页是普通客户端界面。示例映射中在 `init` 加控件，在 `render(GuiGraphics, int, int, float)` 保留父类渲染 | 若项目映射不同，先查项目同类。涉及库存仍接原服务端菜单，普通界面示例没有授予改物品的能力 |
| [Fabric Custom Screens 文档快照](https://docs.fabricmc.net/develop/rendering/gui/custom-screens) | 查阅时页面标记 26.4.1，示例改为 `extractRenderState(GuiGraphicsExtractor)`，保留父类的提取调用 | 此 URL 会更新。以目标依赖与页面版本选择器为准。绘制提取阶段读取稳定快照，避免修改业务数据 |

**Java 17 纯逻辑接缝。** 下例为独立文件 `OreBounds.java`。返回的是边界，不是槽位授权。先把组件与裁剪放到同一坐标。设备像素颜色示例只适合目标接受 ARGB 且输入固定为不透明 `#RRGGBB` 的路径。

```java
public record OreBounds(int left, int top, int right, int bottom) {
    public OreBounds {
        if (right < left || bottom < top) throw new IllegalArgumentException();
    }
    public boolean contains(double x, double y) {
        return x >= left && x < right && y >= top && y < bottom;
    }
    public boolean hits(double x, double y, OreBounds clip) {
        return contains(x, y) && clip.contains(x, y);
    }
    public static int argb(String hex) {
        if (hex == null || !hex.matches("#[a-fA-F0-9]{6}"))
            throw new IllegalArgumentException("expected #RRGGBB");
        return 0xff000000 | Integer.parseInt(hex.substring(1), 16);
    }
}
```

按宿主接口把可见名称、说明、错误和旁白写进现有语言资源。客户端贴图、字体和输入类放在客户端边界内。每次尺寸重建按稳定 ID 还原编辑值、焦点与滚动。关闭时解绑订阅、释放捕获并丢弃仅属于旧会话的预览。先执行项目已有测试与分平台构建，再按 [游戏测试场景](game-ui.md) 记录实际加载的版本。

## 自定义 GUI 框架

1. 读取宿主状态快照，合并本地草稿和交互状态。布局一次生成带稳定 ID 的矩形、有效剪裁、可见顺序、语义与导航邻居。
2. 将键鼠、触摸和手柄事件归一为导航、确认、取消、调整、拖动。输入路由先问模态和捕获目标，再问焦点或指针命中，未消费才交给外层或游戏。保留文本编辑与组合输入。
3. 触摸横向滑块可局部使用 `touch-action: pan-y pinch-zoom`，允许页面纵向滚动与缩放。拖动按指针 ID 捕获，处理 `pointercancel`、失去捕获、切页和失焦。捕获结束要可重复清理，正常提交后的释放事件不能回滚。见 [触摸行为](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action)。
4. 有浏览器手柄支持时读取当前可见设备的实时状态，检测按下边沿，方向移动单独节流。断开、切到后台或重连后清空旧按键，恢复前等摇杆回中。不要把每帧按住确认都算一次。无 API 时保留现有输入，隐藏不可用提示。见 [Gamepad API](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API) 和 [多设备导航](input-navigation.md)。
5. 动作经同一控制器校验并触发，按反馈更新模型。渲染器只读快照，按 [像素规则](pixel-rendering.md) 生成有序绘制指令。切换减少动态效果时立即收敛到最终外观，不能跳过业务回调。
