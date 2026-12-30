# 廖恒 · 学习档案

网安所 8 周计划的节奏表、学习笔记，外加一个博客、一个知识地图、一套机器学习导图和一套 Vue3 导图。
纯静态站，没有框架、没有构建步骤，推上 GitHub Pages 就是一个网址。

- 站点：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/>
- 博客：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/blog/>
- 知识地图：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/mindmap/>
- Python 导图：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/mindmap/python.html>
- 机器学习导图：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/ml/>
- 机器学习 15 讲（图解笔记）：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/ml15/>
- 数据库速成（图解笔记）：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/db-cram/>
- 高数速成（图解笔记）：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/math-cram/>
- 前端基础导图：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/mindmap/web/>
- Vue3 导图：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/mindmap/vue3/>
- 案例库：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/mindmap/cases.html>
- 计划：2026-10-26 → 2026-12-26

## 页面一览

| 页面 | 入口 | 管什么 | 数据在哪 |
| --- | --- | --- | --- |
| 主页 | `/` | 8 周计划节奏表、笔记速览 | `data/plan.js`、`data/notes.js` |
| 博客 | `/blog/` | 把笔记当文章读：按月份归档、分类筛选、全文搜索，每篇有独立链接 | 复用 `data/notes.js` |
| 知识地图 | `/mindmap/` | 阶段 → 节点的依赖图，点节点看说明与验收标准 | `mindmap/data.js` |
| 机器学习导图 | `/ml/` | 吴恩达机器学习 146 集，12 章可折叠导图 + 搜索 + 掌握进度 | `ml/index.html` 内嵌数据 |
| 机器学习 15 讲 | `/ml15/` | B 站 15 集：15 页知识笔记、124 个知识卡、74 道自测、28 张图（6 张可交互）、速查表、学习记录，外加「对比吴恩达 33 个知识点」与「6 模块 23 卡知识点补充」 | `ml15/assets/course-data.js`、`ml15/data/*.js` |
| Python 导图 | `/mindmap/python.html` | 黑马 Python 1-123 集，13 章 90 个知识点；点开看解析、语法和示例代码，可搜索、标记已掌握，并能直接打开对应案例 | `mindmap/python/data-*.js` |
| 前端基础导图 | `/mindmap/web/` | 黑马 HTML+CSS 540 集 + 黑马 JS 200 集 + 尚硅谷 ES6 68 集：全链路图 / 思维导图双视图，已学筛选、逐集详解、进度导入导出 | `mindmap/web/index.html` 内嵌数据 |
| Vue3 导图 | `/mindmap/vue3/` | 尚硅谷 Vue3 P1–P40：6 大模块 40 集导图 + 15 张原创配图，支持搜索、按集打勾与灯箱 | `mindmap/vue3/index.html` 内嵌数据 |
| 案例库 | `/mindmap/cases.html` | 1-123 集的综合案例：题目、思路、答案代码、运行结果（也能从导图的知识点直接打开） | `mindmap/cases-data.js` |
| Python 后端导图 | `/mindmap/fastapi/` | 黑马 FastAPI 68 集：看板 / 知识块 / 思维导图三视图，逐集知识点、可跳 B 站分集、按集打勾 | `mindmap/fastapi/index.html` 内嵌数据 |
| 数据库导图 | `/mindmap/database/` | 黑马 MySQL 按学习计划收窄到 46 集（建表/增删改查/连接/约束/事务 + SQLAlchemy）：三视图 + 26 集 SQL 代码图 + 执行顺序流程图 | `mindmap/database/index.html` 内嵌数据 |
| 论文精读 | `/papers/` | 论文逐段拆解，一段只讲一件事：一句话结论 + 最多两段大白话 + 一张图/公式/表 + 一条提醒；当前是 Transformer（8 段 / 4 图 / 3 题），另有公式速查表 | `papers/data/papers.js`、`papers/data/paper-*.js` |
| 数据库速成 | `/db-cram/` | B 站「小绩老师计算机」6 讲：54 个知识卡、30 道自测、9 张图解、10 组速查表（三级模式 / E-R 图 / 范式 / SQL） | `db-cram/content/*.json`、`db-cram/assets/figures.js` |
| 高数速成 | `/math-cram/` | 期中+期末 8 讲（小鹿老师求极限/求导 + 框框老师 P5–P10）：68 个知识卡、39 道自测、2 张图解，另有 **`cheatsheet.html` 必背知识点一页速查**（按框框老师 6 小时速成课 11 讲整理，23 组：极限与连续 / 导数与微分 / 中值定理与导数应用 / 不定积分 / 定积分 / 反常积分 / 定积分应用 / 选看微分方程 / 决策表） | `math-cram/content/*.json`、`math-cram/assets/figures.js` |

