# 数据库系统概论 · 图解笔记（期末速成 6 讲）

把 B 站 [《【数据库】3小时期末速成/数据库sql/数据库原理及应用/数据库系统概率范式分解》](https://www.bilibili.com/video/BV1Ae9dYqEHq)（UP 主「小绩老师计算机」）的 6 个正课分 P 逐讲拆成知识点：**6 集 / 54 个知识卡 / 30 道自测**，配 6 张知识点配图（另含首页、课程地图、学习记录图）、10 组速查表与学习记录。

格式与 [机器学习 15 讲](../ml15/)、[大模型入门](../llm-intro/) 一致：同一套 `assets/style.css` + `app.js` + `content/*.json` → `_build/build.py` 构建链，严格按 [`规范/知识点总结规范.md`](../规范/知识点总结规范.md) 组织。

> 视频共 7 个分 P，最后 13 秒是「数据库后续课程」引流，未收入；6 个正课合计约 2 小时 38 分。

## 六集结构

| 模块 | 讲次 | 内容 |
|---|---|---|
| 概念与关系模型 | 课时1–2 | 数据库四大概念、三级模式两级映像、数据模型；关系、码、完整性、关系代数 |
| 设计与规范化 | 课时3–4 | 设计六阶段、E-R 图转关系模式；函数依赖、1NF→BCNF、模式分解 |
| SQL 语言 | 课时5（上/下） | SQL 概述、数据定义、单表查询、分组、连接；嵌套查询、集合查询、数据更新、视图 |

| 分集 | 视频分 P | 知识卡 | 自测 |
|---|---|---|---|
| EP01 数据库系统概述 | P1 | 9 | 5 |
| EP02 关系数据库 | P2 | 9 | 5 |
| EP03 数据库设计 | P3 | 9 | 5 |
| EP04 关系数据库规范理论 | P4 | 9 | 5 |
| EP05 SQL（上） | P5 | 9 | 5 |
| EP06 SQL（下） | P6 | 9 | 5 |

## 内容口径

- 每集按规范写 `oneLiner` / `core` / 5 条 `takeaways` / 8~9 个知识卡 / 5 道自测；
- 每个知识卡按「直觉 → 定义 → 例子 → 易错点 → 记忆技巧」组织，公式只用 `<sub>/<sup>`，不用 LaTeX；
- 内容以视频讲解的考点顺序为准（课时 1 五个考点、课时 2 三个考点、课时 3 四个考点、课时 4 三个考点、SQL 上下五个考点），并在知识卡里补上教材里的标准表述与短例子；
- **章节时间轴**：视频本身没有 B 站官方章节，本系列按讲解进度手工切分，点击章节按钮会跳到对应分 P 的时间点；
- **SQL 执行顺序图**（`fig-sql-order`）：按视频里 WHERE / HAVING / 分组 / 排序的讲解整理成一张图，方便对照；
- **SQL 写法取标准且常用的形式**：多表连接用显式 `JOIN … ON`，外连接用最常见的 `LEFT JOIN`（等价于 `LEFT OUTER JOIN`），不逐字照搬视频板书；
- 教材补充：`EP06` 的「派生表（FROM 子查询）」是视频没有展开、按教材补的标准写法；
- 第 5、6 集在原视频里都叫「课时5 关系数据库标准语言SQL」，这里按上 / 下拆成 EP05 / EP06。

## 逐讲对照补全

按 6 个分 P 的讲解逐条对照后，补入以下原先没展开的考点：

- **EP01**：数据库系统层次（硬件 → 操作系统 → DBMS → 应用开发工具 → 应用系统）、数据模型定义、层次模型最早出现、E-R 图与 1:1/1:n/m:n 联系（新增知识卡）
- **EP02**：关系代数三要素与四类运算符（新增知识卡）、悬浮元组、实体完整性约束的是所有主属性
- **EP03**：数据库实施与运行维护的具体工作（新增知识卡）
- **EP04**：范式包含关系、4NF/5NF 的存在、规范化理论是逻辑设计的主要工具
- **EP05**：多属性约束必须写在表级、删除列可带 RESTRICT/CASCADE、唯一索引 / 聚簇索引 / 仅 DBA 或表属主可建索引、函数表达式列、BETWEEN 含端点、聚合函数可加 DISTINCT
- **EP06**：DROP VIEW CASCADE 与基本表删除后视图失效、视图列名省略规则、视图的五个作用、SOME 与 ANY 同义

## 目录

```
db-cram/
├─ index.html / ep01~06.html / cheatsheet.html / learn-log.html
├─ assets/     style.css / app.js / figures.js / favicon.svg
├─ content/    meta.json / ep01~06.json / cheatsheet.json / learnlog.json
├─ data/       course-data.js / learnlog.js / compare.js / supplement.js（构建产物）
└─ _build/build.py
```

## 构建与预览

```bat
python _build\build.py
python -m http.server 8787 --directory .
```

打开 <http://127.0.0.1:8787/index.html>。

内容体检：

```bat
python ..\规范\内容体检.py --series db-cram
```

## 学习进度

当前 6 集全部为**手动确认已看完**（`confirmed` 2026-12-23），课程进度 6/6、已完结；没有同步 B 站真实观看时间（需要 SESSDATA）。

更新进度有三种方式：

1. 直接改数据（跨设备）：在 `content/learnlog.json` 的 `entries` 里为每集写 `no / watched / progress / duration / confirmed`，运行 `python _build/build.py` 后提交推送；
2. 页面手动标记：打开某一集点「标记已学完」，记录存在浏览器本地（本系列使用独立存储键 `db-cram.progress.v1`，不会和 ml15 / llm-intro 串进度）；
3. 仓库自带的 `工具/同步B站学习记录.py` 目前只配置了 ml15 的 BV 号；db-cram 六个分集共用一个 BV，如果要同步 B 站历史需要按分集 cid 扩展脚本。

## 和模板的差异

- 系列标识：Logo「库」、青绿配色 `#0f766e → #0d9488`、独立的数据库圆柱 favicon；
- 首页主视觉 `fig-hero-db` 换成「三级模式 + SQL 执行顺序」；
- 新增 6 张本系列图：`fig-three-schema`、`fig-cartesian`、`fig-design-steps`、`fig-normal-forms`、`fig-er-convert`、`fig-sql-order`；
- `app.js` 的章节跳转带上了 `&p=N`（原模板只带 `?t=`，多 P 视频会跳错分集）；
- `app.js` 的本地进度存储键与导出文件名改成 `db-cram` 专属，避免同站多个系列互相覆盖。
