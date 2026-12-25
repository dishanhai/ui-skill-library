# 版本发布与下载

## index

> Releases 与 Tags 分开。日期 + 作者 + 标签 → 标题 + 状态 + 说明 + 附件。Latest 看明确标记。

- [G] GitHub 在[版本页顶部分设 Releases 和 Tags](https://docs.github.com/en/repositories/releasing-projects-on-github/viewing-your-repositorys-releases-and-tags)。[Latest 可在发布时指定](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)。
- 页头左侧放两项切换，右侧放搜索与有权限时的「起草新版本」。版本列表左窄栏 ≔ 发布日期 + 作者 + 标签，右侧细边框区 ≔ 标题链接 + 状态 + 说明 + 附件。Latest 用绿边胶囊，预发布用警示色，草稿用中性色，均写明名称，按返回值显示。
- 窄屏 ⇒ 元信息并入标题下方，≡附件展开状态。Tab 聚焦版本名，返回后恢复筛选和滚动位置。用最新发布的是预览版、旧版仍标 Latest 的数据检查徽标归属。无版本时提示如何创建，搜索无结果时提供清除筛选。

## detail

> 发布名 + 状态 → 发布时间 + 版本锚点 → 说明 + 附件。标签日期≠发布日期。

- [G] [GitHub 版本](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)基于指向仓库历史中特定位置的 Git 标签，标签日期和发布日期可以不同。
- 标题行 ≔ 版本名 + 状态徽标，编辑与更多操作右对齐。次行明确标「发布于」，作者、等宽标签和短提交号分别可进入对应对象。说明区按迁移警告 ≻ 主要变更 ≻ 修复 ≻ 致谢组织，保留原文层级与锚点，完整差异链接显示比较的起止标签。
- 窄屏长标题先换行，长命令只在代码块内横滚。将焦点从页内目录移到对应小节，检查固定导航未遮住标题。用无说明但有附件的版本验证下载仍可直接到达，比较端点缺失 ⇒ 隐去无效比较入口。

## assets

> 附件数 → 文件名 + 平台 + 大小 + 日期。安装包≠源码包。窄屏保留架构与扩展名。

- [G] GitHub 在[版本详情](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)自动提供标签对应源码的 ZIP 与 tarball 下载链接，附件旁显示该附件的创建日期。
- 折叠标题 ≔ 方向箭头 + Assets + 实际条数。行内按文件图标 → 蓝色文件名链接 → 文件大小 → 日期排列，细线隔行。平台安装包 ≻ 校验文件 ≻ 源码归档。仅凭扩展名无法判断用途 ⇒ 保留原名，避免误标安装包。
- 窄屏把大小与日期放第二行，文件名允许断行并保留架构及后缀。用空格展开，Tab 逐项核对同名前缀文件的完整读名。校验值可用 ⇒ 等宽显示并提供复制反馈。下载请求被拒 ⇒ 定位到具体文件，保留其他可用链接。

## publish

> 草稿 ∨ 预发布 ⇒ ¬Latest。不可变发布先备齐附件。说明锁定后果，回执后再跳转。

- [G] [启用不可变版本](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)后，GitHub 建议先存草稿、附齐文件再发布。发布后不可增删替换附件，仍可编辑标题和说明。
- [G] [草稿和预发布不能设为 Latest](https://docs.github.com/en/rest/releases/releases#create-a-release)。
- 编辑顺序 ≔ 选择标签 → 新标签才选目标 → 标题 → 说明编辑与预览 → 附件队列 → 发布类型 → 操作区。只有发布正式版时可提交 Latest 选择。上传行给进度、取消及逐项重试，支持键盘选文件。切换预览≡正文、选区和已传文件。
- 「保存草稿」用次按钮，「发布版本」用主按钮。仍有失败或上传中项目 ⇒ 明示阻碍。确认区复述目标、可见性和锁定后果。测试重名标签与超时，保留草稿并核实远端结果，收到发布回执再跳转详情。
