/* 论文库索引：加一篇论文 = 这里加一条 + data/paper-<id>.js 一个文件 */
window.PAPERS_INDEX = {
  meta: {
    title: '论文精读 · 逐段笔记',
    short: '论文精读',
    sub: '看得懂的逐段笔记',
    logo: '论',
    color: '#0d9488',
    owner: '廖恒',
    repo: 'https://github.com/grytg7yfy4-dotcom/LHHHHHH',
    home: '../',
    seasonUrl: 'https://space.bilibili.com/1567748478/channel/collectiondetail?sid=32744',
    kicker: '李沐 · AI 论文精读',
    footerNote: '按视频讲解顺序整理，数字取自原论文 · 非逐字稿',
    nav: [
      ['index', '论文库', 'index.html'],
      ['transformer', 'Transformer', 'transformer.html'],
      ['gnn', 'GNN', 'gnn.html'],
      ['cheatsheet', '速查表', 'cheatsheet.html'],
      ['home', '回主页', '../']
    ]
  },

  hero: {
    title: '论文，<span class="grad">一段一段读</span>',
    lead: '每篇论文拆成几段，一段只讲一件事：<b>它想解决什么问题、怎么做的、结果如何</b>。<br>公式只留必须的，术语随手解释。',
    pills: ['<b>2</b> 篇', '<b>16</b> 段', '<b>6</b> 道自测', '<b>7</b> 张图']
  },

  papers: [
    {
      id: 'transformer',
      tag: 'PAPER 01',
      title: 'Attention Is All You Need',
      year: 2017,
      venue: 'NeurIPS',
      oneLiner: '把 RNN 和 CNN 都删掉，只用注意力做翻译：更快、更准，还成了后来所有大模型的骨架。',
      tags: ['注意力', '机器翻译'],
      status: 'done',
      color: '#0d9488',
      pages: 'transformer.html',
      cards: 8,
      quiz: 3
    },
    {
      id: 'gnn',
      tag: 'PAPER 02',
      title: 'A Gentle Introduction to GNN',
      year: 2021,
      venue: 'Distill',
      oneLiner: '把图网络讲透的一篇教程：节点收集邻居信息再更新自己，一层 = 一次消息传递。',
      tags: ['图神经网络', '消息传递'],
      status: 'done',
      color: '#2563eb',
      pages: 'gnn.html',
      cards: 8,
      quiz: 3
    }
  ],

  howto: '一篇论文一个 <code>data/paper-&lt;id&gt;.js</code>，每张卡固定四件套：<b>一句话结论</b>、（最多）两段大白话、一个公式/图/表、一条提醒。<br>在 <code>data/papers.js</code> 里加一条索引就出现在清单里，不用构建、不用装依赖。'
};
