/* 自动生成，勿手改 */
window.ML15_COURSE = {
 "meta": {
  "title": "高等数学（上）· 图解笔记",
  "short": "高数速成",
  "up": "框框老师",
  "owner": "廖恒",
  "bvid": "BV1mN411r7VM",
  "seasonUrl": "https://www.bilibili.com/video/BV1mN411r7VM",
  "repo": "https://github.com/grytg7yfy4-dotcom/LHHHHHH",
  "site": "https://grytg7yfy4-dotcom.github.io/LHHHHHH/math-cram/",
  "totalSec": 12993,
  "builtAt": "2026-12-27",
  "ui": {
   "kicker": "B 站 · 框框老师 · 4 个分 P",
   "heroTitle": "3.6 小时串完积分",
   "heroLead": "从不定积分到定积分及其应用，按视频板书整理 {concepts} 个知识点：先背熟基本积分表，再练两类换元、分部积分、定积分技巧与几何应用。",
   "heroCaption": "左边：积分方法怎么选；右边：三角函数六边形记法。",
   "cta": "从第 1 讲开始 →",
   "footerSeries": "高等数学（上）",
   "compareLabel": "对比参考课程",
   "compareTitle": "本课程 vs 参考课程",
   "compareSub": "逐知识点对比：哪些讲透了、哪些只讲一半、哪些没讲。",
   "suppTitle": "知识点补充",
   "qxName": "本课程",
   "refName": "参考课程",
   "navExtra": [],
   "logo": "微",
   "logoColors": [
    "#b45309",
    "#d97706"
   ],
   "searchPlaceholder": "搜分 P：凑微分 / 分部积分 / 降幂 / 反常积分 / 弧长 …",
   "cheatPlaceholder": "搜：基本积分表 / 万能公式 / Wallis / 旋转体体积 …",
   "finishedAt": "2026-12-27",
   "heroFigure": "fig-hero-math",
   "mapFigure": "fig-course-map"
  }
 },
 "modules": [
  {
   "id": "m1",
   "name": "不定积分",
   "desc": "基本积分表、两类换元、分部积分、有理式与万能公式"
  },
  {
   "id": "m2",
   "name": "定积分",
   "desc": "定积分求极限、换元与分部、偶倍奇零、降幂、华里士"
  },
  {
   "id": "m3",
   "name": "定积分的应用",
   "desc": "反常积分判敛、面积、旋转体体积、弧长与侧面积"
  }
 ],
 "episodes": [
  {
   "no": 1,
   "p": 7,
   "bvid": "BV1mN411r7VM",
   "cid": 1176710653,
   "title": "第六讲：不定积分（一）",
   "short": "不定积分（一）",
   "module": "m1",
   "duration": 3620,
   "publish": "2023-06-27",
   "tags": [
    "基本积分表",
    "凑微分",
    "三角六边形",
    "第二类换元"
   ],
   "oneLiner": "背熟 18 条基本积分表，掌握第一换元（凑微分）的五个模式、三角函数六边形记法，以及第二类换元去根号的三类代换。",
   "chapters": [
    {
     "from": 0,
     "to": 2554,
     "title": "凑微分法（第 1 换元法）"
    },
    {
     "from": 2554,
     "to": 3620,
     "title": "第 2 换元法"
    }
   ],
   "core": "积分的一切技巧最后都落在基本积分表上：**第一换元凑出 dφ(x)，第二换元去根号**。",
   "takeaways": [
    "基本积分表 18 条是所有技巧的终点，必须背熟到条件反射。",
    "第一换元（凑微分）五个模式，核心口诀「提谁视谁」。",
    "三角函数六边形一次记 6 求导 + 6 反推 + 4 对数积分，共 16 条。",
    "第二类换元的唯一目标是去根号，最后一定要回代。",
    "三类三角代换：减用 sin、加用 tan、平方差用 sec。"
   ],
   "concepts": [
    {
     "h": "原函数与不定积分",
     "lead": "求不定积分就是找**全体原函数**：若 F′(x) = f(x)，则 ∫f(x)dx = F(x) + C。",
     "body": "求导是「已知函数求变化率」，积分是它的逆运算：已知导数，去找原来的函数。比如 (x²)′ = 2x，所以 ∫2x dx = x² + C。\n\n这里的关键是 **C**：x² + 1、x² − 5 的导数都是 2x，所以不定积分写出的是一整族函数，不是某一个。原函数存在定理保证：连续函数一定有原函数。\n\n不定积分的结果是函数（带 +C）；后面要学的定积分结果是一个数。两者记号只差上下限，概念完全不同。",
     "formula": {
      "f": "∫ f(x) dx = F(x) + C，其中 F′(x) = f(x)",
      "n": "F(x) 是 f(x) 的一个原函数，C 为任意常数。"
     },
     "pitfall": "漏写 + C；或者把 ∫f(x)dx 当成某一个确定的原函数。",
     "tip": "做积分先问自己：谁的导数是它？"
    },
    {
     "h": "直接积分表（18 条）",
     "lead": "基本积分表 18 条是**所有积分方法的终点**：任何技巧最后都要落到这张表上。",
     "body": "直接积分就是「被积函数能直接对照公式」，不需要换元或分部。表里的公式分成几族：幂函数与指数、六个三角函数、含 x²±a² 或 √(a²−x²) 的反三角/对数型有理积分。\n\n最常用的是前 12 条：幂函数、1/x、指数、sin/cos、tan/cot、sec/csc、sec²/csc² 与 arctan。后 6 条把分母配成 a²±x² 或根式形式，对应 ln 与 arcsin。\n\n注意 (2) ∫dx/x = ln|x| + C 带绝对值，后面的对数型积分也都带 |·|。公式 (18) 根号内是 x² ± a²，结果都是 ln|x + √(x² ± a²)| + C。",
     "list": [
      "(1) ∫x<sup>a</sup>dx = x<sup>a+1</sup>/(a+1) + C（a ≠ −1）",
      "(2) ∫dx/x = ln|x| + C",
      "(3) ∫a<sup>x</sup>dx = a<sup>x</sup>/ln a + C",
      "(4) ∫sin x dx = −cos x + C",
      "(5) ∫cos x dx = sin x + C",
      "(6) ∫tan x dx = −ln|cos x| + C",
      "(7) ∫cot x dx = ln|sin x| + C",
      "(8) ∫sec x dx = ln|sec x + tan x| + C",
      "(9) ∫csc x dx = ln|csc x − cot x| + C",
      "(10) ∫sec<sup>2</sup>x dx = tan x + C",
      "(11) ∫csc<sup>2</sup>x dx = −cot x + C",
      "(12) ∫dx/(1+x<sup>2</sup>) = arctan x + C",
      "(13) ∫dx/(x<sup>2</sup>+a<sup>2</sup>) = (1/a)arctan(x/a) + C",
      "(14) ∫dx/(x<sup>2</sup>−a<sup>2</sup>) = (1/2a)ln|(x−a)/(x+a)| + C",
      "(15) ∫dx/(a<sup>2</sup>−x<sup>2</sup>) = (1/2a)ln|(a+x)/(a−x)| + C",
      "(16) ∫dx/√(1−x<sup>2</sup>) = arcsin x + C",
      "(17) ∫dx/√(a<sup>2</sup>−x<sup>2</sup>) = arcsin(x/a) + C",
      "(18) ∫dx/√(x<sup>2</sup>±a<sup>2</sup>) = ln|x + √(x<sup>2</sup>±a<sup>2</sup>)| + C"
     ],
     "pitfall": "∫sec²x dx 和 ∫csc²x dx 的符号相反；∫sin x dx 是 −cos x，符号最容易记反。",
     "tip": "把 18 条抄成一张表，睡前默写，错哪条圈哪条。"
    },
    {
     "h": "凑微分法（第一换元）",
     "lead": "第一换元法（凑微分）：把被积式凑成 **f(□)d□** 的形式，再套基本积分表。",
     "body": "遇到复合函数，先看「外面的因子」是不是「里面函数的导数」。如果是，就把这个因子连同 dx 一起写进微分号，变成 d(里面那个函数)。\n\n例如 ∫f(ln x)·(1/x)dx，因为 d(ln x) = dx/x，所以就是 ∫f(ln x)d(ln x)。再看 ∫f(1/x)·(1/x²)dx：d(1/x) = −dx/x²，所以多一个负号。\n\n口诀「**提谁视谁**」：把某个因子提进 d 里，看被积式剩下的是不是恰好是它的函数。五类常见模式见下方列表，考场上基本都在里面。",
     "formula": {
      "f": "∫ f(φ(x)) φ′(x) dx = ∫ f(φ(x)) dφ(x) = F(φ(x)) + C",
      "n": "φ(x) 是「里面」的函数，φ′(x) 是外面要凑出的因子。"
     },
     "list": [
      "① ∫f(ln x)·(1/x)dx = ∫f(ln x)d(ln x)",
      "② ∫f(1/x)·(1/x²)dx = −∫f(1/x)d(1/x)",
      "③ ∫f(sin x)·cos x dx = ∫f(sin x)d(sin x)",
      "④ ∫f(√x)·1/(2√x)dx = ∫f(√x)d(√x)",
      "⑤ ∫f(tan x)·sec²x dx = ∫f(tan x)d(tan x)"
     ],
     "pitfall": "凑微分时丢系数或符号：d(1/x) = −dx/x²、d(2x) = 2dx、d(x²) = 2x dx，都要把系数补回去。",
     "tip": "「提谁视谁」：提进 d 里看是谁，外面剩下的是不是它的函数。"
    },
    {
     "h": "三角函数的六边形记法",
     "lead": "把六个三角函数放进六边形，**6 条求导 + 6 条反推积分 + 4 条对数积分**一次记完。",
     "body": "六边形排布：左上 sin、右上 cos、右 cot、右下 csc、左下 sec、左 tan，中心是 1；左半边（sin、tan、sec）记正号，右半边（cos、cot、csc）记负号。\n\n四条口诀：① 左右互换——sin 与 cos 互相求导；② 往下平方——tan 往下是 sec²，cot 往下是 csc²；③ 自己乘以上面——sec 上面是 tan，csc 上面是 cot；④ 自己加上面再取 ln——sec + tan 与 csc + cot 给出两条对数积分公式，再配合反推得到另外两条。\n\n右半边三个函数求导都带负号；4 条对数积分里，带 sec + tan 的是正号，带 csc + cot 的是负号。",
     "fig": "fig-hexagon",
     "figCap": "六边形记法：六个顶点加中心 1，左正右负；四条口诀分别对应求导与对数积分公式。",
     "list": [
      "求导：(sin x)′ = cos x，(cos x)′ = −sin x",
      "求导：(tan x)′ = sec<sup>2</sup>x，(cot x)′ = −csc<sup>2</sup>x",
      "求导：(sec x)′ = sec x·tan x，(csc x)′ = −csc x·cot x",
      "积分：∫tan x dx = ln|sec x| + C，∫cot x dx = −ln|csc x| + C",
      "积分：∫sec x dx = ln|sec x + tan x| + C，∫csc x dx = −ln|csc x + cot x| + C"
     ],
     "pitfall": "忘记 cos、cot、csc 三个右半边函数求导带负号；或把 ∫csc x dx 的符号写反。",
     "tip": "左正右负、往下平方、自己乘上面、自己加上面取 ln。"
    },
    {
     "h": "例：∫dx/(1+eˣ) 的三种方法",
     "lead": "∫dx/(1+eˣ) 是凑微分的经典题：**恒等变形、同乘 e⁻ˣ、同乘 eˣ 化有理式**三条路都能走。",
     "body": "法 1（恒等变形）：把分子 1 写成 (1+eˣ) − eˣ，原式 = ∫[1 − eˣ/(1+eˣ)]dx = x − ln(1+eˣ) + C。\n\n法 2（同乘 e⁻ˣ）：1/(1+eˣ) = e⁻ˣ/(e⁻ˣ+1)，而 d(e⁻ˣ+1) = −e⁻ˣdx，原式 = −ln(1+e⁻ˣ) + C。它与法 1 是同一个结果：−ln(1+e⁻ˣ) = x − ln(1+eˣ)。\n\n法 3（同乘 eˣ）：原式 = ∫eˣ/[eˣ(1+eˣ)]dx，令 t = eˣ，得 ∫dt/[t(1+t)] = ∫(1/t − 1/(1+t))dt = ln|t| − ln|1+t| + C = x − ln(1+eˣ) + C。",
     "formula": {
      "f": "∫ dx/(1+e<sup>x</sup>) = x − ln(1+e<sup>x</sup>) + C",
      "n": "三种方法结果相同；法 2 最适合直接凑微分，法 3 演示有理分式裂项。"
     },
     "pitfall": "法 2 凑 d(e⁻ˣ+1) 时忘记负号；法 3 换元后忘记回代 t = eˣ。",
     "tip": "看到 1/(1+eˣ)，第一反应：同乘 e⁻ˣ 凑微分。"
    },
    {
     "h": "第二类换元的总思路",
     "lead": "第二类换元是**主动令 x = φ(t)**，目标只有一个——把根号去掉。",
     "body": "第一类换元是「凑」：把已有的复合结构塞进 d 里；第二类换元是「换」：主动引入新变量 t，把 x 写成 t 的函数，使根号变成有理式。\n\n标准流程：令 x = φ(t) → 把 dx 换成 φ′(t)dt、根号换成 t 的有理式 → 对 t 积分 → 最后再把 t 回代成 x（常用直角三角形法）。\n\n记住一句话：「复杂 → 简单，去根号」。根号去掉了，剩下的就是基本积分表或有理分式那一套。",
     "formula": {
      "f": "∫ f(x) dx = ∫ f(φ(t)) φ′(t) dt = G(t) + C = G(φ<sup>−1</sup>(x)) + C",
      "n": "φ 单调可导，t = φ⁻¹(x) 是反解出来的回代关系。"
     },
     "pitfall": "换元后忘记回代；或回代时根号符号没按 t 的范围取舍。",
     "tip": "见根号就换元；换元之后，最后一步一定要回代。"
    },
    {
     "h": "三种三角代换",
     "lead": "根式是 a²−x²、a²+x²、x²−a² 时，分别用 **sin、tan、sec** 代换。",
     "body": "① 含 √(a²−x²)：令 x = a sin t，则 √(a²−x²) = a cos t，dx = a cos t dt。\n② 含 √(a²+x²)：令 x = a tan t，则 √(a²+x²) = a sec t，dx = a sec²t dt。\n③ 含 √(x²−a²)：令 x = a sec t，则 √(x²−a²) = a tan t，dx = a sec t tan t dt。\n\n选择依据就是根号里是「减、加、平方差」——减用 sin，加用 tan，平方差用 sec。t 的范围按主值区间取，保证根号开出来取正。",
     "table": {
      "head": [
       "根式",
       "代换",
       "化简后",
       "dx"
      ],
      "rows": [
       [
        "√(a²−x²)",
        "x = a sin t",
        "a cos t",
        "a cos t dt"
       ],
       [
        "√(a²+x²)",
        "x = a tan t",
        "a sec t",
        "a sec²t dt"
       ],
       [
        "√(x²−a²)",
        "x = a sec t",
        "a tan t",
        "a sec t·tan t dt"
       ]
      ]
     },
     "pitfall": "代换后漏乘 dx 因子；或把三种代换的对应关系记混（尤其 sec 对应 x²−a²）。",
     "tip": "减 sin、加 tan、平方差 sec；画直角三角形看谁是谁。"
    },
    {
     "h": "一次根式与多重根式代换",
     "lead": "一次根式 √(ax+b) 令它等于 t；同时含 ᵐ√x 与 ⁿ√x，令 **lcm(m,n) 次根号** 为 t。",
     "body": "类型 ②：含一次根式 √(ax+b)，直接令 √(ax+b) = t，则 x = (t²−b)/a，dx = (2t/a)dt，根号自然消失。\n\n类型 ③：同时含 ᵐ√x 与 ⁿ√x，取 m、n 的最小公倍数 l，令 ˡ√x = t，则 x = tˡ，dx = l·t^(l−1)dt，所有根式都变成 t 的整数次幂。\n\n例 ∫dx/(∛x+√x)：m=3、n=2，l=6，令 t = ⁶√x，得 ∫6t⁵/(t²+t³)dt = 6∫t³/(t+1)dt，再拆项积分并回代。",
     "formula": {
      "f": "∫ dx/(∛x + √x) = 2√x − 3∛x + 6⁶√x − 6ln(1 + ⁶√x) + C",
      "n": "t = ⁶√x；x = t⁶，dx = 6t⁵dt，∛x = t²，√x = t³。"
     },
     "list": [
      "令 t = ⁶√x，则 x = t⁶，dx = 6t⁵dt",
      "∛x = t²，√x = t³，原式 = 6∫t³/(t+1)dt",
      "拆项：t³ = (t³+1) − 1 → 6∫(t²−t+1)dt − 6∫dt/(t+1)",
      "积分：6(t³/3 − t²/2 + t) − 6ln|t+1| + C",
      "回代：2√x − 3∛x + 6⁶√x − 6ln(1+⁶√x) + C"
     ],
     "pitfall": "只换其中一个根式，另一个根号还在；或最小公倍数取错。",
     "tip": "根式混在一起：取最小公倍数，一次换干净。"
    },
    {
     "h": "例：∫dx/[(1−x)√(1−x²)]",
     "lead": "含 √(1−x²) 就令 x = sin t，化到 t 的有理积分后，用**直角三角形**回代。",
     "body": "第一步代换：令 x = sin t，则 √(1−x²) = cos t，dx = cos t dt，被积式化为 ∫cos t/[(1−sin t)cos t]dt = ∫dt/(1−sin t)。\n\n第二步化简：分子分母同乘 1+sin t，得 ∫(1+sin t)/cos²t dt = ∫sec²t dt + ∫sin t/cos²t dt = tan t + sec t + C。\n\n第三步回代：画直角三角形，对边 x、斜边 1、邻边 √(1−x²)，读出 tan t = x/√(1−x²)、sec t = 1/√(1−x²)，所以答案是 (x+1)/√(1−x²) + C。",
     "formula": {
      "f": "∫ dx/[(1−x)√(1−x²)] = (x + 1)/√(1−x²) + C",
      "n": "x = sin t，回代时 tan t = x/√(1−x²)，sec t = 1/√(1−x²)。"
     },
     "pitfall": "∫sin t/cos²t dt = sec t（不是 −sec t）；同乘 1+sin t 后忘把 1−sin²t 写成 cos²t。",
     "tip": "回代口诀：对边 x、邻边 √、斜边 1，先标图再读 tan / sec。"
    }
   ],
   "quiz": [
    {
     "q": "∫x² dx = ?",
     "a": "x³/3 + C",
     "why": "幂函数公式取 a=2；别忘 +C。"
    },
    {
     "q": "∫sec x dx = ?",
     "a": "ln|sec x + tan x| + C",
     "why": "六边形口诀 ④：自己加上面取 ln，sec + tan 是正号那条。"
    },
    {
     "q": "∫dx/(1+eˣ) 最快的一步怎么做？",
     "a": "同乘 e⁻ˣ，得 −ln(1+e⁻ˣ)+C。",
     "why": "因为 d(e⁻ˣ+1) = −e⁻ˣdx，直接凑微分。"
    },
    {
     "q": "∫dx/(∛x+√x) 应令 t 等于什么？",
     "a": "t = ⁶√x。",
     "why": "3 与 2 的最小公倍数是 6，令 6 次根号等于 t 可一次换干净。"
    },
    {
     "q": "第二类换元法与第一换元法的本质区别？",
     "a": "第一类是把已有因子凑成 dφ(x)；第二类是主动令 x=φ(t) 去根号。",
     "why": "第二类最后必须回代，常配合直角三角形法。"
    }
   ]
  },
  {
   "no": 2,
   "p": 8,
   "bvid": "BV1mN411r7VM",
   "cid": 1179234875,
   "title": "第六讲：不定积分（二）",
   "short": "不定积分（二）",
   "module": "m1",
   "duration": 2677,
   "publish": "2023-06-29",
   "tags": [
    "分部积分",
    "快速积分法",
    "有理分式",
    "万能公式"
   ],
   "oneLiner": "用「反对幂三指」选分部积分的 u，用表格法秒杀多项式乘指数/三角，再用裂项与万能公式处理分式积分。",
   "chapters": [
    {
     "from": 0,
     "to": 1406,
     "title": "分部积分法（好多「秒杀法」）"
    },
    {
     "from": 1406,
     "to": 2677,
     "title": "分式函数求积分（有「万能公式」）"
    }
   ],
   "core": "两类函数相乘用分部，u 按**「反对幂三指」**；多项式乘指数/三角用**表格法**直接写答案。",
   "takeaways": [
    "被积函数是两类不同函数相乘 → 分部积分 ∫u dv = uv − ∫v du。",
    "「反对幂三指」：排在前面的取作 u（求导），后面的凑 dv（积分）。",
    "快速积分法（表格法）：求导列 × 积分列，对角相乘，符号 + − + −。",
    "指数 × 三角是循环型：两次分部后移项求解。",
    "有理分式 Δ>0 裂项、Δ<0 配方；1±sin x 先同乘共轭，万能公式保底。"
   ],
   "concepts": [
    {
     "h": "分部积分公式与「反对幂三指」",
     "lead": "被积函数是两类不同函数相乘时，用 ∫u dv = uv − ∫v du，u 按**「反对幂三指」**排。",
     "body": "公式由乘积求导 (uv)′ = u′v + uv′ 两边积分得到：∫u dv = uv − ∫v du。它把原积分换成另一个积分，换得好就变简单。\n\nu 的选择口诀「**反对幂三指**」：反三角函数 → 对数函数 → 幂函数 → 三角函数 → 指数函数，排在前面的取作 u（求导后变简单），排在后面的凑进 dv（容易积出来）。\n\n例如 ∫x·eˣdx 中 x 是幂、eˣ 是指，取 u = x、dv = eˣdx；∫x²·ln x dx 中 ln x 是对数，排在幂前，取 u = ln x；∫x·arctan x dx 取 u = arctan x。",
     "formula": {
      "f": "∫ u dv = uv − ∫ v du",
      "n": "u 选求导后变简单的，dv 选容易积出来的。"
     },
     "list": [
      "∫x·e<sup>x</sup>dx：u = x，dv = e<sup>x</sup>dx",
      "∫x<sup>2</sup>·ln x dx：u = ln x，dv = x<sup>2</sup>dx",
      "∫x·arctan x dx：u = arctan x，dv = x dx"
     ],
     "pitfall": "u、v 选反会把积分越变越复杂（如 ∫x·eˣdx 让 eˣ 当 u）；只有两类不同函数相乘时才考虑分部。",
     "tip": "「反对幂三指」，谁在前谁做 u（求导），后面的凑 dv（积分）。"
    },
    {
     "h": "例：∫x²eˣ dx 分步解法",
     "lead": "连续两次分部，把 x² 一路求导降到常数，eˣ 一直凑进微分。",
     "body": "第一次：∫x²eˣdx = ∫x²d(eˣ) = x²eˣ − ∫eˣ·2x dx = x²eˣ − 2∫x eˣ dx。\n\n第二次对 ∫x eˣdx 再用分部：∫x eˣdx = x eˣ − ∫eˣdx = x eˣ − eˣ。\n\n代回：原式 = x²eˣ − 2(x eˣ − eˣ) + C = eˣ(x² − 2x + 2) + C。幂函数每求导一次降一阶，x² 所以分部两次。",
     "formula": {
      "f": "∫x<sup>2</sup>e<sup>x</sup>dx = e<sup>x</sup>(x<sup>2</sup> − 2x + 2) + C",
      "n": "x² 求导两次变成常数，eˣ 积分后仍是 eˣ。"
     },
     "pitfall": "第二次分部时符号弄反：−2∫x eˣdx = −2(x eˣ − eˣ)，展开是 −2x eˣ + 2eˣ。",
     "tip": "幂 × 指数：幂求导、指数积分，分部到幂消失为止。"
    },
    {
     "h": "快速积分法（表格法 / 秒杀）",
     "lead": "表格法把多次分部变成**一列求导、一列积分、对角相乘、符号正负交替**，直接写答案。",
     "body": "适用：多项式 × eˣ / sin x / cos x。左列把多项式逐次求导到 0，右列把指数或三角逐次积分同样次数，然后「对角相乘、符号交替」。\n\n以 ∫x²eˣdx 为例：左列 x² → 2x → 2 → 0；右列 eˣ → eˣ → eˣ；答案 = x²eˣ − 2x eˣ + 2eˣ + C。\n\n口诀：「照抄 x²，往下求导，正负相间，先正后负再正」。这比一次次写分部快得多，考试时可以直接用。",
     "formula": {
      "f": "∫x<sup>2</sup>e<sup>x</sup>dx = x<sup>2</sup>·e<sup>x</sup> − 2x·e<sup>x</sup> + 2·e<sup>x</sup> + C",
      "n": "左列求导到 0，右列积分；符号 +、−、+ 交替。"
     },
     "table": {
      "head": [
       "求导列",
       "积分列",
       "符号"
      ],
      "rows": [
       [
        "x²",
        "eˣ",
        "+"
       ],
       [
        "2x",
        "eˣ",
        "−"
       ],
       [
        "2",
        "eˣ",
        "+"
       ],
       [
        "0",
        "eˣ",
        "结束"
       ]
      ]
     },
     "pitfall": "右列要做的是「积分」不是求导；符号从 + 开始交替，别从 − 开始。",
     "tip": "表格列出来，对角乘起来，符号 + − + −。"
    },
    {
     "h": "例：∫x²cos x dx 与 ∫x³cos x dx",
     "lead": "多项式乘 sin/cos 照样表格法：先把 cos x dx 写成 d(sin x)，再让两列对齐。",
     "body": "∫x²cos x dx：u = x²，v = sin x（因为 ∫cos x dx = sin x）。左列 x² → 2x → 2 → 0；右列 sin x → −cos x → −sin x；符号 + − +。\n\n结果 = x²sin x + 2x cos x − 2sin x + C。\n\n同理 ∫x³cos x dx：左列 x³ → 3x² → 6x → 6 → 0；右列 sin x → −cos x → −sin x → cos x；得 x³sin x + 3x²cos x − 6x sin x − 6cos x + C。",
     "formula": {
      "f": "∫x<sup>2</sup>cos x dx = x<sup>2</sup>sin x + 2x cos x − 2sin x + C",
      "n": "先把 cos x dx 写成 d(sin x)；积分列从 sin x 开始。"
     },
     "pitfall": "积分列符号：∫sin x = −cos x、∫(−cos x) = −sin x、∫(−sin x) = cos x，最容易在第三项写错。",
     "tip": "先改写成 d(sin x)，再套表格法；答案的符号与积分列一致。"
    },
    {
     "h": "例：∫e²ˣcos x dx（循环移项）",
     "lead": "指数 × 三角两次分部后又绕回原积分：**移项、合并**就能解出 I。",
     "body": "设 I = ∫e²ˣcos x dx。第一次取 u = e²ˣ、dv = cos x dx：I = e²ˣsin x − 2∫e²ˣsin x dx。\n\n对 J = ∫e²ˣsin x dx 再分部，u 仍取 e²ˣ、dv = sin x dx：J = −e²ˣcos x + 2∫e²ˣcos x dx = −e²ˣcos x + 2I。\n\n代回：I = e²ˣsin x + 2e²ˣcos x − 4I，所以 5I = e²ˣ(sin x + 2cos x)，I = e²ˣ(2cos x + sin x)/5 + C。",
     "formula": {
      "f": "∫e<sup>2x</sup>cos x dx = e<sup>2x</sup>(2cos x + sin x)/5 + C",
      "n": "两次分部后解方程 5I = e²ˣ(sin x + 2cos x)。"
     },
     "pitfall": "两次分部的 u 要选同一类函数（这里都选指数），否则绕回来符号会错；别忘记除以系数 5。",
     "tip": "循环型：分部两次 → 移项 → 除以系数。"
    },
    {
     "h": "有理分式积分总策略",
     "lead": "∫P(x)/Q(x)dx 先看分母判别式：**能因式分解就裂项，不能就配方**。",
     "body": "第一步：若分子次数 ≥ 分母次数（假分式），先做多项式除法，化成多项式 + 真分式。\n\n① 分母能因式分解（Δ>0）→ 部分分式裂项，拆成 A/(x−a) 这类项，积分得到 ln。\n② 分母不能分解（Δ<0）→ 配方成 (x+b)² + a²，套 ∫dx/(x²+a²) = (1/a)arctan(x/a)；或凑成 Q′/Q 得 ln|Q|。\n\n例 (1) ∫dx/(x²−x−12)：分母 =(x−4)(x+3)，Δ>0 → 裂项。(3) ∫dx/(x²+x+1)：Δ<0 → 配方。",
     "formula": {
      "f": "∫ P(x)/Q(x) dx → Δ>0 裂项；Δ<0 配方 + ∫dx/(a<sup>2</sup>+x<sup>2</sup>) 或 ∫Q′/Q dx",
      "n": "先除假分式，再按判别式选裂项或配方。"
     },
     "pitfall": "假分式不先做除法就直接裂项；分母有重根或不可约二次因子时裂项形式写错。",
     "tip": "先除、再看 Δ：大于 0 裂项，小于 0 配方。"
    },
    {
     "h": "快速待定系数法",
     "lead": "裂项系数不用解方程组：**去分母后把根代进去**（求谁遮谁）就能秒出 A、B。",
     "body": "例 (2) ∫(5x−1)/(x²−x−2)dx。分母 = (x−2)(x+1)，设 (5x−1)/[(x−2)(x+1)] = A/(x−2) + B/(x+1)。\n\n去分母：A(x+1) + B(x−2) = 5x−1。\n\n令 x = 2 → 3A = 9 → A = 3；令 x = −1 → −3B = −6 → B = 2。所以原式 = 3/(x−2) + 2/(x+1)，积分得 3ln|x−2| + 2ln|x+1| + C。",
     "formula": {
      "f": "A(x+1) + B(x−2) = 5x − 1 → x=2 得 A=3；x=−1 得 B=2",
      "n": "去分母后代入分母的根，直接得到对应系数。"
     },
     "pitfall": "求 A 时要把 x=2 代入「去掉 A 分母」后的等式；展开比较系数法也能做，但慢。",
     "tip": "求 A 遮住 (x−2)、代 x=2；求 B 遮住 (x+1)、代 x=−1。"
    },
    {
     "h": "万能公式法",
     "lead": "三角有理式统一令 **t = tan(x/2)**，sin、cos、dx 全化成 t 的有理函数。",
     "body": "令 t = tan(x/2)，则 x = 2arctan t，并且 sin x = 2t/(1+t²)、cos x = (1−t²)/(1+t²)、dx = 2dt/(1+t²)。\n\n推导 sin x：sin x = 2sin(x/2)cos(x/2) = 2tan(x/2)·cos²(x/2)；而 cos²(x/2) = 1/(1+tan²(x/2)) = 1/(1+t²)，所以 sin x = 2t/(1+t²)。\n\n遇到 sin、cos 同时出现的分式，万能公式能把三角积分变成有理分式积分——一定能做，但计算量通常不小。",
     "formula": {
      "f": "sin x = 2t/(1+t²)，cos x = (1−t²)/(1+t²)，dx = 2dt/(1+t²)",
      "n": "t = tan(x/2)，x = 2arctan t。"
     },
     "pitfall": "万能公式是保底方法；能用同乘共轭、凑微分解决的题，硬套万能公式会算很久。",
     "tip": "sin、cos 同时出现又没有简单结构 → 万能公式；最后别忘回代 t = tan(x/2)。"
    },
    {
     "h": "例：∫dx/(1+sin x)（优先法2）",
     "lead": "同乘共轭 1−sin x 最快（法 2）；万能公式是保底（法 1）。**总结时优先法 2**。",
     "body": "法 2（优先）：1/(1+sin x) = (1−sin x)/(1−sin²x) = (1−sin x)/cos²x，所以原式 = ∫sec²x dx − ∫sin x/cos²x dx = tan x − sec x + C。\n\n法 1（万能公式）：令 t = tan(x/2)，原式 = ∫2dt/(1+t)² = −2/(1+t) + C = −2/(1+tan(x/2)) + C。\n\n两个结果只差一个常数，都是正确答案。法 2 只用两行，所以总结时优先法 2。",
     "formula": {
      "f": "∫ dx/(1+sin x) = tan x − sec x + C",
      "n": "法 2：同乘 1−sin x，凑出 1−sin²x = cos²x。"
     },
     "pitfall": "同乘 1−sin x 后忘把 1−sin²x 换成 cos²x；∫sin x/cos²x dx = sec x，不是 −sec x。",
     "tip": "分母 1±sin x、1±cos x → 先同乘共轭；没有好办法再万能公式。"
    }
   ],
   "quiz": [
    {
     "q": "∫x·eˣ dx = ?",
     "a": "(x − 1)eˣ + C",
     "why": "u = x、dv = eˣdx：x eˣ − ∫eˣdx = (x−1)eˣ + C。"
    },
    {
     "q": "∫x²·ln x dx 中，u 应取什么？",
     "a": "u = ln x",
     "why": "「反对幂三指」，对数函数排在幂函数前面。"
    },
    {
     "q": "用表格法求 ∫x²cos x dx。",
     "a": "x²sin x + 2x cos x − 2sin x + C",
     "why": "左列 x²→2x→2，右列 sin x→−cos x→−sin x，符号 + − +。"
    },
    {
     "q": "(5x−1)/[(x−2)(x+1)] = A/(x−2) + B/(x+1)，A、B 分别是多少？",
     "a": "A = 3，B = 2",
     "why": "去分母后令 x=2 得 A=3，令 x=−1 得 B=2。"
    },
    {
     "q": "∫dx/(1+sin x) 优先用哪种方法？",
     "a": "同乘 1−sin x，得 tan x − sec x + C。",
     "why": "乘共轭后变成 ∫sec²x dx − ∫sin x/cos²x dx，两行出答案。"
    }
   ]
  },
  {
   "no": 3,
   "p": 9,
   "bvid": "BV1mN411r7VM",
   "cid": 1173519165,
   "title": "第七讲：定积分及其应用（一）",
   "short": "定积分（一）",
   "module": "m2",
   "duration": 3273,
   "publish": "2023-06-24",
   "tags": [
    "定积分定义",
    "牛顿-莱布尼茨",
    "换元换限",
    "偶倍奇零",
    "华里士"
   ],
   "oneLiner": "从定积分定义与牛顿-莱布尼茨公式出发，掌握换元必换限、分部带边界，以及偶倍奇零、降幂、华里士三个计算利器。",
   "chapters": [
    {
     "from": 0,
     "to": 1193,
     "title": "利用定积分求数列或函数的极限"
    },
    {
     "from": 1193,
     "to": 1972,
     "title": "利用换元法求定积分"
    },
    {
     "from": 1972,
     "to": 3273,
     "title": "利用分部积分法求定积分"
    }
   ],
   "core": "定积分是数不是函数：**换元必换限、分部带边界、对称看奇偶**；三角高次先降幂。",
   "takeaways": [
    "定积分是数：分割、近似、求和、取极限，几何意义是有向面积。",
    "n 项和加 1/n 的极限，可以写成定积分定义 ∫₀¹f(x)dx。",
    "定积分换元必换限；分部积分要带边界项 [uv]ₐᵇ。",
    "对称区间先看奇偶：偶函数 2 倍，奇函数为 0。",
    "三角高次优先降幂公式；华里士公式放后面，且区间必须是 [0, π/2]。"
   ],
   "concepts": [
    {
     "h": "定积分的定义与几何意义",
     "lead": "定积分是**曲边梯形的有向面积**，结果是一个数；不定积分是函数族。",
     "body": "定义四步：分割、近似、求和、取极限——把 [a,b] 分成 n 段，每段取点 ξᵢ 用矩形面积 f(ξᵢ)Δxᵢ 近似，再令 n→∞ 求极限。\n\n几何意义：f(x) 在 x 轴上方时定积分为正，下方为负；所以「面积」是定积分的绝对值再相加。\n\n基本性质：线性、区间可加性 ∫ₐᵇ = ∫ₐᶜ + ∫_c^b，以及上下限交换变号 ∫ₐᵇ = −∫ᵦᵃ。定积分的结果是一个数，不加 C。",
     "formula": {
      "f": "∫<sub>a</sub><sup>b</sup> f(x) dx = lim<sub>n→∞</sub> Σ<sub>i=1</sub><sup>n</sup> f(ξ<sub>i</sub>)Δx",
      "n": "Δx = (b−a)/n，ξᵢ ∈ [x<sub>i−1</sub>, x<sub>i</sub>]；定积分是极限值，与 t 无关。"
     },
     "pitfall": "把定积分和不定积分混为一谈；定积分不加 C；上下限交换忘记变号。",
     "tip": "先看区间，再看函数正负；面积与定积分差一个绝对值。"
    },
    {
     "h": "用定积分求极限（定积分定义）",
     "lead": "n 项和、n→∞、每项是 i/n 的函数 → 写成 **1/n Σ f(i/n) → ∫₀¹ f(x)dx**。",
     "body": "识别特征：和式里能提出 1/n，把剩下的每一项写成 f(i/n) 的形式。这时极限就是 ∫₀¹ f(x)dx。\n\n例 lim (1/n)Σ 1/[1+(i/n)²] = ∫₀¹ dx/(1+x²) = π/4。\n\n若出现 sin(iπ/n) 或 f(a + i(b−a)/n)，先提系数凑成 (b−a)/n，再对应 ∫ₐᵇ f(x)dx。",
     "formula": {
      "f": "lim<sub>n→∞</sub> (1/n) Σ<sub>i=1</sub><sup>n</sup> f(i/n) = ∫₀<sup>1</sup> f(x) dx",
      "n": "把和式凑成「步长 × 函数值之和」，步长 1/n 对应区间 [0,1]。"
     },
     "pitfall": "项数不是 n、或步长不是 1/n 时硬套；函数 f 必须与 i/n 对应上（如 sin(iπ/n) 要配 π/n）。",
     "tip": "看到 n 项和加 1/n → 定积分定义；先提公因子凑成 f(i/n)。"
    },
    {
     "h": "牛顿-莱布尼茨公式",
     "lead": "定积分 = **原函数在上下限的函数值之差**：∫ₐᵇ f(x)dx = F(b) − F(a)。",
     "body": "这是定积分与不定积分的桥梁：只要找得到 f(x) 的一个原函数 F(x)，就不用真的去求和取极限。\n\n例 ∫₀¹x²dx = x³/3 |₀¹ = 1/3。\n\n使用前提：f(x) 在 [a,b] 上连续，且 F 是它的原函数。如果区间内有瑕点（分母为 0、函数无界），不能直接套，要按反常积分拆开处理。",
     "formula": {
      "f": "∫<sub>a</sub><sup>b</sup> f(x) dx = F(x)|<sub>a</sub><sup>b</sup> = F(b) − F(a)",
      "n": "F′(x) = f(x)，且 f 在 [a,b] 上连续。"
     },
     "pitfall": "被积函数在区间内有瑕点/不连续时直接套用；代入时忘记「上减下」。",
     "tip": "先求原函数，再「上减下」；定积分不加 C。"
    },
    {
     "h": "定积分换元法（换元必换限）",
     "lead": "定积分换元**换元必换限**：上下限跟着 t 一起变，最后不需要回代。",
     "body": "公式：∫ₐᵇ f(x)dx = ∫α^β f(φ(t))φ′(t)dt，其中 x = a 对应 t = α，x = b 对应 t = β。\n\n例 ∫₀¹√(1−x²)dx，令 x = sin t，则 x=0→t=0，x=1→t=π/2，原式 = ∫₀^{π/2}cos²t dt = π/4。\n\n好处：不用回代 x，直接在新变量 t 的上下限下算完。注意换元函数在区间上要单调可导（通常取主值区间）。",
     "formula": {
      "f": "∫<sub>a</sub><sup>b</sup> f(x) dx = ∫<sub>α</sub><sup>β</sup> f(φ(t)) φ′(t) dt",
      "n": "x = a → t = α，x = b → t = β；换元后不再回代。"
     },
     "pitfall": "忘记换限，仍用 x 的上下限；或被积函数与上下限的对应关系搞混。",
     "tip": "「换元换限，限随元走」；算完直接得数。"
    },
    {
     "h": "定积分分部积分法",
     "lead": "定积分的分部积分带上下限：**∫ₐᵇ u dv = [uv]ₐᵇ − ∫ₐᵇ v du**。",
     "body": "选 u 的口诀还是「反对幂三指」。和不定积分的唯一区别是每一项都要带上下限。\n\n例 ∫₀¹ x eˣ dx = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e−1) = 1。\n\n例 ∫₀^{π/2} x cos x dx = [x sin x]₀^{π/2} − ∫₀^{π/2} sin x dx = π/2 − 1。",
     "formula": {
      "f": "∫<sub>a</sub><sup>b</sup> u dv = [uv]<sub>a</sub><sup>b</sup> − ∫<sub>a</sub><sup>b</sup> v du",
      "n": "u 按「反对幂三指」选；边界项 [uv]ₐᵇ 要代上下限。"
     },
     "pitfall": "只算了 ∫v du 而漏掉 [uv]ₐᵇ；或者边界项代入时把上下限写反。",
     "tip": "先分部、后代入；边界项别忘。"
    },
    {
     "h": "偶倍奇零",
     "lead": "区间对称于原点时，**奇函数积分为 0，偶函数为半区间的 2 倍**。",
     "body": "∫₋ₐᵃ 奇函数 dx = 0；∫₋ₐᵃ 偶函数 dx = 2∫₀ᵃ 偶函数 dx。\n\n原理：奇函数在原点两侧的图像关于原点对称，两块有向面积正好抵消；偶函数两侧相同，面积加倍。\n\n例 ∫₋₁¹ x³ dx = 0；∫₋₁¹ x² dx = 2∫₀¹ x² dx = 2/3；∫₋₁¹ (x³ + x²)dx = 0 + 2/3。",
     "formula": {
      "f": "∫<sub>−a</sub><sup>a</sup> 奇 dx = 0，∫<sub>−a</sub><sup>a</sup> 偶 dx = 2∫₀<sup>a</sup> 偶 dx",
      "n": "前提：积分区间关于原点对称，且函数有明显奇偶性。"
     },
     "pitfall": "区间不对称（如 ∫₀¹）也去套；或没先化简被积函数就判断奇偶。",
     "tip": "「偶倍奇零」——先看区间是否对称，再看函数奇偶。"
    },
    {
     "h": "降幂公式（优先）",
     "lead": "遇到 sin²、cos² 等高次三角，先用**降幂公式**降成一次，再积分。",
     "body": "sin²x = (1 − cos2x)/2，cos²x = (1 + cos2x)/2。把平方项变成常数加一次余弦，积分立刻变成基本表里的东西。\n\n例 ∫sin²x dx = ∫(1−cos2x)/2 dx = x/2 − sin2x/4 + C。\n\ntan²x、cot²x 也有降幂：tan²x = sec²x − 1，cot²x = csc²x − 1。高次 sin/cos 可以反复用降幂，或先写成 (sin²)² 再展开。",
     "formula": {
      "f": "sin<sup>2</sup>x = (1 − cos2x)/2，cos<sup>2</sup>x = (1 + cos2x)/2",
      "n": "先降幂成一次，再逐项积分；系数 1/2 别丢。"
     },
     "pitfall": "降幂后忘了系数 1/2；积分 cos2x 得 sin2x/2，不是 sin2x。",
     "tip": "总结时优先降幂；华里士公式排在后面。"
    },
    {
     "h": "华里士公式（Walīs）",
     "lead": "∫₀^{π/2} sinⁿx dx 与 cosⁿx 的积分只与 n 有关：**偶次带 π/2，奇次带 1**。",
     "body": "公式：n 为偶数时=(n−1)/n·(n−3)/(n−2)···(3/4)(1/2)(π/2)；n 为奇数时=(n−1)/n·(n−3)/(n−2)···(4/5)(2/3)·1。\n\n例 ∫₀^{π/2}cos⁴x dx = (3/4)(1/2)(π/2) = 3π/16；∫₀^{π/2}sin³x dx = (2/3)·1 = 2/3。\n\n使用条件严格：区间必须是 [0, π/2]，函数必须是单纯的 sinⁿ 或 cosⁿ。区间不是 [0, π/2] 时，要么先用对称性化过去，要么改用降幂公式。",
     "formula": {
      "f": "∫₀<sup>π/2</sup> sin<sup>n</sup>x dx = ∫₀<sup>π/2</sup> cos<sup>n</sup>x dx",
      "n": "偶次：乘到 1/2 再乘 π/2；奇次：乘到 2/3 再乘 1。"
     },
     "pitfall": "区间不是 [0, π/2] 还直接套（如 [0,π] 要先化）；函数不是纯 sin 或 cos 的形式也不能套。",
     "tip": "「偶 π 奇 1」，从 n 递减 2 乘到 2 或 1；总结时放后面，优先降幂。"
    },
    {
     "h": "综合例：∫₀π sin²x dx",
     "lead": "先看区间 [0,π]：可用降幂直接算，也可先化成 [0,π/2] 的 2 倍再用华里士。",
     "body": "法 1（降幂）：∫₀π sin²x dx = ∫₀π (1−cos2x)/2 dx = (1/2)(x − sin2x/2)|₀π = π/2。\n\n法 2（对称化 + 华里士）：利用 ∫₀π f(sin x)dx = 2∫₀^{π/2} f(sin x)dx，得 2∫₀^{π/2}sin²x dx = 2·(1/2·π/2) = π/2。\n\n两条路结果一致。按之前的总结偏好：**优先写降幂（法 1）**，华里士作为第二种验算。",
     "formula": {
      "f": "∫₀<sup>π</sup> sin<sup>2</sup>x dx = 2∫₀<sup>π/2</sup> sin<sup>2</sup>x dx = π/2",
      "n": "∫₀π f(sin x)dx = 2∫₀^{π/2} f(sin x)dx，把区间化到华里士可用的范围。"
     },
     "pitfall": "在 [0,π] 上直接套 Wallis 公式；或降幂后忘记代入上下限。",
     "tip": "区间 [0,π] 先用对称化公式变 [0,π/2]，再考虑华里士；否则老老实实降幂。"
    }
   ],
   "quiz": [
    {
     "q": "∫₋₂² (x³ + x) dx = ?",
     "a": "0",
     "why": "x³ + x 是奇函数，对称区间积分直接为 0。"
    },
    {
     "q": "∫₀¹ x² dx = ?",
     "a": "1/3",
     "why": "牛顿-莱布尼茨公式：x³/3 |₀¹ = 1/3。"
    },
    {
     "q": "∫₀^{π/2} sin⁴x dx = ?",
     "a": "3π/16",
     "why": "华里士：偶次 (3/4)(1/2)(π/2) = 3π/16。"
    },
    {
     "q": "∫₀π sin²x dx = ?",
     "a": "π/2",
     "why": "降幂得 π/2；或化到 2∫₀^{π/2}sin²x dx 也得 π/2。"
    },
    {
     "q": "定积分换元 x = 2t 时，∫₀² f(x)dx 变成什么？",
     "a": "2∫₀¹ f(2t) dt",
     "why": "dx = 2dt，上限 x=2 对应 t=1，下限 x=0 对应 t=0；换元必换限。"
    }
   ]
  },
  {
   "no": 4,
   "p": 10,
   "bvid": "BV1mN411r7VM",
   "cid": 1175135725,
   "title": "第七讲：定积分及其应用（二）",
   "short": "定积分（二）",
   "module": "m3",
   "duration": 3423,
   "publish": "2023-06-25",
   "tags": [
    "反常积分",
    "平面面积",
    "旋转体体积",
    "弧长",
    "侧面积"
   ],
   "oneLiner": "用两个 p-积分结论和等价无穷小判断反常积分敛散性，再用定积分求平面面积、旋转体体积、弧长与旋转体侧面积。",
   "chapters": [
    {
     "from": 0,
     "to": 1034,
     "title": "反常积分的收敛性"
    },
    {
     "from": 1034,
     "to": 2028,
     "title": "利用定积分求面积"
    },
    {
     "from": 2028,
     "to": 3423,
     "title": "利用定积分求体积"
    }
   ],
   "core": "反常积分先找「问题点」再比阶；定积分应用记**微元**：面积上减下、体积圆盘/柱壳、弧长 √(1+y′²)。",
   "takeaways": [
    "反常积分两类：无穷限与瑕积分；p-积分结论方向相反。",
    "判敛散用等价无穷小找阶数：∫₁∞ 要 p>1，∫₀¹ 要 p<1。",
    "面积：X 型上减下、Y 型右减左、极坐标 ½(r₂²−r₁²)dθ。",
    "旋转体体积：绕 x 轴圆盘 πy²dx，绕 y 轴柱壳 2πxydx。",
    "弧长与侧面积共用 √(1+y′²) 微元；侧面积多乘 2π·旋转半径。"
   ],
   "concepts": [
    {
     "h": "反常积分的两类",
     "lead": "反常积分 = **无穷限**（区间无限）或 **瑕积分**（被积函数无界）的定积分，用极限定义。",
     "body": "第一类（无穷限）：∫ₐ^{+∞}f(x)dx = lim_{b→+∞}∫ₐᵇ f(x)dx；类似有 −∞ 下限。∫_{-∞}^{+∞} 必须拆成两段，两段都收敛才算收敛。\n\n第二类（瑕积分）：f(x) 在 c 点无界（分母为 0、对数趋负无穷等），∫ₐᵇ = lim_{ε→0+}∫ₐ^{c−ε} + lim_{ε→0+}∫_{c+ε}^b。\n\n判断敛散：极限存在且有限 → 收敛；否则发散。先找「问题点」是 ∞ 还是某个瑕点，再决定用哪个 p-积分结论。",
     "formula": {
      "f": "∫<sub>a</sub><sup>+∞</sup> f(x)dx = lim<sub>b→+∞</sub> ∫<sub>a</sub><sup>b</sup> f(x)dx",
      "n": "瑕积分还要对瑕点 c 取单侧极限；两侧都收敛才收敛。"
     },
     "pitfall": "两侧都带瑕点（或 ±∞）时只算一边；把「极限无穷」当成收敛。",
     "tip": "先找问题点：上限无穷还是分母为 0？"
    },
    {
     "h": "两个 p-积分结论",
     "lead": "**∫₁^{+∞}dx/xᵖ 收敛 ⇔ p>1；∫₀¹dx/xᵖ 收敛 ⇔ p<1。**",
     "body": "推导 ∫₀¹：∫₀¹x^{−p}dx = [x^{1−p}/(1−p)]₀¹ = 1/(1−p)，要求 1−p>0，即 p<1；p=1 时是 ln x，发散。\n\n推导 ∫₁^{+∞}：同样的原函数，b→∞ 时要 p>1 才能收敛到 1/(p−1)。\n\n两个结论方向相反，是反常积分判敛的「尺子」：只要能说明被积函数与 1/xᵖ 同阶，就能直接搬结论。p=1 在两侧都是发散的临界。",
     "formula": {
      "f": "∫₁<sup>+∞</sup> dx/x<sup>p</sup> 收敛 ⇔ p>1；∫₀<sup>1</sup> dx/x<sup>p</sup> 收敛 ⇔ p<1",
      "n": "p=1 时两侧都发散（ln 型）。"
     },
     "pitfall": "把两个条件记反（无穷要 >1，瑕点要 <1）；忽略 p=1 发散。",
     "tip": "「无穷要大于 1，瑕点要小于 1」。"
    },
    {
     "h": "比较审敛与等价无穷小",
     "lead": "非负函数的反常积分可以用**等价无穷小**找到同阶的 p-积分，直接判敛散。",
     "body": "x→0 时常用等价：sin x ~ x，tan x ~ x，arcsin x ~ x，1−cos x ~ x²/2，x − sin x ~ x³/6，ln(1+x) ~ x，eˣ − 1 ~ x。\n\n若 f(x) ~ g(x)（x→0+）且 f、g 非负，则 ∫₀^… f 与 ∫₀^… g 同敛散。步骤：求被积函数在瑕点处的等价阶 n → 与 ∫₀^1 dx/xⁿ 比较（p=n）。\n\nx→+∞ 时则看最高次项：分子分母同阶比较，如 1/(x+x²) ~ 1/x²。",
     "formula": {
      "f": "x − sin x ~ x<sup>3</sup>/6（x→0）",
      "n": "等价无穷小只能在不改变正负号的乘除中替换；判敛要求被积函数不变号。"
     },
     "pitfall": "在加减中直接替换等价无穷小导致阶数错误；对变号函数直接用比较审敛。",
     "tip": "拿到题先问：x→0 时它是 x 的几阶？阶数就是 p。"
    },
    {
     "h": "例：三个反常积分判敛散",
     "lead": "(1)(2) 看 1/[x(1+x)] 在 ∞ 和 0 的不同表现，(3) 用 x−sin x ~ x³/6。",
     "body": "（1）∫₁^{+∞}dx/(x+x²)：x→+∞ 时 x+x² ~ x²，被积函数 ~ 1/x²，p=2>1 → 收敛（且等于 ln 2）。\n\n（2）∫₀¹dx/(x+x²)：x→0 时 x+x² ~ x，被积函数 ~ 1/x，p=1 → 发散。\n\n（3）∫₀¹dx/(x−sin x)：x→0 时 x−sin x ~ x³/6，被积函数 ~ 6/x³，p=3≥1 → 发散。\n\n同一形式 f(x)=1/(x+x²)，问题点在 ∞ 和 0 时行为完全不同，所以 p 判定的方向也不同。",
     "formula": {
      "f": "∫<sub>1</sub><sup>+∞</sup> dx/(x+x<sup>2</sup>) = ln 2（收敛）；∫₀<sup>1</sup> dx/(x+x<sup>2</sup>) 发散",
      "n": "同一个被积函数，∞ 处看 ~1/x²，0 处看 ~1/x。"
     },
     "pitfall": "把第 (2) 题的 x→0 行为误判成 x→∞ 的行为，导致 p 用错。",
     "tip": "先看问题点是 0 还是 ∞，再找等价阶。"
    },
    {
     "h": "平面图形面积：X 型与 Y 型",
     "lead": "X 型「上减下」对 x 积分，Y 型「右减左」对 y 积分。",
     "body": "X 型区域：上下由两条曲线夹住，S = ∫ₐᵇ [f上(x) − f下(x)]dx。\nY 型区域：左右由两条曲线夹住，S = ∫cᵈ [x右(y) − x左(y)]dy。\n\n怎么选：看图形哪个方向更「单值」——如果上下曲线好表示就 X 型，左右好表示就 Y 型。若图形交叉、需要分段，就按交点拆成几段分别积分。\n\n例 y = x² 与 y = x 围成：交于 0、1，S = ∫₀¹(x − x²)dx = 1/6。",
     "formula": {
      "f": "S = ∫<sub>a</sub><sup>b</sup> [f<sub>上</sub>(x) − f<sub>下</sub>(x)] dx 或 S = ∫<sub>c</sub><sup>d</sup> [x<sub>右</sub>(y) − x<sub>左</sub>(y)] dy",
      "n": "上减下（对 x）或右减左（对 y）；交点决定积分限。"
     },
     "pitfall": "不画图就定上下限；图形交叉时不分段，直接积分得到错误结果。",
     "tip": "画图 → 选 X 型或 Y 型 → 上减下 / 右减左。"
    },
    {
     "h": "极坐标面积与例 √x+√y=1",
     "lead": "极坐标：**S = ∫ₐ^β ½[r₂²(θ) − r₁²(θ)]dθ**；例 √x+√y=1 化成 y=(1−√x)² 用 X 型。",
     "body": "极坐标的面积微元是扇形面积：dS = ½r²dθ，所以环形区域是 ½(r₂² − r₁²)dθ，积分得总面积。\n\n例：√x+√y=1 与坐标轴围成的图形。由 √y = 1−√x 得 y = (1−√x)²，x ∈ [0,1]，用 X 型：S = ∫₀¹ (1−√x)²dx = ∫₀¹ (1 − 2√x + x)dx = [x − (4/3)x^{3/2} + x²/2]₀¹ = 1/6。\n\n注意 √x+√y=1 是在第一象限的曲线，与截距 1 的直线 x+y=1 不是一回事。",
     "formula": {
      "f": "S = ∫<sub>α</sub><sup>β</sup> ½(r₂<sup>2</sup> − r₁<sup>2</sup>) dθ",
      "n": "极坐标微元来自扇形面积 ½r²dθ。"
     },
     "pitfall": "极坐标面积忘记 ½；把 √x+√y=1 误当成直线或圆。",
     "tip": "记住扇形微元 ½r²dθ；能化成 y=f(x) 就直接用 X 型。"
    },
    {
     "h": "旋转体体积：绕 x 轴（例 y=2sin x）",
     "lead": "绕 x 轴用圆盘法：**Vₓ = ∫ₐᵇ π y²(x)dx**；例 y=2sin x 绕 x 轴得 2π²。",
     "body": "把薄片绕 x 轴转一周，截面是半径为 y(x) 的圆盘，微元 dV = πy²dx。\n\n例 y = 2sin x，0 ≤ x ≤ π 绕 x 轴：Vₓ = ∫₀π π(2sin x)²dx = 4π∫₀π sin²x dx。\n\n法 1（降幂，优先）：4π∫₀π (1−cos2x)/2 dx = 2π(x − sin2x/2)|₀π = 2π²。\n法 2（华里士）：原式 = 8π∫₀^{π/2}sin²x dx = 8π·(1/2·π/2) = 2π²。",
     "formula": {
      "f": "V<sub>x</sub> = ∫<sub>a</sub><sup>b</sup> π y<sup>2</sup>(x) dx",
      "n": "圆盘微元：半径 y(x)，厚 dx，体积 πy²dx。"
     },
     "pitfall": "把绕 x 轴公式误用到绕 y 轴；区间不是 [0,π/2] 时直接套 Wallis。",
     "tip": "圆盘法：截面是圆，半径就是函数值；先降幂再积分。"
    },
    {
     "h": "绕 y 轴旋转（柱壳法）",
     "lead": "绕 y 轴用柱壳法：**V_y = ∫ₐᵇ 2πx·f(x)dx**（x ≥ 0）。",
     "body": "把竖条 x..x+dx 上的曲边梯形绕 y 轴转一周，得到一个薄柱壳：半径 x、高 f(x)、厚 dx，体积微元 dV = 2πx·f(x)dx。\n\n例 y = 2sin x，0 ≤ x ≤ π 绕 y 轴：V_y = 2π∫₀π x·2sin x dx = 4π∫₀π x sin x dx = 4π·π = 4π²（其中 ∫₀π x sin x dx = π）。\n\n若反解 x = g(y)，也可用圆盘法 V = π∫₀² x²dy，但往往更繁琐，柱壳法不需要反解。",
     "formula": {
      "f": "V<sub>y</sub> = ∫<sub>a</sub><sup>b</sup> 2πx f(x) dx",
      "n": "柱壳微元：半径 x、高 f(x)、厚 dx。"
     },
     "pitfall": "绕 y 轴时套了绕 x 轴的 πy²dx 公式；忘记乘 2πx。",
     "tip": "绕 x 轴圆盘 πy²dx，绕 y 轴柱壳 2πxydx。"
    },
    {
     "h": "弧长与旋转体侧面积",
     "lead": "弧长与侧面积共用 **√(1+y′²)** 型微元；参数方程、极坐标各有对应版本。",
     "body": "弧长微元来自勾股定理：ds = √(dx² + dy²) = √(1 + y′²)dx。\n\n参数方程 x=x(t)、y=y(t) 时，ds = √(x′² + y′²)dt；极坐标 r=r(θ) 时，ds = √(r² + r′²)dθ。\n\n旋转体侧面积：把弧长微元绕 x 轴转一周得到窄带，面积微元 dS = 2πy·ds，所以公式多乘一个 2πy（旋转半径）。极坐标下旋转半径是 r sinθ。",
     "table": {
      "head": [
       "对象",
       "直角坐标",
       "参数方程",
       "极坐标"
      ],
      "rows": [
       [
        "弧长",
        "∫√(1+y′²)dx",
        "∫√(x′²+y′²)dt",
        "∫√(r²+r′²)dθ"
       ],
       [
        "侧面积（绕 x 轴）",
        "∫2πy√(1+y′²)dx",
        "∫2πy√(x′²+y′²)dt",
        "∫2πr sinθ√(r²+r′²)dθ"
       ]
      ]
     },
     "formula": {
      "f": "l = ∫<sub>a</sub><sup>b</sup> √(1 + y′<sup>2</sup>) dx，S<sub>侧</sub> = ∫<sub>a</sub><sup>b</sup> 2πy√(1 + y′<sup>2</sup>) dx",
      "n": "弧长是 √ 微元；侧面积 = 弧长微元 × 2π·旋转半径。"
     },
     "pitfall": "侧面积忘记乘 2πy；极坐标侧面积把旋转半径写成 r 而不是 r sinθ。",
     "tip": "弧长「√ 微元」，侧面积「弧长微元 × 2π·半径」。"
    }
   ],
   "quiz": [
    {
     "q": "∫₁^{+∞} dx/x² = ?",
     "a": "1",
     "why": "p=2>1 收敛，∫₁ᵇx⁻²dx = 1 − 1/b → 1。"
    },
    {
     "q": "∫₀¹ dx/√x = ?",
     "a": "2",
     "why": "√x = x^(1/2)，p=1/2<1 收敛，原函数 2√x，在 0→1 上得 2。"
    },
    {
     "q": "∫₀¹ dx/(x−sin x) 收敛还是发散？",
     "a": "发散",
     "why": "x→0 时 x−sin x ~ x³/6，被积函数 ~ 6/x³，p=3≥1。"
    },
    {
     "q": "y = 2sin x（0≤x≤π）绕 x 轴旋转的体积？",
     "a": "2π²",
     "why": "V = π∫₀π 4sin²x dx = 4π·(π/2) = 2π²。"
    },
    {
     "q": "弧长公式里的 √(1+y′²) 是怎么来的？",
     "a": "勾股定理：ds = √(dx² + dy²) = √(1 + y′²)dx。",
     "why": "把 dy = y′dx 代入，提出 dx 即可。"
    }
   ]
  }
 ],
 "cheatsheet": [
  {
   "h": "基本积分表（18 条）",
   "formulas": [
    "∫x<sup>a</sup>dx = x<sup>a+1</sup>/(a+1) + C（a ≠ −1）",
    "∫dx/x = ln|x| + C",
    "∫a<sup>x</sup>dx = a<sup>x</sup>/ln a + C",
    "∫sin x dx = −cos x + C",
    "∫cos x dx = sin x + C",
    "∫tan x dx = −ln|cos x| + C",
    "∫cot x dx = ln|sin x| + C",
    "∫sec x dx = ln|sec x + tan x| + C",
    "∫csc x dx = ln|csc x − cot x| + C",
    "∫sec<sup>2</sup>x dx = tan x + C",
    "∫csc<sup>2</sup>x dx = −cot x + C",
    "∫dx/(1+x<sup>2</sup>) = arctan x + C",
    "∫dx/(x<sup>2</sup>+a<sup>2</sup>) = (1/a)arctan(x/a) + C",
    "∫dx/(x<sup>2</sup>−a<sup>2</sup>) = (1/2a)ln|(x−a)/(x+a)| + C",
    "∫dx/(a<sup>2</sup>−x<sup>2</sup>) = (1/2a)ln|(a+x)/(a−x)| + C",
    "∫dx/√(1−x<sup>2</sup>) = arcsin x + C",
    "∫dx/√(a<sup>2</sup>−x<sup>2</sup>) = arcsin(x/a) + C",
    "∫dx/√(x<sup>2</sup>±a<sup>2</sup>) = ln|x + √(x<sup>2</sup>±a<sup>2</sup>)| + C"
   ]
  },
  {
   "h": "三角函数六边形 · 16 条公式",
   "formulas": [
    "(sin x)′ = cos x；(cos x)′ = −sin x",
    "(tan x)′ = sec<sup>2</sup>x；(cot x)′ = −csc<sup>2</sup>x",
    "(sec x)′ = sec x·tan x；(csc x)′ = −csc x·cot x",
    "∫cos x dx = sin x + C；∫sin x dx = −cos x + C",
    "∫sec<sup>2</sup>x dx = tan x + C；∫csc<sup>2</sup>x dx = −cot x + C",
    "∫sec x·tan x dx = sec x + C；∫csc x·cot x dx = −csc x + C",
    "∫tan x dx = ln|sec x| + C；∫cot x dx = −ln|csc x| + C",
    "∫sec x dx = ln|sec x + tan x| + C；∫csc x dx = −ln|csc x + cot x| + C"
   ],
   "bullets": [
    "排布：左上 sin、右上 cos、右 cot、右下 csc、左下 sec、左 tan，中心 1。",
    "左正右负：sin、tan、sec 一侧取正；cos、cot、csc 一侧取负。",
    "口诀：① 左右互换 ② 往下平方 ③ 自己乘以上面 ④ 自己加上面再取 ln。"
   ]
  },
  {
   "h": "第一换元（凑微分）五模式",
   "formulas": [
    "∫f(ln x)·(1/x)dx = ∫f(ln x)d(ln x)",
    "∫f(1/x)·(1/x<sup>2</sup>)dx = −∫f(1/x)d(1/x)",
    "∫f(sin x)·cos x dx = ∫f(sin x)d(sin x)",
    "∫f(√x)·1/(2√x)dx = ∫f(√x)d(√x)",
    "∫f(tan x)·sec<sup>2</sup>x dx = ∫f(tan x)d(tan x)"
   ],
   "bullets": [
    "口诀「提谁视谁」：把因子提进 d，看里面剩下的是谁的函数。",
    "常用微分：d(1/x) = −dx/x²、d(√x) = dx/(2√x)、d(eˣ) = eˣdx、d(ln x) = dx/x。"
   ]
  },
  {
   "h": "根式代换决策表",
   "table": {
    "head": [
     "看到什么",
     "代换",
     "化简后"
    ],
    "rows": [
     [
      "√(a²−x²)",
      "x = a sin t",
      "a cos t"
     ],
     [
      "√(a²+x²)",
      "x = a tan t",
      "a sec t"
     ],
     [
      "√(x²−a²)",
      "x = a sec t",
      "a tan t"
     ],
     [
      "√(ax+b)",
      "√(ax+b) = t",
      "x = (t²−b)/a"
     ],
     [
      "ᵐ√x 与 ⁿ√x 同时出现",
      "ˡ√x = t，l = lcm(m,n)",
      "x = tˡ"
     ]
    ]
   },
   "bullets": [
    "第二类换元的唯一目标：去根号；最后必须回代（常用直角三角形法）。",
    "三角代换「减 sin、加 tan、平方差 sec」。"
   ]
  },
  {
   "h": "分部积分与快速积分法",
   "formulas": [
    "∫u dv = uv − ∫v du",
    "速记表：∫x<sup>n</sup>e<sup>x</sup>dx = e<sup>x</sup>(x<sup>n</sup> − n x<sup>n−1</sup> + n(n−1)x<sup>n−2</sup> − …) + C",
    "∫x<sup>2</sup>e<sup>x</sup>dx = e<sup>x</sup>(x<sup>2</sup> − 2x + 2) + C",
    "∫x<sup>2</sup>cos x dx = x<sup>2</sup>sin x + 2x cos x − 2sin x + C",
    "∫e<sup>2x</sup>cos x dx = e<sup>2x</sup>(2cos x + sin x)/5 + C"
   ],
   "bullets": [
    "「反对幂三指」：反三角 → 对数 → 幂 → 三角 → 指数，排在前面的取作 u。",
    "表格法：左列逐次求导到 0，右列逐次积分；对角相乘，符号 + − + −。",
    "指数 × 三角循环型：两次分部后移项（如 5I = e²ˣ(sin x + 2cos x)）。"
   ]
  },
  {
   "h": "有理分式与万能公式",
   "formulas": [
    "Δ > 0（可因式分解）→ 裂项：A/(x−a) + B/(x−b)",
    "Δ < 0（不可分解）→ 配方 + ∫dx/(a<sup>2</sup>+x<sup>2</sup>) = (1/a)arctan(x/a) + C",
    "∫dx/(1+sin x) = tan x − sec x + C（同乘 1−sin x，优先）",
    "t = tan(x/2)：sin x = 2t/(1+t<sup>2</sup>)，cos x = (1−t<sup>2</sup>)/(1+t<sup>2</sup>)，dx = 2dt/(1+t<sup>2</sup>)"
   ],
   "bullets": [
    "假分式（分子次数 ≥ 分母）先做多项式除法再裂项。",
    "快速待定系数：去分母后「求谁遮谁」，把根代进去直接得系数。",
    "分母 1±sin x、1±cos x 先同乘共轭；万能公式只作保底。"
   ]
  },
  {
   "h": "定积分计算技巧",
   "formulas": [
    "∫<sub>a</sub><sup>b</sup> f(x)dx = F(b) − F(a)（牛顿-莱布尼茨公式）",
    "∫<sub>a</sub><sup>b</sup> f(x)dx = ∫<sub>α</sub><sup>β</sup> f(φ(t))φ′(t)dt（换元必换限）",
    "∫<sub>a</sub><sup>b</sup> u dv = [uv]<sub>a</sub><sup>b</sup> − ∫<sub>a</sub><sup>b</sup> v du",
    "∫<sub>−a</sub><sup>a</sup> 奇函数 dx = 0；∫<sub>−a</sub><sup>a</sup> 偶函数 dx = 2∫₀<sup>a</sup> 偶函数 dx",
    "sin<sup>2</sup>x = (1−cos2x)/2；cos<sup>2</sup>x = (1+cos2x)/2（优先降幂）",
    "∫₀<sup>π/2</sup> sin<sup>n</sup>x dx = ∫₀<sup>π/2</sup> cos<sup>n</sup>x dx（偶次 ×π/2，奇次 ×1）",
    "∫₀<sup>π</sup> f(sin x)dx = 2∫₀<sup>π/2</sup> f(sin x)dx"
   ],
   "bullets": [
    "lim (1/n)Σf(i/n) = ∫₀¹f(x)dx：n 项和加 1/n 的极限 → 定积分定义。",
    "总结排序：降幂公式优先，华里士公式排在后面；用 Wallis 必须区间 [0, π/2]。"
   ]
  },
  {
   "h": "反常积分判敛",
   "formulas": [
    "∫₁<sup>+∞</sup> dx/x<sup>p</sup> 收敛 ⇔ p > 1",
    "∫₀<sup>1</sup> dx/x<sup>p</sup> 收敛 ⇔ p < 1",
    "x→0：x − sin x ~ x<sup>3</sup>/6",
    "x→0：sin x ~ x，tan x ~ x，1 − cos x ~ x<sup>2</sup>/2，ln(1+x) ~ x"
   ],
   "bullets": [
    "「无穷要大于 1，瑕点要小于 1」；p=1 两侧都发散。",
    "先找问题点（∞ 还是瑕点），再用等价无穷小找阶数当 p。",
    "∫₀¹ dx/(x−sin x) ~ ∫₀¹ 6dx/x³，p=3 → 发散。"
   ]
  },
  {
   "h": "定积分应用公式",
   "formulas": [
    "X 型面积：S = ∫<sub>a</sub><sup>b</sup> [f<sub>上</sub>(x) − f<sub>下</sub>(x)]dx",
    "Y 型面积：S = ∫<sub>c</sub><sup>d</sup> [x<sub>右</sub>(y) − x<sub>左</sub>(y)]dy",
    "极坐标面积：S = ∫<sub>α</sub><sup>β</sup> ½(r₂<sup>2</sup> − r₁<sup>2</sup>)dθ",
    "绕 x 轴体积：V<sub>x</sub> = ∫<sub>a</sub><sup>b</sup> π y<sup>2</sup>(x)dx",
    "绕 y 轴体积：V<sub>y</sub> = ∫<sub>a</sub><sup>b</sup> 2πx·f(x)dx（柱壳法）",
    "弧长：l = ∫<sub>a</sub><sup>b</sup> √(1+y′<sup>2</sup>)dx",
    "侧面积（绕 x 轴）：S<sub>侧</sub> = ∫<sub>a</sub><sup>b</sup> 2πy√(1+y′<sup>2</sup>)dx"
   ],
   "table": {
    "head": [
     "对象",
     "参数方程",
     "极坐标"
    ],
    "rows": [
     [
      "弧长",
      "∫√(x′²+y′²)dt",
      "∫√(r²+r′²)dθ"
     ],
     [
      "侧面积（绕 x 轴）",
      "∫2πy√(x′²+y′²)dt",
      "∫2πr sinθ√(r²+r′²)dθ"
     ]
    ]
   }
  },
  {
   "h": "方法选择决策表",
   "table": {
    "head": [
     "看到什么",
     "首选方法",
     "提醒"
    ],
    "rows": [
     [
      "被积函数能直接对照公式",
      "直接积分表",
      "别漏 + C"
     ],
     [
      "复合函数，外面因子是里面导数",
      "凑微分（第一换元）",
      "提谁视谁，注意系数与符号"
     ],
     [
      "含 √(a²−x²)、√(a²+x²)、√(x²−a²)",
      "三角代换（第二换元）",
      "减 sin、加 tan、平方差 sec；最后回代"
     ],
     [
      "含 √(ax+b) 或同时含 ᵐ√x、ⁿ√x",
      "一次根式 / lcm 根式代换",
      "取最小公倍数一次换干净"
     ],
     [
      "多项式 × eˣ / sin x / cos x",
      "快速积分法（表格法）",
      "求导列到 0，符号 + − +"
     ],
     [
      "幂 × ln x / 反三角函数",
      "分部积分（反对幂三指）",
      "ln、反三角排前，取作 u"
     ],
     [
      "e<sup>ax</sup> × sin bx / cos bx",
      "两次分部循环移项",
      "两次的 u 选同一类函数"
     ],
     [
      "有理分式，分母 Δ>0",
      "裂项（快速待定系数）",
      "求谁遮谁，代根求系数"
     ],
     [
      "有理分式，分母 Δ<0",
      "配方 + arctan / 凑 Q′/Q",
      "假分式先做多项式除法"
     ],
     [
      "分母 1±sin x、1±cos x",
      "同乘共轭（优先）",
      "万能公式只作保底"
     ],
     [
      "对称区间 [−a,a]",
      "偶倍奇零",
      "区间不对称不能套"
     ],
     [
      "sin²/cos² 或 [0,π/2] 上的 sinⁿ/cosⁿ",
      "降幂（优先）/ 华里士（排后）",
      "Wallis 区间必须是 [0,π/2]"
     ],
     [
      "无穷限或瑕积分",
      "p-积分 + 等价无穷小",
      "∞ 要 p>1，瑕点要 p<1"
     ],
     [
      "求面积 / 体积 / 弧长 / 侧面积",
      "微元法 + 对应公式",
      "先画图，选 X 型 / Y 型 / 极坐标"
     ]
    ]
   }
  }
 ],
 "log": {
  "syncedAt": "2026-12-27 11:45",
  "source": "manual",
  "season": "https://www.bilibili.com/video/BV1mN411r7VM",
  "entries": [
   {
    "no": 1,
    "date": "2026-12-26",
    "time": "",
    "title": "第六讲：不定积分（一）",
    "detail": "手动确认已看完（未同步 B 站历史）",
    "module": "m1",
    "watched": true,
    "viewAt": 0,
    "progress": 3620,
    "duration": 3620,
    "percent": 100,
    "confirmed": "2026-12-26"
   },
   {
    "no": 2,
    "date": "2026-12-26",
    "time": "",
    "title": "第六讲：不定积分（二）",
    "detail": "手动确认已看完（未同步 B 站历史）",
    "module": "m1",
    "watched": true,
    "viewAt": 0,
    "progress": 2677,
    "duration": 2677,
    "percent": 100,
    "confirmed": "2026-12-26"
   },
   {
    "no": 3,
    "date": "2026-12-26",
    "time": "",
    "title": "第七讲：定积分及其应用（一）",
    "detail": "手动确认已看完（未同步 B 站历史）",
    "module": "m2",
    "watched": true,
    "viewAt": 0,
    "progress": 3273,
    "duration": 3273,
    "percent": 100,
    "confirmed": "2026-12-26"
   },
   {
    "no": 4,
    "date": "2026-12-27",
    "time": "",
    "title": "第七讲：定积分及其应用（二）",
    "detail": "手动确认已看完（未同步 B 站历史）",
    "module": "m3",
    "watched": true,
    "viewAt": 0,
    "progress": 3423,
    "duration": 3423,
    "percent": 100,
    "confirmed": "2026-12-27"
   }
  ],
  "summary": {
   "watched": 4,
   "total": 4,
   "minutes": 217,
   "percent": 100,
   "watchedSeconds": 12993
  },
  "finishedAt": "2026-12-27"
 }
};
