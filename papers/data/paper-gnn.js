/* ============================================================================
 *  PAPER 02 · A Gentle Introduction to Graph Neural Networks
 *  Distill 2021（Sanchez-Lengeling 等）；李沐《零基础多图详解图神经网络》讲解
 *  结构按思维导图的 9 个分支整理，正文是整理稿，不是逐字稿。
 * ========================================================================== */

/* ------------------------------------------------ 图 1：图的三个组成部分 */
function figGraphParts() {
  var s = '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  var pts = [[120, 210], [120, 90], [300, 150], [300, 40]];
  var edges = [[0, 1], [1, 2], [0, 2], [2, 3]];
  edges.forEach(function (e) {
    var a = pts[e[0]], b = pts[e[1]];
    s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] +
      '" stroke="var(--muted)" stroke-width="2"/>';
  });
  pts.forEach(function (p, i) {
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="var(--panel)" stroke="var(--mc)" stroke-width="2"/>';
    s += '<text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" font-size="12" fill="var(--ink)">v' + (i + 1) + '</text>';
  });
  s += '<text x="150" y="255" font-size="12" fill="var(--mc)">节点：每个带一串特征向量</text>';
  s += '<text x="150" y="275" font-size="12" fill="var(--mc)">边：关系，还能带类型（单键 / 双键）</text>';
  s += '<rect x="400" y="60" width="290" height="160" rx="12" fill="var(--accent-soft)" stroke="var(--mc)" stroke-dasharray="5 4"/>';
  s += '<text x="545" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--mc)">全局（整张图）</text>';
  s += '<text x="545" y="118" text-anchor="middle" font-size="12" fill="var(--ink)">节点 4 个 · 边 4 条</text>';
  s += '<text x="545" y="142" text-anchor="middle" font-size="12" fill="var(--ink)">最长路径 3 · 有没有环</text>';
  s += '<text x="545" y="176" text-anchor="middle" font-size="11.5" fill="var(--muted)">也能是一个向量，不只是一个数</text>';
  s += '<text x="545" y="200" text-anchor="middle" font-size="11.5" fill="var(--muted)">节点 / 边 / 全局都能存标量或向量</text>';
  s += '</svg>';
  return s;
}

/* ------------------------------------------------ 图 2：三种数据都是图 */
function figThreeGraphs() {
  var s = '<svg viewBox="0 0 720 210" xmlns="http://www.w3.org/2000/svg" font-family="inherit">' +
    '<defs><marker id="g2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
    '<path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker></defs>';
  /* 网格图 */
  var x0 = 40, y0 = 50, gap = 34;
  for (var r = 0; r < 3; r++) {
    for (var c = 0; c < 3; c++) {
      var x = x0 + c * gap, y = y0 + r * gap;
      if (c < 2) s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + gap) + '" y2="' + y + '" stroke="var(--muted)" stroke-width="1.5"/>';
      if (r < 2) s += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + gap) + '" stroke="var(--muted)" stroke-width="1.5"/>';
      s += '<circle cx="' + x + '" cy="' + y + '" r="5" fill="var(--mc)"/>';
    }
  }
  s += '<text x="93" y="175" text-anchor="middle" font-size="12" fill="var(--ink)">图像 = 网格图</text>';
  s += '<text x="93" y="193" text-anchor="middle" font-size="11" fill="var(--muted)">像素是节点</text>';
  /* 链状图 */
  for (var i = 0; i < 4; i++) {
    var bx = 250 + i * 62;
    s += '<rect x="' + bx + '" y="60" width="46" height="30" rx="6" fill="var(--panel)" stroke="var(--mc)"/>';
    s += '<text x="' + (bx + 23) + '" y="80" text-anchor="middle" font-size="11" fill="var(--ink)">词' + (i + 1) + '</text>';
    if (i < 3) s += '<line x1="' + (bx + 46) + '" y1="75" x2="' + (bx + 60) + '" y2="75" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#g2)"/>';
  }
  s += '<text x="345" y="175" text-anchor="middle" font-size="12" fill="var(--ink)">文本 = 一条有向的链</text>';
  s += '<text x="345" y="193" text-anchor="middle" font-size="11" fill="var(--muted)">词是节点，前后连边</text>';
  /* 分子图 */
  var hex = [[560, 40], [600, 62], [600, 106], [560, 128], [520, 106], [520, 62]];
  for (var k = 0; k < 6; k++) {
    var a = hex[k], b = hex[(k + 1) % 6];
    s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="var(--muted)" stroke-width="1.8"/>';
  }
  hex.forEach(function (p) {
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="var(--accent-soft)" stroke="var(--mc)"/>';
  });
  s += '<line x1="600" y1="106" x2="650" y2="130" stroke="var(--muted)" stroke-width="1.8"/>';
  s += '<circle cx="656" cy="133" r="8" fill="var(--accent-soft)" stroke="var(--mc)"/>';
  s += '<text x="580" y="175" text-anchor="middle" font-size="12" fill="var(--ink)">分子 = 原子 + 化学键</text>';
  s += '<text x="580" y="193" text-anchor="middle" font-size="11" fill="var(--muted)">边还有类型</text>';
  s += '</svg>';
  return s;
}

