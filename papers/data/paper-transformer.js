/* ============================================================================
 *  PAPER 01 · Attention Is All You Need (Vaswani et al., NeurIPS 2017)
 *  目标：一屏一段，看得懂。术语第一次出现给英文，公式只留必须的。
 * ========================================================================== */

/* ---------------------------------------------------------------- 图：架构 */
function figArch() {
  var L = 60, R = 450, W = 230, BH = 32, base = 510, pitch = 52;
  function box(x, y, text, accent) {
    return '<g><rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + BH +
      '" rx="8" fill="' + (accent ? 'var(--accent-soft)' : 'var(--panel-2)') + '" stroke="' +
      (accent ? 'var(--mc)' : 'var(--line)') + '" stroke-width="1.2"/>' +
      '<text x="' + (x + W / 2) + '" y="' + (y + BH / 2 + 4) +
      '" text-anchor="middle" font-size="12" fill="var(--ink)">' + text + '</text></g>';
  }
  function arrow(x, y) {
    return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y - (pitch - BH)) +
      '" stroke="var(--muted)" stroke-width="1.2" marker-end="url(#ah)"/>';
  }
  var enc = ['输入（原文）', '加位置信息', '多头自注意力', '残差 + 归一化', '前馈网络', '残差 + 归一化'];
  var dec = ['输出（右移的译文）', '加位置信息', '掩码多头注意力', '残差 + 归一化',
    '交叉注意力（看原文）', '残差 + 归一化', '前馈网络', '残差 + 归一化', '线性层', 'Softmax'];
  var s = '<svg viewBox="0 0 760 560" xmlns="http://www.w3.org/2000/svg" font-family="inherit">' +
    '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
    '<path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker></defs>';
  s += '<text x="175" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--mc)">编码器 × 6 层（读原文）</text>';
  s += '<text x="565" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--mc)">解码器 × 6 层（写译文）</text>';
  enc.forEach(function (t, i) {
    var y = base - i * pitch - BH;
    s += box(L, y, t, i === 2);
    if (i < enc.length - 1) s += arrow(L + W / 2, y);
  });
  dec.forEach(function (t, i) {
    var y = base - i * pitch - BH;
    s += box(R, y, t, i === 2 || i === 4);
    if (i < dec.length - 1) s += arrow(R + W / 2, y);
  });
  s += '<polyline points="290,234 360,234 360,286 450,286" fill="none" stroke="var(--mc)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#ah)"/>';
  s += '<text x="366" y="278" font-size="11" fill="var(--mc)">原文信息</text>';
  s += '</svg>';
  return s;
}

/* --------------------------------------------- 图：注意力计算流程 */
function figAttn() {
  var steps = ['Q 和每一个 K 打分', '除以 √d_k', '遮住不该看的（可选）', 'Softmax 变权重', '按权重加 V'];
  var s = '<svg viewBox="0 0 760 130" xmlns="http://www.w3.org/2000/svg" font-family="inherit">' +
    '<defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
    '<path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker></defs>';
  steps.forEach(function (t, i) {
    var bx = 20 + i * 148;
    var accent = i === 1;
    s += '<rect x="' + bx + '" y="34" width="128" height="56" rx="10" fill="' +
      (accent ? 'var(--accent-soft)' : 'var(--panel-2)') + '" stroke="' +
      (accent ? 'var(--mc)' : 'var(--line)') + '" stroke-width="1.2"/>';
    s += '<text x="' + (bx + 64) + '" y="' + 66 + '" text-anchor="middle" font-size="11.5" fill="var(--ink)">' + t + '</text>';
    if (i < steps.length - 1) {
      s += '<line x1="' + (bx + 128) + '" y1="62" x2="' + (bx + 146) + '" y2="62" stroke="var(--muted)" stroke-width="1.2" marker-end="url(#ah2)"/>';
    }
  });
  s += '</svg>';
  return s;
}

