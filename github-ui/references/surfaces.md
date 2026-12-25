# 产品界面与品牌页面

## home

> 账号可用版本 → 常用仓库 + 动态或待办。新动态先提示数量，阅读位置不跳。

- [G] [个人首页](https://docs.github.com/en/account-and-profile/reference/personal-dashboard)的常用仓库按交互自动生成。新版活动流和新版首页均标为公开预览，新版首页包含 Copilot 输入框、代理会话、拉取请求与议题。
- 活动流视图 ≔ 左栏常用仓库与快速查找 + 主栏筛选与动态。每条用头像引出「谁做了什么」，时间用次色，目标仓库与标题分设链接，摘要限两行。新版首页 ⇒ 优先给出输入框与待处理事项，按账号可用功能布局。
- 窄屏仓库列表收进单独入口。新动态到达 ⇒ 顶部显示更新数，主动展开才插入。测试键盘浏览到列表中段时刷新和翻页失败，≡阅读位置、焦点与已加载条目。

## command

> 当前范围 + 输入 → 候选动作。键盘逐层退回，IME 选词¬执行命令。

- [G] [GitHub 命令面板](https://docs.github.com/en/get-started/accessibility/github-command-palette)以上下文决定初始范围。选中用户、组织或仓库后按 Tab 缩小范围，在输入起点退格可退一层，输入 `>` 进入命令模式。
- 视口上部居中浮层，宽 ≈ 640px。首行 ≔ 范围标记 + 输入框，细线下按资源分组。候选行左侧类型图标，中间主名和次色路径，右侧按键提示。窄屏先隐去提示，≡当前范围与完整查询。
- 焦点留在输入框，上下键移动高亮并朗读候选，回车确认，Esc 关闭并返回原控件。无结果 ⇒ 显示范围与扩大搜索入口。模拟中文输入法选词和请求乱序，确保选词回车不执行命令，旧结果不能覆盖当前候选。

## assistant

> 引用范围 + 输入 → 可中断生成 → 代码预览与明确接受。旧建议先重算，回执后标应用。

- [G] [Visual Studio 中的 Copilot Chat](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide)可在答复中提供复制、插入或预览代码的按钮，答复下的 References 可查看引用文件。
- 对话区用单列，问题置浅底，回答直接排在画布上。底部输入框上沿显示可移除的文件与选区。生成中 ⇒ 发送切为停止，读者上滚时暂停跟随，提供回到底部按钮。窄屏只让等宽代码块横滚。
- 代码建议 ≔ 文件路径 + 增删差异 + 接受与拒绝。键盘进入预览 → 核对目标和 Δ → 明确接受，写入成功才标已应用。模拟回答中断与原文件被改，保留可读片段，过期建议先重算差异，禁止直接覆盖。

## marketing

> Brand 首屏 ≔ 标题 + 短说明 + 主行动 + 产品证据。文案先行，演示保留产品密度。

- [G] [Primer Brand](https://primer.style/brand/)面向营销网站与数字体验。[Hero](https://primer.style/brand/components/Hero/)位于页顶、铺满视口宽度，建议标题至多两行、说明三至四行。[Section](https://primer.style/brand/components/Section/)按主题分区并配相应层级的标题。
- 首屏 ≔ 大号紧凑标题 → 短说明 → 主行动 + 次链接。右侧有产品演示 ⇒ 左对齐文案。下方每区只讲一项能力，用宽留白、局部光晕与真实界面细节建立层次。演示内的产品工具栏、表格与按钮≡原字号、间距和状态色。
- 窄屏先文后图，长译文允许自然增行。减少动态效果 ⇒ 演示停在能说明功能的画面。用键盘检查主行动顺序，放大两倍核对标题不裁切、装饰不遮挡焦点。

## desktop

> 仓库 + 分支 + 同步 → 变更列表与差异。当前查看≠纳入提交，本地提交≠推送。

- [G] GitHub Desktop 的 [Changes](https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop) 支持按文件或行选取提交内容，选中文件后可用空格切换勾选。[History](https://docs.github.com/en/desktop/making-changes-in-a-branch/viewing-the-branch-history-in-github-desktop) 可选连续提交再查看单个文件的差异。
- 顶栏 ≔ 当前仓库 + 分支 + 同步动作。变更页左栏文件行用蓝底标当前查看项，复选框单独表示纳入范围，底部固定提交摘要与目标分支按钮。右栏等宽差异配行号、正负号和红绿底色。历史页改为提交列表 → 文件列表 → 只读差异。
- 窄窗先将并排差异改为统一视图。用部分选中、重名文件和二进制文件检查切页返回后勾选与路径无误，无法预览时给明确原因。提交成功与推送成功分别反馈。
