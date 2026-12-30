# 李治霖 · Tommy — 个人履历与作品集网站

零构建依赖的原生静态网站（HTML5 + 现代 CSS + ES Module JS + `data/portfolio.json`），支持 **浅色（默认）/暗黑主题切换**、**中英双语切换（默认中文）**、**项目详情弹窗与真实截图/UML 大图预览** 以及 **A4 干净打印/导出 PDF**。

## 目录结构

```text
portfolio-site/
├── index.html                  # 入口页面、SEO/OG 元信息与防闪烁主题脚本
├── data/
│   └── portfolio.json          # 单数据源：个人信息、双语文案、项目与技能
├── css/
│   ├── tokens.css              # 浅色（默认）/暗黑设计令牌与对比度色板
│   ├── style.css               # 布局、组件、弹窗、灯箱与响应式样式
│   └── print.css               # @media print 导出 PDF 专用样式
├── js/
│   ├── render.js               # 纯渲染函数与三端架构 SVG 生成器
│   └── main.js                 # 状态管理、主题/语言持久化、弹窗/灯箱与复制交互
├── assets/
│   ├── favicon.svg             # 站点图标
│   ├── og-card.svg             # Open Graph 分享图
│   ├── estate-management/      # 智慧小区物业管理系统 2 张真实实机截图
│   ├── zhicheyimai/            # 智车易卖 6 张真实实机截图
│   └── cultural-heritage/      # 数字文化遗产 5 张真实截图 + 3 张 UML 图
└── README.md                   # 维护与 GitHub Pages 部署指引
```

## 本地预览

```bash
python -m http.server 8765 --bind 127.0.0.1 --directory f:\resume\portfolio-site
```

浏览器打开 `http://127.0.0.1:8765/` 即可预览。

> 注意：因使用 `fetch('./data/portfolio.json')` 与 ES Module，请勿直接双击 `index.html`（`file://` 协议会被浏览器拦截）。

## 维护 `data/portfolio.json`

所有内容均与页面分离，日常更新只需编辑 [data/portfolio.json](data/portfolio.json)：

1. **更新个人信息 / 邮箱 / 教育背景**：修改 `profile` 与 `education` 字段（双语对象含 `zh` 与 `en`）。
2. **切换仓库可见性**：每个项目的 `repoVisibility` 支持三个值：
   - `"private"`：保留真实 GitHub 链接，显示「仓库当前私有 · 按需开放」琥珀色徽章与提示。
   - `"public"`：切换为绿色「开源仓库 · Public」徽章与标准「查看源码」按钮。
   - `"coursework"`：不显示仓库按钮，仅标注「课程实验 · 不附代码」。
   > 日后把某个仓库从 Private 转为 Public 后，只需把对应的 `"private"` 改为 `"public"`。
3. **新增项目或技能**：在 `featuredProjects` / `archiveProjects` / `skillGroups` 数组中添加条目即可自动渲染。

## 部署到 GitHub Pages（`zhilinl533-hue.github.io`）

确认本地验收满意后，按以下步骤手动部署：

1. 在 GitHub 上创建一个**公开（Public）**仓库，仓库名严格设为 `zhilinl533-hue.github.io`。
2. 在 `f:\resume\portfolio-site` 目录初始化 Git 并推送到 `main`：

```bash
cd f:\resume\portfolio-site
git init -b main
git config user.name "zhilinl533-hue"
git config user.email "364776475+zhilinl533-hue@users.noreply.github.com"
git add -A
git commit -m "feat: initial portfolio site"
git remote add origin https://github.com/zhilinl533-hue/zhilinl533-hue.github.io.git
git push -u origin main
```

3. 打开仓库 **Settings → Pages**，在 **Build and deployment** 下选择 `Deploy from a branch`，分支选 `main` / `/ (root)`，保存。
4. 等待 1–2 分钟，访问 `https://zhilinl533-hue.github.io/` 即可上线。
5. 上线后可按需将 `https://zhilinl533-hue.github.io/` 回填到各公开项目仓库的 Homepage 字段。
