<div align="center">
  <img src="docs/public/logo.svg" width="76" alt="余弦笔记 Logo" />
  <h1>余弦笔记 · Cosine Notes</h1>
  <p><strong>把学到的，写成自己的。</strong></p>
  <p>一个可以长期存放<strong>中文笔记</strong>与<strong>可下载资料</strong>的公开个人知识库。</p>
  <p>
    <a href="https://cosine-cross.github.io/">🌐 在线访问</a>
    ·
    <a href="https://github.com/Cosine-Cross/cosine-cross.github.io">📦 GitHub 仓库</a>
  </p>
</div>

---

## ✨ 这里有什么

| 模块 | 可以做什么 |
| --- | --- |
| **首页** | 编辑手记风格的视觉首页，自动展示最新 3 篇笔记、精选资料与站点数据 |
| **笔记** | 用 Markdown 写作；按日期自动排序；归档页支持分类筛选；文章页有阅读时长、标签、右侧目录 |
| **资料库** | 存放并下载 PDF / Markdown / CSV / ZIP / EXE 等文件；支持格式筛选、关键词搜索、PDF 在线预览 |
| **全站搜索** | 基于 VitePress Local Search 的中文全文搜索，无需第三方服务，快捷键 `Ctrl + K` |
| **关于页** | 介绍站点的名字、写作原则与入口，可直接改成你自己的故事 |
| **响应式** | 桌面、平板与 390px 手机均有专门布局；无横向溢出 |
| **可维护** | 笔记和文件清单由数据加载器自动生成；一条命令即可重新构建与发布 |

当前内容：**5 篇原创笔记**、**8 份开放资料**（6 份模板与文档 + 2 份 Windows 可执行文件）。

## 🚀 马上开始

在这个 Windows 工作区已经准备好便携版 Node.js、pnpm、Git、GitHub CLI 和项目依赖，推荐直接运行：

```powershell
.\blog.cmd dev        # 启动写作预览 → http://127.0.0.1:5173
.\blog.cmd build      # 构建生产版本 → docs/.vitepress/dist
.\blog.cmd preview    # 本地预览构建结果 → http://127.0.0.1:4173
.\blog.cmd check      # 自动验收：页面、搜索、筛选、下载、移动端
.\blog.cmd deploy     # 构建并发布到 GitHub Pages
```

> 为什么不直接运行 `.ps1`？这台 Windows 的执行策略禁止直接运行 PowerShell 脚本。`blog.cmd` 已帮你用 `-ExecutionPolicy Bypass` 仅对本次进程绕过；如果你的环境允许，也可以直接 `.\blog.ps1 dev`。

如果在一台已经安装 Node.js 20+、pnpm 9+ 的新电脑上：

```bash
pnpm install
pnpm dev
pnpm build
pnpm check
pnpm deploy
```

### 命令速查

| 命令（pnpm / blog.cmd） | 作用 |
| --- | --- |
| `pnpm dev` / `blog.cmd dev` | VitePress 开发服务器，保存后页面热更新 |
| `pnpm build` / `blog.cmd build` | 生成纯静态生产站点 |
| `pnpm check` / `blog.cmd check` | 端到端验收，需要本机 Edge 或 Chrome（可用 `BROWSER_PATH` 指定） |
| `pnpm handbook` / `blog.cmd handbook` | 重新生成《知识库启动清单》PDF |
| `blog.cmd kit` | 把 5 份模板重新打包成 `cosine-notes-starter-kit.zip` |
| `pnpm deploy` / `blog.cmd deploy` | 构建并把 `gh-pages` 分支更新到远端 |

## ✍️ 写一篇新笔记

在 `docs/notes/` 新建一个英文小写、用连字符分隔的文件，例如 `my-first-note.md`：

```markdown
---
title: 我的第一篇新笔记
description: 用一两句话告诉读者这篇笔记讲什么，它会出现在归档卡片上。
date: '2026-12-21'
category: 思考随笔
tags: [开始, 记录]
accent: coral
article: true
---

# 我的第一篇新笔记

正文从这里开始……

## 一个小节

支持标题、列表、表格、代码块、提示块与任务清单。
```

字段说明：