博客和主页用的是**同一份笔记数据**，不会出现「主页有、博客没有」。加一篇笔记，两边同时多一篇。

## 知识点总结规范（以后每个系列都按这个来）

学完一个系列后，把知识点做成和 `ml15` 一样的站点，规范、模板、生成器都在这里：

| 内容 | 说明 |
| --- | --- |
| [知识点总结规范](规范/知识点总结规范.md) | 页面结构、内容标准（每集 6~9 卡 / 4~5 题）、数据 schema、QA 门禁、发布流程 |
| [模板](规范/模板/) | 可复用的 `assets` + `_build/build.py`，复制即可开工 |
| [生成器](工具/新建知识点系列.py) | 输入 B 站 BV 号，自动拉目录 / 时长 / 章节，生成系列骨架 |
| [内容体检](规范/内容体检.py) | 检查字段、字数、图 key、LaTeX、重复标题 |

一句话流程：

```bat
python 工具/新建知识点系列.py --bvid BV1xxxxxxxxx --slug series/xxx --title "系列名"
:: 填 content/epXX.json → 构建 → 体检 → 截图 → 按顺序提交
python series/xxx/_build/build.py
python 规范/内容体检.py --series series/xxx
```

参考实例：[机器学习 15 讲](ml15/)（124 个知识卡 / 74 道自测 / 28 张图 / 对比吴恩达 / 知识点补充）。

## 目录

```
.
├─ index.html            页面骨架（计划 / 笔记 / 说明 三个标签）
├─ css/style.css         全部样式，改主色只动最上面的 --accent
├─ js/md.js              极简 Markdown 渲染器（无依赖，三个页面共用）
├─ js/app.js             渲染逻辑：计划卡片、笔记列表与搜索
├─ data/plan.js          8 周计划：任务、验收物、常见坑
├─ data/notes.js         笔记（＝博客的文章）
├─ blog/
│  ├─ index.html         博客页骨架
│  ├─ blog.css           博客页样式（复用 css/style.css 的变量）
│  └─ blog.js            归档、筛选、搜索、正文渲染
├─ mindmap/
│  ├─ index.html         知识地图骨架
│  ├─ python.html        Python 1-123 集学习地图页
│  ├─ python.css         导图页样式（复用 css/style.css 的变量）
│  ├─ python.js          树状布局、搜索、详情面板、进度存储
│  ├─ python/            知识点数据：data-a~d.js，共 13 章 90 个知识点
│  ├─ vue3/              Vue3 P1–P40 独立导图页（index.html + README + docs）
│  ├─ cases.html         综合案例库页（题目 / 思路 / 代码 / 运行结果）
│  ├─ cases.css          案例库样式
│  ├─ cases.js           目录、筛选、复制代码
│  ├─ cases-data.js      25 个案例的题目、思路、答案代码
│  ├─ map.css            画布、节点、详情抽屉的样式
│  ├─ map.js             布局、缩放拖拽、选中高亮
│  └─ data.js            阶段 / 节点 / 连线（唯一要改的数据文件）
├─ papers/               论文精读（新模块，纯静态、无构建）
│  ├─ index.html         论文库：清单 + 进度
│  ├─ transformer.html   Attention Is All You Need 逐段精读
│  ├─ cheatsheet.html    公式速查
│  ├─ assets/            复用 ml15 的设计系统 + 渲染器 + 「论」图标
│  └─ data/              论文清单与正文（唯一要改的地方）
├─ .github/workflows/pages.yml   推 main 就自动发布到 Pages
├─ .nojekyll             让 GitHub Pages 跳过 Jekyll 处理
└─ 启动预览.bat          本地起个服务，方便手机连同一个 WiFi 看
```