/* -------------------------------------------- 图 3：消息传递三步 */
function figMessagePassing() {
  var s = '<svg viewBox="0 0 720 300" xmlns="http://www.w3.org/2000/svg" font-family="inherit">' +
    '<defs><marker id="g3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
    '<path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker></defs>';
  var v = [250, 150];
  var us = [[120, 60], [110, 240], [380, 250]];
  us.forEach(function (u, i) {
    s += '<line x1="' + u[0] + '" y1="' + u[1] + '" x2="' + v[0] + '" y2="' + v[1] +
      '" stroke="var(--mc)" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#g3)"/>';
    s += '<circle cx="' + u[0] + '" cy="' + u[1] + '" r="26" fill="var(--panel)" stroke="var(--muted)" stroke-width="1.6"/>';
    s += '<text x="' + u[0] + '" y="' + (u[1] + 4) + '" text-anchor="middle" font-size="10.5" fill="var(--ink)">邻居' + (i + 1) + '</text>';
  });
  s += '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="22" fill="var(--accent-soft)" stroke="var(--mc)" stroke-width="2"/>';
  s += '<text x="' + v[0] + '" y="' + (v[1] + 5) + '" text-anchor="middle" font-size="12" fill="var(--ink)">v</text>';
  s += '<text x="250" y="285" text-anchor="middle" font-size="11.5" fill="var(--muted)">1 聚合：把邻居向量加起来（顺序无关）</text>';
  var steps = [['Σ 聚合', 480], ['MLP 变换', 480], ['合并旧信息', 480]];
  var by = [60, 130, 200];
  steps.forEach(function (t, i) {
    s += '<rect x="' + (t[1] - 5) + '" y="' + by[i] + '" width="190" height="46" rx="10" fill="' +
      (i === 2 ? 'var(--accent-soft)' : 'var(--panel-2)') + '" stroke="' + (i === 2 ? 'var(--mc)' : 'var(--line)') + '" stroke-width="1.2"/>';
    s += '<text x="' + (t[1] + 90) + '" y="' + (by[i] + 29) + '" text-anchor="middle" font-size="12" fill="var(--ink)">' + t[0] + '</text>';
    if (i < 2) s += '<line x1="' + (t[1] + 90) + '" y1="' + (by[i] + 46) + '" x2="' + (t[1] + 90) + '" y2="' + (by[i] + 66) + '" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#g3)"/>';
  });
  s += '<line x1="272" y1="150" x2="470" y2="83" stroke="var(--muted)" stroke-width="1.3" marker-end="url(#g3)"/>';
  s += '<text x="575" y="285" text-anchor="middle" font-size="11.5" fill="var(--mc)">输出：v 的新向量（= 一层 GNN）</text>';
  s += '</svg>';
  return s;
}

