# Ore UI　·　使用说明

面向编程代理的 Minecraft 基岩版风格界面设计与开发技能。英文入口为 [SKILL.md](SKILL.md)，详细规范和交互示例使用中文。它覆盖设计、实现、重构和审查。无需先装游戏、字体或前端框架。

## 先看实物

在本地完整的 `ore-ui/` 目录中双击 [component-gallery.html](examples/component-gallery.html)，用顶部导航切换。窄屏点「页面」。资源和普通脚本使用相对路径，允许本地 JavaScript 即可离线使用。也可以直接看[图鉴截图](previews/gallery.png)、[工业终端截图](previews/machine.png)和[三主题截图](previews/themes.png)。

| 入口 | 建议先试 |
|---|---|
| [组件图鉴](examples/component-gallery.html) | 六类共 53 项。展开「按钮状态标本」看静态对照。试按住移出、编辑、删除与撤销。游戏组件可拖粗铜或点选空槽，两份合成一枚线圈 |
| [世界设置](examples/settings.html) | 改名称和模拟距离，切换到画面与辅助功能，保存后重载。改动只写本浏览器的示例键 |
| [熔炼终端](examples/machine-terminal.html) | 独立打开时演示 Industrial。先模拟拒绝，再重试、暂停、取消与连续生产。资源为本页模拟数据 |
| [动效实验](examples/motion-playground.html) | 选择四个动作，切换慢放、连续重播、中断、减少动效。合成点击声默认关闭，勾选后按「按住试试」 |
| [主题预览](examples/theme-preview.html) | 在 Classic、Industrial、Cosmic 之间切换，核对 28 个色值，操作校准样板，观察其状态在换肤后保留 |
| [像素钥匙工坊](assets/pixel-art.html) | 独立打开，按[物品图标检查方法](references/pixel-art.md)对照三把原创钥匙。切换细柄断裂、孔洞填满和锚点漂移，逐帧检查数量与耐久条遮挡 |

键盘用 Tab 或 Shift+Tab 进出控件组，方向键切页或调值，Enter 激活按钮，空格切换，Esc 关闭当前弹层或回到分组。窄屏可滚动。触摸可直接点选和放置。示例提供标准映射手柄的十字键和确认/返回按钮演示，文字输入仍依赖系统输入法。读屏器、实体手柄和触屏设备需按目标环境实测。

世界设置使用 `localStorage` 的 `ore-settings-demo-1`。图鉴仅在点击「保存草稿」后用 `sessionStorage` 的 `ore-example-draft` 保存名称。「删除草稿」仅移除当前编辑区内容。浏览器可能限制本地文件存储，失败会显示提示。随导航链接传递所选主题和减少动效偏好。没有联网服务、真实游戏数据、遥测或自动安装行为。

## 安装和调用

1. 从仓库复制完整的 `ore-ui/` 目录，或解压独立的 `ore-ui.zip`。确认 `SKILL.md`、`agents`、`references`、`assets`、`examples` 同级。
2. 按 [Codex 官方技能说明](https://developers.openai.com/codex/skills/)，个人使用可把整夹放入 `$HOME/.agents/skills/`。Windows 最终入口为 `%USERPROFILE%\.agents\skills\ore-ui\SKILL.md`。项目使用可放在仓库下的 `.agents/skills/ore-ui/`。选择一个作用域，避免重复同名条目。已有受管技能库时先检查其导入约定。
3. 在技能选择器查找 Ore UI，或在新对话中用 `$ore-ui`。若新条目尚未出现再重新启动 Codex。其他代理若能解包并读取相对文件，可把目录作为工作资料，显式要求先读入口再按任务打开具体引用。能否自动发现取决于目标宿主。

### 可直接粘贴的请求

- `$ore-ui 只审查这个世界选择页。按影响列出错触、焦点和缩放问题，给复现步骤，不改代码。`
- `$ore-ui 重构现有 Forge 设置界面，保留原输入绑定、语言键与服务器校验。先在 320×240 和 1280×720 验证保存、返回和超时。`
- `$ore-ui 用 Cosmic Ore 设计机器终端。保留原渲染器，展示输入、功率、进度、拒绝和重试，给出三种输入方式的验收路径。`

## 扩展和核对

- 先读[设计原则](references/design-philosophy.md)和[资料来源](references/sources.md)。官方资料、社区观察、本包设计推导各有边界。包内 SVG 均为原创，未附带游戏字体或游戏原图。
- 默认选择 Classic。需要变体时按[主题扩展](references/themes.md)保留 [tokens.json](assets/tokens.json) 中的语义键。Web 可加载 [ore-ui.css](assets/ore-ui.css)，将 `class="ore" data-theme="classic"` 用于界面容器，按钮用 `class="ore-button primary"`。示例页面的布局与业务脚本独立于基础样式。
- 用 Python 3.8+ 在技能根目录运行 `python scripts/verify.py` 和 `python scripts/audit.py`，无需额外依赖。前者检查本包结构和链接，后者核对配色和 CSS。修改后仍需按[验收清单](references/review-checklist.md)实际操作。
- 本次运行环境、扣分和未测项目见[验收报告](ACCEPTANCE.md)。
