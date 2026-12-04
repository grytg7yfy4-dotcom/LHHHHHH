# 大模型入门 · 图解笔记

把吴恩达《Generative AI with LLMs》中文版（B 站 [BV1sMEyzhEM3](https://www.bilibili.com/video/BV1sMEyzhEM3)，只取 P01–P28，约 3.5 小时）拆成 5 集、31 个知识点、24 道自测题，配公式、对比表与易错点。

格式与 [ml15](../ml15/) 完全一致：同一套 `assets/style.css` + `app.js` + `figures.js`，同一套 `content/*.json` → `_build/build.py` → `data/*.js` 的构建链。

## 内容结构

| 集 | 标题 | 对应分 P | 知识点 | 自测 |
|---|---|---|---|---|
| 1 | 大模型到底在做什么 | P01–P05、P08–P09 | 6 | 5 |
| 2 | Transformer 怎么读懂一句话 | P06–P07、P10 | 6 | 5 |
| 3 | 从「会接龙」到「听指令」 | P11–P19 | 7 | 5 |
| 4 | 让它讨喜：RLHF 三件套 | P20–P28 | 6 | 4 |
| 5 | 能信到什么程度 | P15–P16、P21、P55–P57 | 6 | 5 |

合计 31 个知识卡、24 道自测、6 组速查表。

## 目录

```
llm-intro/
├─ index.html / ep01~05.html / cheatsheet.html / learn-log.html   # 构建产物，勿手改
├─ assets/     style.css / app.js / figures.js / favicon.svg      # 与 ml15 共用
├─ content/    meta.json / ep01~05.json / cheatsheet.json / learnlog.json
├─ data/       course-data.js / learnlog.js / compare.js / supplement.js（构建生成）
└─ _build/build.py
```

## 本地预览

```bat
python _build\build.py
python -m http.server 8787 --directory .
```

然后打开 <http://127.0.0.1:8787/index.html>。

## 改内容

只改 `content/`，然后重新构建：

- `meta.json`：系列信息、模块、分集元数据（标题 / 时长 / 标签 / oneLiner）
- `epXX.json`：本集的 `core`、`takeaways`、`concepts`、`quiz`
- `cheatsheet.json`：速查表分组

知识点卡的字段与顺序见仓库根目录 `规范/知识点总结规范.md` 第三章。

## 与规范的差异

- **`chapters` 为空**：B 站分 P 之间没有可靠的字幕时间戳来源，暂不生成时间点跳转；`bvid` 已填，右上角「B 站原片」可直达。
- **未做 `compare.html` / `supplement.html`**：规范中标注为「推荐」，本系列只做了 5 类页面（首页 / 分集 / 速查表 / 学习记录 + 8 个构建页）。如需对比参考课程，补 `content/compare.json` 后重新构建即可自动生成。
- **`fig-hero-llm`** 为本系列新增的首页图（左：下一个词的概率；右：训练三段），写在 `assets/figures.js` 里，与其他系列互不影响。

## 内容来源与授权

- 课程：DeepLearning.AI《Generative AI with LLMs》中文版，B 站 UP 主「吴恩达深度学习」，译自宝玉等人字幕。
- 本笔记是学习整理，公式与结论为通用知识，表述为原创；引用课程观点时已注明对应分 P。