| 字段 | 说明 |
| --- | --- |
| `title` | 文章标题，用于卡片、侧栏与浏览器标题 |
| `description` | 摘要，出现在首页/归档卡片和文章顶部导语 |
| `date` | 发布日期，格式 `YYYY-MM-DD`。首页与归档按日期**从新到旧**自动排序 |
| `category` | 分类，例如 `思考随笔`、`知识管理`、`阅读写作`、`工具箱`、`建站手记`。新分类会自动出现在筛选栏 |
| `tags` | 标签数组，文章开头与文末自动展示 |
| `accent` | 卡片配色：`coral` 珊瑚橘 / `green` 松石绿 / `gold` 暖金 / `blue` 雾蓝 / `ink` 墨色 |
| `article: true` | **必填**，让主题显示文章元信息、导语与文末导航 |

> **重要：** 正文开头也要写一行 `# 标题`。VitePress 默认不会把 frontmatter 的 `title` 自动渲染成页面大标题，主题已为正确的 `h1` 配好字体与间距。`featured: true` 可标在推荐给新读者的第一篇上。

保存后，这篇文章会自动出现在首页「最近写下的」与归档页，不需要手动维护任何列表。阅读时间按正文长度估算。想加图片，可放到 `docs/public/images/`，在 Markdown 中用 `/images/文件名.png` 引用。

## 📁 添加一份可下载的资料

1. 把原始文件放入 `docs/public/files/`，例如 `docs/public/files/checklist.pdf`。
2. 打开 `docs/_data/files.json`，追加一条记录：

```json
{
  "file": "checklist.pdf",
  "title": "我的新清单",
  "description": "一两句话说明这份资料适合谁、能解决什么问题。",
  "type": "PDF",
  "ext": "PDF",
  "category": "行动清单",
  "version": "v1.0",
  "tags": ["清单", "效率"],
  "tone": "gold",
  "featured": false,
  "preview": true
}
```

文件大小由构建过程自动计算，不需要手写。`ext` 是卡片上文件图标里的字母，`tone` 使用与笔记相同的配色名。`preview: true` 会多显示一个「在线预览」按钮，适合 PDF 或图片；`featured: true` 会让资料出现在首页的资料库精选区（目前取前三份）。

> `docs/public/files/` 已被加入 `srcExclude`：这里的 `.md` 是给读者下载的**原始模板**，不会被当作网站文章渲染。如果修改资料列表后开发预览没有立即变化，重启 `blog.cmd dev` 即可。

### 更新模板、PDF 与资料包

- 编辑 `docs/public/files/*.md` 或 CSV 即可更新对应模板。
- PDF 的版式源文件是 `scripts/handbook.html`。修改后运行 `blog.cmd handbook` 重新生成 PDF。
- 新手资料包由 5 份模板打包而成。更新任一模板后运行 `blog.cmd kit` 重新打包（清单在 `scripts/make-kit.ps1`，如增删文件记得同步修改该清单与 `files.json` 中的描述）。

## 📦 发布到 GitHub Pages

站点采用 **源文件与构建结果分离** 的发布方式：

- `main` 分支：保存 Markdown、主题、资料原件与配置，是你日常编辑的地方。
- `gh-pages` 分支：由 `blog.cmd deploy` 自动生成，只包含构建后的 HTML、CSS、JS、字体、资料和 `.nojekyll` 文件。

执行 `blog.cmd deploy` 时，脚本会：

1. 运行 VitePress 构建，确认生成首页；
2. 把静态产物复制到专用暂存目录 `.deploy-gh-pages/`；
3. 生成一个全新的 `gh-pages` 提交并推送（该分支为生成物，请勿手动编辑）；
4. GitHub Pages 检测到分支更新后自动上线，通常需要 1–3 分钟。

GitHub 仓库的 Pages 设置应为：**Source → Deploy from a branch → `gh-pages` → `/ (root)`**。本次配置已完成。若换到新电脑发布，请先安装 Git 与 GitHub CLI，运行 `gh auth login`，再运行 `pnpm deploy`。**不要把任何 Token、密码写进仓库或脚本**；本工作区的登录信息只保存在被忽略的 `.tools/` 中。

## ⚠️ 公开存储说明