## 两条使用路径

**只是看看**：双击 `index.html`。数据是 `data/*.js` 直接加载的，`file://` 下也能正常打开，不需要服务器。

**写笔记**：在 `data/notes.js` 里加一段，或在 GitHub 网页上编辑这个文件，提交后一分钟自动部署。

> 进度勾选（`data/progress.js`、导出 / 导入、线上只读模式）已经整块撤掉：
> 主页现在只放计划节奏表和笔记速览，不再记录任何学习进度。

## 加一篇笔记

```js
{
  "id": "n-20261027-1",     // 唯一
  "date": "2026-10-27",     // 决定归到哪个月
  "category": "FastAPI",
  "title": "day1：第一个接口",
  "tags": ["路由", "Pydantic"],
  "content": "正文，支持 Markdown：标题、列表、表格、代码块、引用、- [ ] 待办"
}
```

加完刷新博客页就多一篇；点开某篇，地址栏是 `blog/#p/n-20261027-1`，可以直接发给别人。

## 加一个知识节点

打开 `mindmap/data.js`：在 `nodes` 里加一条（`stage` 选已有的阶段），再在 `edges` 里接上它：

```js
{ "id": "pydantic", "stage": "be", "kind": "todo", "label": "Pydantic 校验",
  "detail": "请求体校验、字段约束、422 错误的含义。", "links": [] }

// edges 里加：
["fastapi", "pydantic"]
```

`kind` 只有三种：`done`（绿）、`doing`（黄）、`todo`（灰）。

## 加一篇论文

`papers/` 是三页纯静态：`index.html`（清单）、`<id>.html`（正文）、`cheatsheet.html`（速查表），
数据全在 `papers/data/`，没有构建步骤。

1. 复制 `papers/data/paper-transformer.js` → `paper-<id>.js`，改 `PAPER_DATA`；
2. 复制 `papers/transformer.html` → `<id>.html`，改 `body` 的 `data-paper` 和 `<script>` 里的文件名；
3. 在 `papers/data/papers.js` 的 `papers` 数组里加一条（`status: 'todo'` 先占位）。

每张卡的写法固定：`lead` 一句话结论 → `paras` 最多两段 → 一个 `formula`/`fig`/`table` → 一条 `callout`。
公式只用 `<sub>/<sup>`，不写 LaTeX。<a href="papers/README.md">详见 papers/README.md</a>。

## 部署（设置一次，之后每次 push 自动重建）

1. 仓库 → **Settings** → 左侧 **Pages**
2. **Build and deployment** 的 Source 选 **Deploy from a branch**
3. Branch 选 `main`，目录选 `/ (root)`，Save
4. 等一分钟，打开 <https://grytg7yfy4-dotcom.github.io/LHHHHHH/> 就是最新版

以后 `git push` 到 `main`，Pages 会自己重新构建，不用再管设置。

> 想改用 Actions 发布也行：Source 改成 **GitHub Actions**，再去 Actions 页面手动 Run 一次 `pages`。
> 那个 workflow 平时不自动跑，避免在 Pages 还没开的时候每次 push 都报红。

等 Actions 出现绿色对勾，打开 <https://grytg7yfy4-dotcom.github.io/LHHHHHH/> 就是最新版。

## 本地预览（可选）

```powershell
python -m http.server 8000
```

然后开 <http://localhost:8000>。手机和电脑连同一个 WiFi 的话，用 `http://电脑IP:8000` 也能看。

## 改内容

| 想改什么 | 改哪个文件 |
| --- | --- |
| 任务、验收物、坑 | `data/plan.js` |
| 笔记（＝博客文章） | `data/notes.js` |
| 知识地图的节点与依赖 | `mindmap/data.js` |
| Python 导图的知识点、解析和代码 | `mindmap/python/data-*.js` |
| 案例库的题目和答案代码 | `mindmap/cases-data.js` |
| 博客的排版 | `blog/blog.css` |
| 主色、间距 | `css/style.css` 顶部的变量 |
| 页面结构 | `index.html` / `blog/index.html` / `mindmap/index.html` / `mindmap/python.html` |