/* -------------------------------------------------------- 图：多头注意力 */
function figMultiHead() {
  var s = '<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" font-family="inherit">' +
    '<defs><marker id="ah3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
    '<path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker></defs>';
  s += '<rect x="16" y="70" width="86" height="48" rx="9" fill="var(--panel-2)" stroke="var(--line)"/>';
  s += '<text x="59" y="92" text-anchor="middle" font-size="11.5" fill="var(--ink)">一句话</text>';
  s += '<text x="59" y="108" text-anchor="middle" font-size="10.5" fill="var(--muted)">512 维向量</text>';
  for (var i = 0; i < 4; i++) {
    var y = 22 + i * 40;
    s += '<rect x="146" y="' + y + '" width="104" height="26" rx="6" fill="var(--accent-soft)"/>';
    s += '<text x="198" y="' + (y + 17) + '" text-anchor="middle" font-size="10.5" fill="var(--accent)">第 ' + (i + 1) + ' 个头（64 维）</text>';
    s += '<line x1="102" y1="94" x2="144" y2="' + (y + 13) + '" stroke="var(--line)"/>';
    s += '<line x1="250" y1="' + (y + 13) + '" x2="292" y2="94" stroke="var(--line)"/>';
  }
  s += '<text x="198" y="176" text-anchor="middle" font-size="10.5" fill="var(--muted)">…… 共 8 个头，并行算</text>';
  s += '<rect x="292" y="70" width="96" height="48" rx="9" fill="var(--panel-2)" stroke="var(--line)"/>';
  s += '<text x="340" y="92" text-anchor="middle" font-size="11.5" fill="var(--ink)">拼起来</text>';
  s += '<text x="340" y="108" text-anchor="middle" font-size="10.5" fill="var(--muted)">512 维</text>';
  s += '<line x1="388" y1="94" x2="426" y2="94" stroke="var(--muted)" stroke-width="1.2" marker-end="url(#ah3)"/>';
  s += '<rect x="428" y="70" width="110" height="48" rx="9" fill="var(--panel-2)" stroke="var(--line)"/>';
  s += '<text x="483" y="92" text-anchor="middle" font-size="11.5" fill="var(--ink)">再乘一个矩阵</text>';
  s += '<text x="483" y="108" text-anchor="middle" font-size="10.5" fill="var(--muted)">输出 512 维</text>';
  s += '<text x="560" y="92" font-size="11.5" fill="var(--mc)">= 同时看了 8 种关系</text>';
  s += '</svg>';
  return s;
}

/* ------------------------------------------------------ 图：位置编码曲线 */
function figPE() {
  var W = 700, H = 180, mid = 92, N = 60, amp = 58;
  var colors = ['#0d9488', '#2563eb', '#7c3aed', '#d97706'];
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
  s += '<line x1="34" y1="' + mid + '" x2="' + (W - 10) + '" y2="' + mid + '" stroke="var(--line)"/>';
  for (var i = 0; i < 4; i++) {
    var freq = 1 / Math.pow(10000, 2 * i / 16), pts = [];
    for (var p = 0; p <= N; p++) {
      pts.push((38 + p * (W - 52) / N).toFixed(1) + ',' + (mid - amp * Math.sin(p * freq * 0.62)).toFixed(1));
    }
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + colors[i] + '" stroke-width="1.8"/>';
  }
  s += '<text x="38" y="' + (H - 6) + '" font-size="10.5" fill="var(--muted)">位置 1 → 后面</text>';
  s += '<text x="' + (W - 12) + '" y="' + (H - 6) + '" font-size="10.5" fill="var(--mc)" text-anchor="end">每条曲线 = 一个维度，波长各不相同</text>';
  s += '</svg>';
  return s;
}

