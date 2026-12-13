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
      ['paper', 'Transformer', 'transformer.html'],
      ['cheatsheet', '公式速查', 'cheatsheet.html'],
      ['home', '回主页', '../']
    ]
  },

  hero: {
    title: '论文，<span class="grad">一段一段读</span>',
    lead: '每篇论文拆成几段，一段只讲一件事：<b>它想解决什么问题、怎么做的、结果如何</b>。<br>公式只留必须的，术语随手解释。',
    pills: ['<b>8</b> 段', '<b>3</b> 道自测', '<b>4</b> 张图', '<b>1</b> 张速查表']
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
      id: 'bert',
      tag: 'PAPER 02',
      title: 'BERT',
      year: 2019,
      venue: 'NAACL',
      oneLiner: '只留编码器，用「挖空填词」做预训练，微调一下就能刷遍各种理解类任务。',
      tags: ['编码器', '预训练'],
      status: 'todo',
      color: '#2563eb',
      pages: 'index.html',
      cards: 0,
      quiz: 0
    },
    {
      id: 'gpt3',
      tag: 'PAPER 03',
      title: 'GPT-3',
      year: 2020,
      venue: 'NeurIPS',
      oneLiner: '只留解码器，把模型放大到 175B，然后不微调——给几个例子它就会做。',
      tags: ['解码器', '大模型'],
      status: 'todo',
      color: '#7c3aed',
      pages: 'index.html',
      cards: 0,
      quiz: 0
    },
    {
      id: 'vit',
      tag: 'PAPER 04',
      title: 'ViT',
      year: 2021,
      venue: 'ICLR',
      oneLiner: '把图片切成 16×16 的小块当 token，Transformer 直接进视觉。',
      tags: ['视觉', 'Patch'],
      status: 'todo',
      color: '#d97706',
      pages: 'index.html',
      cards: 0,
      quiz: 0
    }
  ],

  howto: '一篇论文一个 <code>data/paper-&lt;id&gt;.js</code>，每张卡固定四件套：<b>一句话结论</b>、（最多）两段大白话、一个公式/图/表、一条提醒。<br>在 <code>data/papers.js</code> 里加一条索引就出现在清单里，不用构建、不用装依赖。'
};
