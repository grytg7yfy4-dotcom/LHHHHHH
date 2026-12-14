# 论文精读 · 逐段笔记

把论文拆成几段，**一段只讲一件事**：它想解决什么问题、怎么做的、结果如何。
公式只留必须的，术语随手解释，手机上也能顺着读下来。

- 入口：<https://grytg7yfy4-dotcom.github.io/LHHHHHH/papers/>
- 参考视频：[Transformer 论文逐段精读](https://www.bilibili.com/video/BV1pu411o7BE)（跟李沐学AI，87 分钟）
- 原文：[Attention Is All You Need](https://arxiv.org/abs/1706.03762)（NeurIPS 2017）

## 页面

| 页面 | 干什么 |
| --- | --- |
| `index.html` | 论文库：清单 + 进度 + 「怎么加一篇」 |
| `transformer.html` | Transformer 正文：8 段拆解 + 4 张图 + 3 道自测 |
| `gnn.html` | 图神经网络入门（Distill）：8 段拆解 + 3 张图 + 3 道自测 |
| `cheatsheet.html` | Transformer 速查表：5 个公式、3 张表、容易记错的 4 条 |

## 一篇论文的写法

每张卡固定四件套，顺序不要乱：

1. `lead`：一句话结论，用 `<b>` 标出关键词；
2. `paras`：最多两段，每段一件事（为什么 / 怎么做）；
3. `formula` 或 `fig` 或 `table`：至少给一样"硬东西"，公式只用 `<sub>/<sup>`，**不写 LaTeX**；
4. `callout`：最容易错的那一点（`tip` / `note` / `warn`）。

```js
{
  id: 's3', no: 3, sec: '注意力', h: '注意力怎么算',
  lead: '每个词都去问所有词「你和我有多相关」，再按相关度加权。',
  paras: ['…', '…'],
  formula: { f: 'Attention = softmax( QK<sup>T</sup> / √d<sub>k</sub> ) · V', n: '…' },
  fig: { svg: figAttn(), cap: '…' },
  callout: { type: 'tip', t: '…' }
}
```

## 加一篇新论文

1. 复制 `data/paper-transformer.js` → `data/paper-<id>.js`，改 `PAPER_DATA` 里的字段；
2. 复制 `transformer.html` → `<id>.html`，把 `<script>` 里的 `paper-transformer.js` 和 `body` 上的 `data-paper` 改掉；
3. 在 `data/papers.js` 的 `papers` 数组里加一条索引（`status: 'todo'` 是先占位）；
4. 打开页面检查：公式不溢出、图有说明、手机端 430px 不断行。

不用构建、不用装依赖，双击 HTML 就能看。

## 目录

```
papers/
├─ index.html / transformer.html / cheatsheet.html
├─ assets/
│  ├─ style.css     复用 ml15 的设计系统（颜色/卡片/公式/表格）
│  ├─ extra.css     本模块补充：窄屏公式换行、标题缩放
│  ├─ app.js        渲染器（读 data/*.js，生成全部页面）
│  └─ favicon.svg   「论」字图标
├─ data/
│  ├─ papers.js            论文清单 + 站点信息
│  ├─ paper-transformer.js 本篇正文（卡片 / 图 / 自测）
│  └─ cheatsheet.js        速查表
└─ README.md
```

## 内容来源

按视频的讲解顺序整理，公式和数字取自原论文；正文是整理稿，不是逐字稿。
原文之后才成为共识的部分（例如 pre-norm 取代 post-norm）会明确标注为「后话」。