window.PAPER_DATA = {
  id: 'transformer',
  color: '#0d9488',
  short: 'Transformer',
  title: 'Attention Is All You Need',
  subtitle: 'Transformer 的原始论文。一句话：<b>把 RNN 和 CNN 都删掉，只用注意力做翻译，结果更快也更准</b>。',
  venue: 'NeurIPS',
  year: 2017,
  authors: 'Vaswani 等 8 人 · Google',
  pages: 11,
  secs: 7,
  videoDur: '87 分钟',
  videoUrl: 'https://www.bilibili.com/video/BV1pu411o7BE',
  arxiv: 'https://arxiv.org/abs/1706.03762',

  core: '每个词一次性看全句，按「和我有多相关」把别的词的信息加权加起来。<br>这就是注意力；它替掉了逐词递推，所以能并行、快得多。',

  takeaways: [
    '只用注意力，就能做翻译，而且更快更准。',
    'Q 负责提问，K 负责索引，V 负责内容。',
    '多头 = 同时看 8 种关系，参数几乎不变。',
    '没有循环，就必须显式告诉模型「词的顺序」。'
  ],

  cards: [
    {
      id: 's1', no: 1, sec: '摘要', h: '它干了什么',
      lead: '把当时翻译模型里必备的 RNN 和 CNN 全部删掉，<b>只留注意力</b>，效果反而更好。',
      paras: [
        '以前的翻译模型要靠 RNN 一个词一个词往后算：第 3 个词必须等第 2 个词算完，GPU 只能干等，句子一长就慢得离谱。',
        '这篇论文把循环和卷积都拿掉，让每个词同时看到整句话。结果：英德 28.4、英法 41.8（BLEU，越高越好），都超过之前的最好成绩；训练只用 8 块 P100 跑 3.5 天。'
      ]
    },
    {
      id: 's2', no: 2, sec: '结构', h: '模型长什么样',
      lead: '左边读原文（编码器），右边写译文（解码器），各叠 6 层。',
      paras: [
        '编码器：每个词先变成向量、加上位置信息，然后进「多头注意力 + 前馈网络」，重复 6 层。',
        '解码器：多一层「交叉注意力」专门看原文；而且写第 i 个词时只能看前面已经写出来的词，不能偷看答案。'
      ],
      fig: { svg: figArch(), cap: '左边的结果通过虚线传给右边的交叉注意力——这是解码器唯一能看到原文的地方。' },
      formula: { f: 'LayerNorm( x + 子层(x) )', n: '每个子层都套一层「残差 + 归一化」。残差让 6 层叠起来还能训得动。' }
    },
    {
      id: 's3', no: 3, sec: '注意力', h: '注意力怎么算',
      lead: '每个词都去问所有词「你和我有多相关」，再按相关度把信息加权加起来。',
      paras: [
        'Q 是「我在找什么」，K 是「我能提供什么」，V 是「我实际给什么」。三个都由同一个词向量投影出来，只是角色不同。',
        '算完相似度要除以 √d<sub>k</sub>：维度越大点积越大，softmax 会变得很极端、梯度几乎为 0；除一下把数值拉回正常范围，训练才稳。'
      ],
      fig: { svg: figAttn(), cap: '五步走完就是一次注意力。第 3 步的“遮住”只用在解码器，防止看到未来。' },
      formula: {
        f: 'Attention = softmax( QK<sup>T</sup> / √d<sub>k</sub> ) · V',
        n: 'QKᵀ 是打分，softmax 变成权重，再乘 V 得到加权结果。'
      },
      callout: { type: 'tip', t: '把它想成搜索：<b>Q 是搜索词，K 是标题索引，V 是正文</b>。搜完按相关度把正文拼起来。' }
    },
    {
      id: 's4', no: 4, sec: '多头', h: '多头：同时问 8 个问题',
      lead: '把 512 维拆成 8 个 64 维，各自算注意力，再拼回来。',
      paras: [
        '一个头只能给出一种「谁更重要」的判断；8 个头可以分别盯相邻词、句子结构、代词指代等不同关系。',
        '参数量和一个大头差不多，但效果更好：只留 1 个头会掉 0.9 分，头加到 32 个也会掉。'
      ],
      fig: { svg: figMultiHead(), cap: '每个头自己一套投影、各算各的，最后拼起来再投影回 512 维。' }
    },
    {
      id: 's5', no: 5, sec: '位置', h: '模型怎么知道词的顺序',
      lead: '没有循环就没有顺序感，所以要把「位置」直接加进词向量里。',
      paras: [
        '做法是用一串不同频率的正弦、余弦波：低维变化快、高维变化慢，每个位置都得到一串唯一的数。',
        '好处是位置 p+k 的编码可以由位置 p 的编码线性算出来，模型容易学「隔几个词」这种关系；句子比训练时长也能凑合。'
      ],
      fig: { svg: figPE(), cap: '四个维度就是四条曲线，波长各不相同——把它们拼起来，每个位置就有独一无二的“指纹”。' },
      callout: { type: 'note', t: '换成可学习的位置向量，效果几乎一样（差 0.1 分）。正弦不是唯一答案，只是不用训练、还能外推。' }
    },
    {
      id: 's6', no: 6, sec: '对比', h: '为什么比 RNN 快',
      lead: '不比效果，先比结构：<b>串行步数、路径长度、计算量</b>。',
      paras: [
        '串行步数：注意力 1 步算完，RNN 要 n 步。这一列直接决定训练要多久。',
        '路径长度：任意两个词之间，注意力只隔 1 步，RNN 要隔 n 步——所以长句里的远距离关系更容易学到。'
      ],
      table: {
        head: ['', '每一步要等几次', '两个词最多隔多远', '计算量'],
        rows: [
          ['<b>注意力</b>', '1', '1 步', 'O(n²·d)'],
          ['RNN', 'n', 'n 步', 'O(n·d²)']
        ]
      },
      callout: { type: 'note', t: '注意力不是永远更省：句子长度 n 小于维度 d 时才划算（当年翻译 n≈100、d=512）。超长文本要另想办法。' }
    },
    {
      id: 's7', no: 7, sec: '训练', h: '怎么训、结果多少',
      lead: '这套配置后来成了默认：<b>Adam + 学习率先升后降 + dropout + label smoothing</b>。',
      paras: [
        '学习率先线性升到 4000 步（warmup），再慢慢降。一开始步子太大容易训崩，先小步走稳再放开。',
        'batch 按 token 数算：25000 个原文词 + 25000 个译文词，不看句子数，长短句混着也不炸显存。'
      ],
      formula: {
        f: 'lr = min( step<sup>−0.5</sup>, step · 4000<sup>−1.5</sup> )',
        n: '前 4000 步线性升，之后按步数平方根倒数降。'
      },
      table: {
        head: ['模型', '英德', '英法'],
        rows: [
          ['ConvS2S（此前最好之一）', '25.16', '40.46'],
          ['<b>Transformer（base）</b>', '27.3', '38.1'],
          ['<b>Transformer（big）</b>', '28.4', '41.8']
        ]
      }
    },
    {
      id: 's8', no: 8, sec: '影响', h: '它为什么重要',
      lead: '论文留下的不是翻译技巧，而是一个通用骨架：<b>token + 注意力 + 残差</b>。',
      paras: [
        '只用编码器 → BERT；只用解码器 → GPT；把图片切成小块当 token → ViT。同一个结构横跨了自然语言和视觉。',
        '它自己也知道局限：生成还是一个词一个词往外吐；句子太长时 n² 的计算量扛不住，后来的稀疏注意力就是补这个。'
      ],
      callout: { type: 'tip', t: '一句话记住：把「<b>按时间递推</b>」换成了「<b>按关系加权</b>」。' }
    }
  ],

  quiz: [
    {
      q: '为什么要除以 √d<sub>k</sub>？',
      a: '维度越大，点积的数值越大，softmax 会变得非常极端、梯度接近 0；除以 √d<sub>k</sub> 把数值拉回正常范围。',
      why: '是「数值范围」问题，不是「溢出」问题。'
    },
    {
      q: '解码器为什么要加掩码？',
      a: '训练时整句译文是一次性喂进去的，不遮住后面的词，模型就能直接看到答案，等于抄。',
      why: '遮的是「未来」，也就是 j &gt; i 的位置，softmax 之后这些位置权重正好为 0。'
    },
    {
      q: '如果没有位置编码会怎样？',
      a: '模型分不清词序，「猫追狗」和「狗追猫」在它眼里一样，翻译会乱。',
      why: '注意力本身对所有位置一视同仁，顺序信息必须另外加进去。'
    }
  ]
};