window.PAPER_DATA = {
  id: 'gnn',
  color: '#2563eb',
  short: 'GNN 入门',
  title: 'A Gentle Introduction to Graph Neural Networks',
  subtitle: '李沐讲的这篇不是新模型，而是一篇把 GNN 讲透的教程：<b>图是什么、能做什么、怎么算</b>。'
    + '一句话——让每个节点收集邻居的信息，再更新自己。',
  venue: 'Distill',
  year: 2021,
  authors: 'Sanchez-Lengeling 等 4 人 · Google Brain / Distill',
  metaText: '原文 <b>网页</b> · 按 <b>9</b> 个分支整理',
  pages: 0,
  secs: 9,
  videoDur: '66 分钟',
  videoUrl: 'https://www.bilibili.com/video/BV1iT4y1d7zP',
  arxiv: 'https://distill.pub/2021/gnn-intro/',
  linkText: '原文 ↗',

  core: '一层 GNN 就三步：<b>聚合邻居 → 过 MLP 变换 → 和自己的旧信息合并</b>。<br>'
    + '堆几层，信息就能传几跳；所有复杂度都在「怎么聚合、聚合什么」上。',

  takeaways: [
    '一张图只有三样东西：节点、边、全局，三样都能带向量。',
    '图像、文本、分子、社交网络，换个角度看都是图。',
    '任务分三级：图级、节点级、边级。',
    '两个坎：邻接矩阵稀疏、节点换编号结果必须不变。',
    '一层 GNN = 一次消息传递；层数 = 能看多远。'
  ],

  cards: [
    {
      id: 'g1', no: 1, sec: '开场', h: '这篇讲什么',
      lead: '用一堆图把「图神经网络」讲清楚：<b>输入是图，输出还是图</b>，只是每个节点、每条边、整张图的向量都换了。',
      paras: [
        '原文是 Distill 上的《A Gentle Introduction to Graph Neural Networks》（2021）。它不是提出新模型的论文，而是一篇教程，所以李沐按它自己的顺序讲：图是什么 → 图能干什么 → 怎么算 → 动手玩一玩。',
        '核心一句话：让每个节点按「谁跟它连着」去收集邻居的信息，再更新自己；重复几层，信息就能传到更远的地方。'
      ]
    },
    {
      id: 'g2', no: 2, sec: '概念', h: '一张图里有三样东西',
      lead: '节点（点）、边（线）、全局（整张图的属性）。<b>三样都能带向量，不只是数字</b>。',
      paras: [
        '节点可以是原子、像素、人，每个节点挂一串特征（也叫嵌入）；边表示关系，还能带类型——化学里的单键、双键就是边的特征；全局描述整张图，比如有多少个节点、最长路径多长、有没有环。',
        '边分有向和无向：无向的 A—B 等价于两条有向边 A→B 和 B→A，所以「有向」是更一般的写法。'
      ],
      fig: { svg: figGraphParts(), cap: '左边是节点和边，右边虚线框是「全局」——它同样是可学习的向量，最后接分类器用。' },
      callout: { type: 'tip', t: '术语统一：<b>特征 feature = 挂在这三样上的向量</b>。后面所有操作，都是在改这三个向量。' }
    },
    {
      id: 'g3', no: 3, sec: '无处不在', h: '图像、文本、分子都是图',
      lead: '图不是新数据，<b>你熟悉的数据换个角度看就是图</b>。',
      paras: [
        '图像：像素是节点，相邻像素连边，就是一张规则的网格图；文本：每个词是节点，前一个连后一个，是一条有向的链。所以 CNN、RNN 其实都是「图神经网络的特例」。',
        '分子：原子是节点、化学键是边，边还分单键双键；社交网络：人是节点、关注是有向边（我关注你，你不一定关注我）。现实数据里邻居数量不固定，这种结构只能用图表达。'
      ],
      fig: { svg: figThreeGraphs(), cap: '三种常见的图：网格（图像）、链（文本）、分子（原子 + 键）。规律是——谁有边，谁就能互相传信息。' }
    },
    {
      id: 'g4', no: 4, sec: '任务', h: '三类任务：图级、节点级、边级',
      lead: '要预测的东西挂在哪一层，就是哪类任务——<b>三类的区别只在最后取哪个向量</b>。',
      paras: [
        '图级：预测整张图的属性，比如这个分子有没有毒、是什么气味；节点级：给每个节点打标签，比如给用户分类、给像素上色；边级：判断某条边该不该存在，比如推荐、知识图谱补全。',
        '实现上是一套东西：先把所有向量用 GNN 更新几轮，最后按任务把对应的向量（或汇总后的向量）接到分类器上。'
      ],
      table: {
        head: ['任务', '预测什么', '例子'],
        rows: [
          ['图级', '整张图一个结果', '分子是否有毒、有没有某个性质'],
          ['节点级', '每个节点一个结果', '用户分类、图像分割'],
          ['边级', '每条边一个结果', '推荐、知识图谱补全']
        ]
      }
    },
    {
      id: 'g5', no: 5, sec: '难点', h: '普通神经网络为什么不能直接用',
      lead: '两个坎：<b>邻接矩阵太稀疏</b>，以及<b>节点换编号，结果必须一模一样</b>。',
      paras: [
        '稀疏：上百万个节点，每个平均只连几条边，邻接矩阵里几乎全是 0。直接塞进网络，既浪费算力，也学不出东西——所以实际都用「边列表 / 邻接列表」这种只存存在关系的写法。',
        '顺序无关（置换不变性）：同一张图，节点编号换成 1,2,3 还是 5,4,1，输出必须相同；可普通神经网络对输入顺序很敏感。GNN 的解法很朴素——<b>只做求和、平均、取最大</b>，这类运算天生和顺序无关。'
      ],
      callout: { type: 'warn', t: '这两条是 GNN 所有设计的出发点：因为稀疏，所以只沿着边算；因为置换不变，所以聚合函数必须是求和/平均/最大，不能是拼接后过 MLP。' }
    },
    {
      id: 'g6', no: 6, sec: '基线', h: '最简的 GNN：各管各的',
      lead: '节点、边、全局各套一个小网络（MLP），<b>完全不用连接关系</b>。能跑，但只是最笨的基线。',
      paras: [
        '每个节点的向量单独过一个 MLP，节点之间互不影响；边和全局也一样。它保留了特征，丢掉了结构——谁跟谁连着这件事完全没用上。',
        '所以它的作用是对照：后面加上消息传递后效果提升多少，就知道「结构」值多少钱。'
      ],
      formula: { f: 'h<sub>v</sub> = MLP( x<sub>v</sub> )', n: '只看自己，不看邻居。这是所有 GNN 的起点，也是面试里「GNN 和 MLP 有什么区别」的标准答案。' }
    },
    {
      id: 'g7', no: 7, sec: '核心', h: '消息传递：聚合 → 变换 → 更新',
      lead: '一层 GNN 就三步：<b>收邻居的信息、算一下、和自己旧的合起来</b>。',
      paras: [
        '聚合：把这个节点所有邻居的向量加起来（也可以平均、取最大）。用求和，天然满足上一张卡说的置换不变性。',
        '变换：聚合结果过一个 MLP；更新：再和自己的旧向量合并（相加、拼接都行），得到新向量。重复几层，就能看到两跳、三跳以外的邻居——<b>层数就是能看多远</b>。'
      ],
      fig: { svg: figMessagePassing(), cap: '邻居的信息汇总成一份，过一个小网络，再和「我自己原来是什么样」合起来，就是新的我。' },
      formula: {
        f: 'h<sub>v</sub><sup>′</sup> = Update( h<sub>v</sub>, MLP( Σ<sub>u∈N(v)</sub> h<sub>u</sub> ) )',
        n: 'N(v) 是 v 的邻居集合。聚合、变换、更新，三件事都在这一个式子里。'
      }
    },
    {
      id: 'g8', no: 8, sec: '进阶', h: '条件化与注意力，以及结论',
      lead: '不只是「邻居求和」，还可以让<b>邻居、边、全局一起决定</b>新表示——再往前一步就是注意力。',
      paras: [
        '做法：把邻居向量、边向量、全局向量拼起来，或者各自线性映射后相加；还能做逐特征的调制（哪个特征重要就放大哪个）。这其实就是在算「谁的信息更重要」，也就是注意力机制。',
        '结论（也是视频最后那张散点图想说的）：模型不是越大越好。层数、聚合方式、嵌入维度都会影响结果，结构选错，参数再多也白搭。'
      ],
      callout: { type: 'tip', t: '一句话收尾：<b>GNN = 沿着边反复传信息</b>。层数决定视野，聚合方式决定「听谁的」，注意力决定「更听谁的」。' }
    }
  ],

  quiz: [
    {
      q: '为什么 GNN 的聚合要用求和 / 平均，而不是拼接后过 MLP？',
      a: '因为图没有天然的节点编号，同一张图换个编号，结果必须完全一样（置换不变性）。求和、平均、取最大都满足这一点，拼接再打乱顺序就变了。',
      why: '这是「结构决定算法」的典型例子：约束不是拍脑袋加的，是数据本身要求的。'
    },
    {
      q: '消息传递的三步分别做什么？',
      a: '聚合：把邻居向量汇总（通常求和）；变换：汇总结果过 MLP；更新：和自己的旧向量合并，得到新向量。',
      why: '记住「层数 = 能看多远」：一层只看直接邻居，两层能看到邻居的邻居。'
    },
    {
      q: '图级任务怎么从节点向量得到整张图的表示？',
      a: '把所有节点向量池化成一个整图向量（求和 / 平均 / 取最大），再接到分类器上。',
      why: '边级、节点级任务则直接取对应层级的向量，所以三类任务其实是同一套流程的不同出口。'
    }
  ]
};
