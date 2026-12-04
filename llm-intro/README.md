# 大模型入门 · 图解笔记（全 59 讲）

把 B 站「吴恩达深度学习」的 [《LLM 大模型教程》](https://www.bilibili.com/video/BV1sMEyzhEM3)（DeepLearning.AI 中文版，59 个分 P，约 6 小时）逐讲拆成知识点：**59 集 / 112 个知识卡 / 59 道自测**，配速查表与学习记录。

格式与 [ml15](../ml15/) 一致：同一套 `assets/style.css` + `app.js` + `figures.js`，同一套 `content/*.json` → `_build/build.py` 构建链。

## 六段结构

| 模块 | 讲次 | 内容 |
|---|---|---|
| 基础 | P01–P10 | 它是什么、怎么生成、Transformer 内部 |
| 微调 | P11–P19 | 指令微调、PEFT、LoRA、软提示 |
| 对齐 | P20–P28 | RLHF 三件套、奖励黑客、DPO |
| 通识·原理 | P29–P40 | 换个视角理解能力来源与边界 |
| 通识·方法 | P41–P49 | RAG、成本、选型、Agent |
| 通识·影响 | P50–P59 | 工作拆解、团队、行业与社会影响 |

## 目录

```
llm-intro/
├─ index.html / ep01~59.html / cheatsheet.html / learn-log.html
├─ assets/     style.css / app.js / figures.js / favicon.svg
├─ content/    meta.json / ep01~59.json / cheatsheet.json / learnlog.json
│  └─ _deep/   e01~e05.json（原 5 集精讲的卡片库，供复用）
├─ data/       course-data.js / learnlog.js
└─ _build/build.py
```

## 内容规范与偏差

严格按 `规范/知识点总结规范.md` 第三章的字段组织（`oneLiner` / `core` / `takeaways` / `concepts` / `quiz`），但**密度按单集长度缩放**：

| 项 | 规范要求 | 本系列 |
|---|---|---|
| 知识卡 / 集 | 6~9 | **2~3**（单集只有 2~13 分钟，硬凑会灌水） |
| 要点 / 集 | 5 条 | **3 条** |
| 自测 / 集 | 4~5 题 | **1 题**（够自查是否听懂；深度题集中在 5 集精讲里） |
| 章节跳转 | B 站时间戳 | **分 P 直达链接**（`?p=N`，比时间戳可靠） |

技术向的 28 讲（P01–P28）复用原 5 集精讲里的 31 张卡片，保证与之前的深度内容一致；通识向的 31 讲（P29–P59）是新写的。

## 标记「已学」

当前 `content/learnlog.json` 为空，所有讲显示「未学」。三种标记方式：

1. **自动同步真实进度**（推荐）：
   ```bat
   工具\同步B站学习记录.bat
   ```
   需要 `工具/bili_cookie.txt` 里放 B 站 SESSDATA（浏览器 F12 → Application → Cookies → bilibili.com）。脚本会写 `data/learnlog.js`，刷新页面即可看到进度与完成徽章。
2. **手动标记**：打开某一讲，点「标记已学完」，记录存在浏览器本地。
3. **直接改数据**：在 `content/learnlog.json` 的 `entries` 里加 `{"no": 6, "progress": 100, "watched": true}`，重新构建。

## 构建

```bat
python _build\build.py
python -m http.server 8787 --directory .
```

打开 <http://127.0.0.1:8787/index.html>。

## 相比模板做的三处适配

- **`fig-course-map-grid`**：59 个圆点塞不进原来的一行时间轴，改成每行 20 个的三行网格（模块色带仍保留）。
- **`?p=N` 直达**：每讲页的「看这一讲 P6」直接跳到对应分 P，比原来只能跳合集首页更有用。
- **`fig-hero-llm`**：首页图换成「下一个词的概率 + 训练三段」，不再是机器学习的散点图。
