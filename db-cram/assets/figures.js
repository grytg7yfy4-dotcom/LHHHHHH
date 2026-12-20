/* ============================================================================
 *  数据库速成 · 图解库 —— 全部内联 SVG
 *  用法：ML15FIG.render('fig-key', element)
 * ========================================================================== */
(function () {
  'use strict';

  const INK = 'var(--ink)', SUB = 'var(--sub)', MUT = 'var(--muted)', LINE = 'var(--line)', PANEL = 'var(--panel)';
  const C1 = '#0f766e', C2 = '#d97706', C3 = '#2563eb', C4 = '#dc2626', C5 = '#7c3aed';

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const T = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" font-size="${o.size || 11}" fill="${o.fill || SUB}" text-anchor="${o.anchor || 'start'}"` +
    ` font-weight="${o.weight || 400}"${o.opacity != null ? ` opacity="${o.opacity}"` : ''}` +
    `${o.mono ? ' font-family="ui-monospace,Consolas,monospace"' : ''}>${esc(s)}</text>`;
  const R = (x, y, w, h, o = {}) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx == null ? 8 : o.rx}" fill="${o.fill || 'none'}"` +
    `${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.2}"` : ''}` +
    `${o.opacity != null ? ` opacity="${o.opacity}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
  const C = (cx, cy, r, o = {}) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || 'currentColor'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.2}"` : ''}` +
    `${o.opacity != null ? ` opacity="${o.opacity}"` : ''}/>`;
  const L = (x1, y1, x2, y2, o = {}) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.stroke || LINE}" stroke-width="${o.sw || 1.4}"` +
    ` stroke-opacity="${o.opacity == null ? 1 : o.opacity}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round"/>`;
  const ARR = (x1, y1, x2, y2, o = {}) => {
    const ang = Math.atan2(y2 - y1, x2 - x1), len = o.len || 7;
    const ax = x2 - Math.cos(ang) * len, ay = y2 - Math.sin(ang) * len;
    const px = Math.cos(ang + Math.PI / 2) * (o.w || 4), py = Math.sin(ang + Math.PI / 2) * (o.w || 4);
    return L(x1, y1, x2, y2, o) +
      `<polygon points="${x2},${y2} ${ax + px},${ay + py} ${ax - px},${ay - py}" fill="${o.stroke || 'currentColor'}" opacity="${o.opacity == null ? 1 : o.opacity}"/>`;
  };
  const S = (inner, h, w = 640) =>
    `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img">${inner}</svg>`;

  const F = {};

  /* 首页主视觉：左边三级模式，右边 SQL 执行顺序 */
  F['fig-hero-db'] = () => {
    let s = '';
    s += R(14, 16, 306, 300, { rx: 14, fill: PANEL, stroke: LINE });
    s += T(32, 44, '三级模式 · 两级映像', { size: 12, weight: 700, fill: INK });
    s += R(32, 66, 122, 46, { rx: 10, fill: C1, opacity: .1, stroke: C1, sw: 1.4 });
    s += T(93, 94, '外模式（用户视图）', { size: 10, anchor: 'middle', fill: C1, weight: 700 });
    s += R(170, 66, 126, 46, { rx: 10, fill: C1, opacity: .1, stroke: C1, sw: 1.4 });
    s += T(233, 94, '外模式 2', { size: 10, anchor: 'middle', fill: C1, weight: 700 });
    s += R(32, 148, 264, 46, { rx: 10, fill: C2, opacity: .12, stroke: C2, sw: 1.4 });
    s += T(164, 176, '模式（全体数据的逻辑结构）', { size: 10, anchor: 'middle', fill: C2, weight: 700 });
    s += R(32, 230, 264, 46, { rx: 10, fill: C3, opacity: .1, stroke: C3, sw: 1.4 });
    s += T(164, 258, '内模式（物理存储）', { size: 10, anchor: 'middle', fill: C3, weight: 700 });
    s += ARR(300, 112, 300, 146, { stroke: C1, opacity: .8 });
    s += ARR(300, 194, 300, 228, { stroke: C3, opacity: .8 });

    s += R(332, 16, 294, 300, { rx: 14, fill: PANEL, stroke: LINE });
    s += T(350, 44, '一条 SQL 的执行顺序', { size: 12, weight: 700, fill: INK });
    const steps = [['① FROM / JOIN', '先找到表，把表接起来'], ['② WHERE', '按条件筛行'], ['③ GROUP BY', '按列分组'], ['④ HAVING', '按条件筛组'], ['⑤ SELECT', '挑列、算表达式'], ['⑥ ORDER BY', '最后排序']];
    steps.forEach(([a, b], i) => {
      const y = 62 + i * 39;
      s += R(350, y, 206, 31, { rx: 8, fill: i % 2 ? 'var(--panel-2)' : PANEL, stroke: LINE });
      s += T(360, y + 20, a, { size: 9.6, weight: 700, fill: i === 4 ? C1 : INK, mono: true });
      s += T(446, y + 20, b, { size: 8.4, fill: MUT });
    });
    s += T(350, 304, '先筛表、再分组、后筛组、最后排序', { size: 9, fill: MUT });
    return S(s, 330);
  };

  /* 课程地图：按 course-data 动态生成 */
  F['fig-course-map'] = () => {
    const C0 = window.ML15_COURSE || { modules: [], episodes: [] };
    const eps = C0.episodes || [];
    const mods = C0.modules || [];
    const PAL = { m1: '#0f766e', m2: '#d97706', m3: '#2563eb' };
    const DEF = ['#0f766e', '#d97706', '#2563eb', '#7c3aed', '#dc2626', '#0891b2'];
    const groups = [];
    mods.forEach((m, i) => {
      const list = eps.filter(e => e.module === m.id);
      if (list.length) groups.push({ name: m.name, col: PAL[m.id] || DEF[i % 6], list });
    });
    if (!groups.length && eps.length) groups.push({ name: '全部', col: DEF[0], list: eps });
    const n = Math.max(1, eps.length);
    const x0 = 42, y = 166;
    const step = n <= 20 ? 38 : Math.max(12, Math.min(30, 560 / n));
    const pos = {};
    eps.forEach((e, i) => { pos[e.no] = i; });
    let s = '';
    groups.forEach(g => {
      const idx = g.list.map(e => pos[e.no]);
      const a = Math.min(...idx), b = Math.max(...idx);
      const pad = step * 0.55;
      const xa = Math.max(8, x0 + a * step - pad), xb = Math.min(632, x0 + b * step + pad);
      const w = Math.max(step + 8, xb - xa);
      s += R(xa, 104, w, 146, { rx: 12, fill: g.col, opacity: .07 });
      const fs = 10.5;
      s += T((xa + xb) / 2, 126, g.name, { size: fs, weight: 700, fill: g.col, anchor: 'middle' });
    });
    if (eps.length) s += L(x0 - 24, y, x0 + (n - 1) * step + 26, y, { stroke: LINE, sw: 3 });
    eps.forEach((e, i) => {
      const x = x0 + i * step;
      const g = groups.find(g => g.list.includes(e));
      const col = g ? g.col : DEF[0];
      s += C(x, y, 12.5, { fill: PANEL, stroke: col, sw: 2 });
      s += T(x, y + 3.4, String(e.no).padStart(2, '0'), { size: 9.5, weight: 700, fill: col, anchor: 'middle', mono: true });
      const label = String(e.short || e.title || '').slice(0, 5);
      s += T(x, y + 30, label, { size: 7.8, fill: SUB, anchor: 'middle' });
    });
    const totalMin = Math.floor(eps.reduce((a, e) => a + (e.duration || 0), 0) / 60);
    const h = Math.floor(totalMin / 60), m = totalMin % 60;
    s += T(320, 58, `${eps.length} 集 · ${groups.length} 个模块 · ${h ? h + ' 小时 ' + m + ' 分' : m + ' 分钟'}`, { size: 13, fill: INK, weight: 700, anchor: 'middle' });
    s += T(320, 80, '概念 → 设计 → 规范化 → SQL：按顺序学，后面会反复用到前面的概念', { size: 10.5, fill: MUT, anchor: 'middle' });
    s += T(320, 268, '圆圈里的数字是分集编号，颜色对应所属模块', { size: 9.5, fill: MUT, anchor: 'middle' });
    return S(s, 284);
  };

  /* 三级模式与两级映像 */
  F['fig-three-schema'] = () => {
    let s = '';
    s += T(20, 28, '数据库用户 / 应用程序', { size: 11, fill: MUT });
    s += R(30, 44, 120, 44, { rx: 10, fill: C1, opacity: .1, stroke: C1, sw: 1.5 });
    s += T(90, 71, '应用 A', { size: 11, anchor: 'middle', fill: C1, weight: 700 });
    s += R(240, 44, 120, 44, { rx: 10, fill: C1, opacity: .1, stroke: C1, sw: 1.5 });
    s += T(300, 71, '应用 B', { size: 11, anchor: 'middle', fill: C1, weight: 700 });
    s += R(30, 110, 330, 44, { rx: 10, fill: C1, opacity: .08, stroke: C1, sw: 1.5 });
    s += T(195, 137, '外模式 1：只看见 A 关心的列', { size: 10.5, anchor: 'middle', fill: C1 });
    s += R(30, 176, 330, 50, { rx: 10, fill: C2, opacity: .1, stroke: C2, sw: 1.6 });
    s += T(195, 200, '模式（逻辑模式，全体数据的逻辑结构）', { size: 10.5, anchor: 'middle', fill: C2, weight: 700 });
    s += T(195, 217, '一个数据库只有一个模式', { size: 9, anchor: 'middle', fill: MUT });
    s += R(30, 248, 330, 50, { rx: 10, fill: C3, opacity: .1, stroke: C3, sw: 1.5 });
    s += T(195, 272, '内模式（存储模式：怎么存、怎么取）', { size: 10.5, anchor: 'middle', fill: C3, weight: 700 });
    s += T(195, 289, '一个数据库只有一个内模式', { size: 9, anchor: 'middle', fill: MUT });
    s += R(30, 318, 330, 34, { rx: 10, fill: 'var(--panel-2)', stroke: LINE, dash: '4 4' });
    s += T(195, 339, '物理数据库（磁盘上的数据）', { size: 10, anchor: 'middle', fill: SUB });

    s += ARR(90, 146, 150, 212, { stroke: C1, opacity: .55, dash: '4 3' });
    s += ARR(90, 146, 150, 285, { stroke: C1, opacity: .55, dash: '4 3' });
    s += ARR(195, 160, 195, 174, { stroke: C2, sw: 1.8 });
    s += ARR(195, 228, 195, 246, { stroke: C3, sw: 1.8 });

    s += R(384, 78, 236, 78, { rx: 12, fill: PANEL, stroke: C1, sw: 1.4 });
    s += T(398, 102, '外模式 / 模式映像', { size: 11, fill: C1, weight: 700 });
    s += T(398, 124, '模式变了，只改映像', { size: 9.6, fill: SUB });
    s += T(398, 144, '外模式与程序不用改 → 逻辑独立性', { size: 9.6, fill: C1 });
    s += R(384, 178, 236, 78, { rx: 12, fill: PANEL, stroke: C3, sw: 1.4 });
    s += T(398, 202, '模式 / 内模式映像', { size: 11, fill: C3, weight: 700 });
    s += T(398, 224, '存储结构变了，只改映像', { size: 9.6, fill: SUB });
    s += T(398, 244, '模式与程序不用改 → 物理独立性', { size: 9.6, fill: C3 });
    s += T(384, 292, '考点：外模式可以有多个；模式、内模式各只有一个。', { size: 9.4, fill: MUT });
    return S(s, 366);
  };

  /* 笛卡尔积 */
  F['fig-cartesian'] = () => {
    let s = '';
    s += T(20, 28, 'D1：性别', { size: 11, weight: 700, fill: INK });
    s += R(20, 40, 86, 28, { rx: 4, fill: C1, opacity: .1, stroke: C1 });
    s += T(63, 59, '男', { size: 11, anchor: 'middle', fill: INK });
    s += R(20, 68, 86, 28, { rx: 4, fill: C1, opacity: .1, stroke: C1 });
    s += T(63, 87, '女', { size: 11, anchor: 'middle', fill: INK });

    s += T(132, 28, 'D2：年级', { size: 11, weight: 700, fill: INK });
    s += R(132, 40, 86, 28, { rx: 4, fill: C2, opacity: .12, stroke: C2 });
    s += T(175, 59, '大一', { size: 11, anchor: 'middle', fill: INK });
    s += R(132, 68, 86, 28, { rx: 4, fill: C2, opacity: .12, stroke: C2 });
    s += T(175, 87, '大二', { size: 11, anchor: 'middle', fill: INK });

    s += ARR(228, 70, 266, 70, { stroke: MUT });
    s += T(247, 58, '×', { size: 14, anchor: 'middle', fill: MUT, weight: 700 });

    s += T(292, 28, 'D1 × D2：全部组合（4 行）', { size: 11, weight: 700, fill: INK });
    const rows = [['男', '大一'], ['男', '大二'], ['女', '大一'], ['女', '大二']];
    s += R(292, 40, 150, 28, { rx: 4, fill: 'var(--panel-2)', stroke: LINE });
    s += T(312, 59, '性别', { size: 10, anchor: 'middle', fill: SUB });
    s += T(390, 59, '年级', { size: 10, anchor: 'middle', fill: SUB });
    rows.forEach(([a, b], i) => {
      const y = 68 + i * 26;
      const keep = a === '女' && b === '大二' || a === '男' && b === '大一';
      s += R(292, y, 150, 26, { rx: 4, fill: keep ? C1 : 'none', opacity: keep ? .12 : 1, stroke: keep ? C1 : LINE });
      s += T(312, y + 18, a, { size: 10, anchor: 'middle', fill: keep ? C1 : MUT, weight: keep ? 700 : 400 });
      s += T(390, y + 18, b, { size: 10, anchor: 'middle', fill: keep ? C1 : MUT, weight: keep ? 700 : 400 });
    });
    s += T(292, 196, '关系 R ⊆ D1 × D2：只保留有意义的元组', { size: 10, fill: C1, weight: 700 });
    s += T(20, 222, '基数的定义：D1 的基数为 2、D2 的基数为 2 → 笛卡尔积的元组数 = 2 × 2 = 4，每个元组有 2 个分量。', { size: 10, fill: MUT });
    s += T(20, 244, '关系 ≠ 笛卡尔积：关系是笛卡尔积的子集，选出来的行才有实际意义。', { size: 10, fill: MUT });
    return S(s, 256);
  };

  /* 数据库设计六阶段 */
  F['fig-design-steps'] = () => {
    let s = '';
    const steps = [
      ['需求分析', '弄清用户要什么', '数据流图 / 数据字典'],
      ['概念结构设计', '抽象出 E-R 图', '独立于具体 DBMS'],
      ['逻辑结构设计', 'E-R 图 → 关系模式', '与 DBMS 相关'],
      ['物理结构设计', '存取方法 / 存储结构', '与 DBMS 相关'],
      ['数据库实施', '建库、建表、装数据', '写 SQL 并试运行'],
      ['运行与维护', '监控、调优、备份', '长期持续'],
    ];
    const cols = [18, 226, 434];
    steps.forEach(([a, b, c], i) => {
      const x = cols[i % 3], y = i < 3 ? 50 : 176;
      const col = i < 2 ? C1 : i < 4 ? C2 : C3;
      s += R(x, y, 190, 94, { rx: 12, fill: PANEL, stroke: col, sw: 1.5 });
      s += R(x, y, 190, 4, { rx: 2, fill: col });
      s += T(x + 14, y + 30, `${i + 1}. ${a}`, { size: 12, weight: 700, fill: INK });
      s += T(x + 14, y + 54, b, { size: 10, fill: SUB });
      s += T(x + 14, y + 76, c, { size: 9, fill: col });
      if (i % 3 < 2) s += ARR(x + 192, y + 47, x + 224, y + 47, { stroke: MUT, opacity: .7 });
    });
    s += ARR(529, 146, 529, 170, { stroke: MUT, opacity: .7 });
    s += R(18, 300, 604, 44, { rx: 10, fill: C1, opacity: .07, stroke: LINE });
    s += T(32, 327, '前两个阶段（需求分析、概念设计）独立于具体 DBMS；后四个阶段与 DBMS 密切相关。', { size: 10, fill: SUB });
    s += T(18, 26, '数据库设计的六个阶段（顺序不能乱）', { size: 11, fill: MUT });
    return S(s, 362);
  };

  /* 规范化层级 */
  F['fig-normal-forms'] = () => {
    let s = '';
    const boxes = [
      ['1NF', '属性不可再分', '最基本要求', C1, '拆开多值属性'],
      ['2NF', '消除部分函数依赖', '非主属性完全依赖于码', C1, '拆表'],
      ['3NF', '消除传递函数依赖', '非主属性不传递依赖于码', C2, '再拆表'],
      ['BCNF', '每个决定因素都含候选码', '主属性也不能部分/传递依赖', C3, '更彻底的分解'],
    ];
    boxes.forEach(([a, b, c, col, d], i) => {
      const x = 18 + i * 154;
      s += R(x, 54, 142, 142, { rx: 12, fill: PANEL, stroke: col, sw: 1.6 });
      s += T(x + 71, 86, a, { size: 18, anchor: 'middle', fill: col, weight: 800, mono: true });
      s += T(x + 71, 112, b, { size: 9.4, anchor: 'middle', fill: INK, weight: 700 });
      s += T(x + 71, 140, c, { size: 8.6, anchor: 'middle', fill: SUB });
      s += T(x + 71, 170, d, { size: 8.4, anchor: 'middle', fill: MUT });
      if (i < 3) s += ARR(x + 144, 125, x + 152, 125, { stroke: MUT, opacity: .7, len: 5 });
    });
    s += T(18, 228, '2NF：消除非主属性对码的部分依赖；3NF：再消除非主属性对码的传递依赖；', { size: 10, fill: SUB });
    s += T(18, 248, 'BCNF：消除所有属性对码的部分/传递依赖（决定因素必须包含候选码）。', { size: 10, fill: SUB });
    s += T(18, 274, '范式越高，冗余与异常越少，但表拆得越碎、连接越多；工程上常见到 3NF / BCNF。', { size: 10, fill: MUT });
    return S(s, 288);
  };

  /* E-R 图转关系模式 */
  F['fig-er-convert'] = () => {
    let s = '';
    s += T(18, 26, 'E-R 图（m : n 联系）', { size: 11, weight: 700, fill: INK });
    s += R(24, 46, 118, 44, { rx: 4, fill: C1, opacity: .1, stroke: C1, sw: 1.5 });
    s += T(83, 64, '学生', { size: 12, anchor: 'middle', fill: INK, weight: 700 });
    s += T(83, 81, '学号 · 姓名', { size: 9, anchor: 'middle', fill: MUT });
    s += `<polygon points="210,46 264,68 210,90 156,68" fill="${C2}" fill-opacity=".14" stroke="${C2}" stroke-width="1.5"/>`;
    s += T(210, 72, '选课', { size: 10.5, anchor: 'middle', fill: INK, weight: 700 });
    s += T(210, 105, 'm : n', { size: 9, anchor: 'middle', fill: C2 });
    s += R(296, 46, 118, 44, { rx: 4, fill: C3, opacity: .1, stroke: C3, sw: 1.5 });
    s += T(355, 64, '课程', { size: 12, anchor: 'middle', fill: INK, weight: 700 });
    s += T(355, 81, '课程号 · 课程名', { size: 9, anchor: 'middle', fill: MUT });
    s += L(142, 68, 156, 68, { stroke: C1, sw: 1.6 });
    s += L(264, 68, 296, 68, { stroke: C3, sw: 1.6 });
    s += T(150, 58, 'n', { size: 9, fill: C1 }) + T(276, 58, 'm', { size: 9, fill: C3 });
    s += ARR(318, 96, 318, 126, { stroke: MUT, opacity: .7 });

    s += T(18, 154, '关系模式（每个实体一张表，m:n 联系单独一张表）', { size: 11, weight: 700, fill: INK });
    const tbl = (x, y, title, cols, pk) => {
      let t = R(x, y, 190, 30, { rx: 6, fill: 'var(--panel-2)', stroke: LINE });
      t += T(x + 10, y + 20, title, { size: 10, weight: 700, fill: INK, mono: true });
      cols.forEach((c, i) => {
        const cy = y + 30 + i * 26;
        t += R(x, cy, 190, 26, { rx: 0, fill: PANEL, stroke: LINE });
        t += T(x + 12, cy + 18, c, { size: 9.8, fill: pk.includes(c) ? C1 : SUB, weight: pk.includes(c) ? 700 : 400, mono: true });
        if (pk.includes(c)) t += L(x + 10, cy + 21, x + 20 + c.length * 6.4, cy + 21, { stroke: C1, sw: 1 });
      });
      return t;
    };
    s += tbl(24, 170, '学生', ['学号', '姓名'], ['学号']);
    s += tbl(226, 170, '课程', ['课程号', '课程名'], ['课程号']);
    s += tbl(428, 170, '选课', ['学号', '课程号', '成绩'], ['学号', '课程号']);
    s += T(24, 286, '选课表的主码 =（学号，课程号）：两端主码合起来，才能唯一确定一条选课记录。', { size: 9.6, fill: MUT });
    return S(s, 298);
  };

  /* SQL 执行顺序 */
  F['fig-sql-order'] = () => {
    let s = '';
    const steps = [
      ['FROM / JOIN', '把表接起来，得到初始行集', C1],
      ['WHERE', '对行筛选（不能用聚合函数）', C1],
      ['GROUP BY', '按列把行分组', C2],
      ['HAVING', '对分组筛（可以用聚合函数）', C2],
      ['SELECT', '挑列 / 计算 / DISTINCT', C3],
      ['ORDER BY', '对结果排序', C3],
    ];
    steps.forEach(([a, b, col], i) => {
      const y = 30 + i * 44;
      s += R(24, y, 170, 34, { rx: 8, fill: col, opacity: .1, stroke: col, sw: 1.4 });
      s += T(36, y + 22, `${i + 1}. ${a}`, { size: 10.5, weight: 700, fill: col, mono: true });
      s += T(206, y + 22, b, { size: 10, fill: SUB });
      if (i < 5) s += ARR(109, y + 35, 109, y + 43, { stroke: MUT, opacity: .6, len: 5 });
    });
    s += R(410, 58, 210, 86, { rx: 10, fill: PANEL, stroke: C1, sw: 1.3 });
    s += T(422, 82, 'WHERE vs HAVING', { size: 10.5, weight: 700, fill: C1 });
    s += T(422, 104, 'WHERE：分组前筛行', { size: 9.4, fill: SUB });
    s += T(422, 122, 'HAVING：分组后筛组', { size: 9.4, fill: SUB });
    s += R(410, 170, 210, 86, { rx: 10, fill: PANEL, stroke: C2, sw: 1.3 });
    s += T(422, 194, '写 SQL 的顺序不变', { size: 10.5, weight: 700, fill: C2 });
    s += T(422, 216, 'SELECT … FROM … WHERE …', { size: 9, fill: SUB, mono: true });
    s += T(422, 236, 'group/order 按语法写，执行按左图', { size: 9, fill: MUT });
    return S(s, 320);
  };

  /* 学习记录时间线（学习记录页自动渲染） */
  F['fig-log-timeline'] = (el) => {
    const eps = (el && el.__eps) || [];
    const mods = [C1, C1, C2, C2, C3, C3];
    let s = '';
    if (!eps.length) { s = T(20, 40, '暂无数据', { size: 11, fill: MUT }); return S(s, 80); }
    const max = Math.max(...eps.map(e => e.duration));
    s += L(40, 210, 616, 210, { stroke: LINE });
    eps.forEach((e, i) => {
      const x = 60 + i * 84, h = e.duration / max * 140;
      const c = mods[i] || C1;
      s += R(x - 14, 210 - h, 28, h, { rx: 4, fill: c, opacity: .55 });
      s += T(x, 210 - h - 6, Math.round(e.duration / 60) + '', { size: 9, fill: MUT, anchor: 'middle' });
      s += T(x, 228, 'EP' + String(e.no).padStart(2, '0'), { size: 8.5, fill: SUB, anchor: 'middle' });
    });
    const total = Math.round(eps.reduce((a, e) => a + (e.duration || 0), 0) / 60);
    s += T(40, 254, `每集时长（分钟）；总计 ${total} 分钟。柱越高，这一讲越「重」。`, { size: 10, fill: MUT });
    return S(s, 268);
  };

  /* ---------- 导出 ---------- */
  function render(key, el) {
    const fn = F[key];
    if (!fn) { el.innerHTML = ''; return; }
    try {
      const out = fn(el);
      if (typeof out === 'string' && out) el.innerHTML = out;
    } catch (err) { el.innerHTML = '<div class="empty">示意图加载失败</div>'; }
  }
  window.ML15FIG = { render, has: k => !!F[k], keys: Object.keys(F) };
})();