这是一个**公开网站 + 公开仓库**，适合存放可以公开的笔记、模板、清单、公开图片与中小型 PDF。

- **不要**上传密码、密钥、证件、合同、医疗记录、私人照片或任何不愿公开的文件；即使之后删除，Git 历史或别人的下载副本也可能保留。
- GitHub Pages 发布站点的建议体积上限约为 **1 GB**。Git 也不适合存放大型二进制文件；视频、安装包、大图和大型数据集应放到专门的对象存储或网盘，再在笔记中放链接。
- 文件下载是直接链接，不需要登录，也没有权限控制。请不要把资料库当作私人网盘。
- 本仓库的 PDF、ZIP 与 EXE 为二进制内容；重新生成或替换后运行验收，确认大小与下载正常。
- 目前的两个 EXE 为 `JiYuTrainer.exe`（4.49 MiB）与 `Clash.Verge_2.3.1_x64-setup.exe`（32.95 MiB）。它们由维护者从本机下载目录原样加入，未经本项目重新打包或签名。
- 当前收录的两个 EXE 副本均未带 Authenticode 数字签名，资料库卡片已如实标注。下载和运行第三方可执行文件前，请自行核对来源与 SHA-256，并自行承担相应风险。

## 🗂️ 项目结构

```text
cosine-notes/
├─ blog.cmd / blog.ps1           # 本机一键写作与发布助手
├─ docs/
│  ├─ index.md                   # 首页入口 → <HomePage />
│  ├─ about.md                   # 关于页入口 → <AboutPage />
│  ├─ notes/
│  │  ├─ index.md                # 笔记归档入口 → <NotesIndex />
│  │  └─ *.md                    # 你的文章（每篇一个文件）
│  ├─ files/index.md             # 资料库入口 → <FileLibrary />
│  ├─ _data/files.json           # 可下载资料的清单与元数据
│  ├─ public/
│  │  ├─ logo.svg                # 站点图标与社交头像来源
│  │  └─ files/                  # 可下载的原始资料（PDF / MD / CSV / ZIP）
│  └─ .vitepress/
│     ├─ config.mts              # 站点信息、导航、搜索、Markdown 配置
│     ├─ data/                   # 构建时自动读取笔记与资料
│     └─ theme/
│        ├─ style.css            # 全站主题变量与文章排版
│        ├─ Layout.vue           # 扩展默认主题槽位
│        └─ components/          # 首页、归档、资料库、关于、页头页尾组件
├─ scripts/
│  ├─ check-site.mjs             # 端到端验收脚本
│  ├─ deploy.mjs                 # 发布脚本
│  ├─ make-handbook.mjs          # 从 HTML 生成 PDF
│  ├─ make-kit.ps1               # 重新打包新手资料 ZIP
│  ├─ handbook.html              # 《知识库启动清单》排版源文件
│  └─ capture.mjs                # 桌面/移动端截图辅助脚本
├─ artifacts/                    # 本地验收截图与下载样本（不提交）
├─ package.json / pnpm-lock.yaml
└─ pnpm-workspace.yaml           # 允许 esbuild 安装脚本的 pnpm 配置
```

## 🎨 想换成自己的风格？

- **站名、简介、导航、GitHub 链接**：`docs/.vitepress/config.mts`。
- **配色与字体**：`docs/.vitepress/theme/style.css` 顶部的 CSS 变量（`--forest` 森林绿、`--accent` 橘红、`--gold` 暖金、`--page-bg` 纸色）。
- **首页文案、笔记本插画**：`docs/.vitepress/theme/components/HomePage.vue`。
- **关于页的个人介绍**：`docs/.vitepress/theme/components/AboutPage.vue`。
- **原有示例文章**：可以直接编辑或删除 `docs/notes/hello-cosine.md` 等文件；归档、计数、首页推荐会自动更新。`docs/_data/files.json` 与对应原始文件也应同步调整。

字体通过 Fontsource 打包在站点里（Noto Sans SC、Noto Serif SC、Newsreader），不依赖 Google Fonts 等外部字体服务，国内访问也能保持一致的中文排版。

---

<p align="center"><sub>余弦笔记 · 收藏想法，也分享资料。让每一条笔记，都有下一次被用到的机会。</sub></p>
