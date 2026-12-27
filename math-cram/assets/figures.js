/* ============================================================================
 *  高数速成 · 图解库 —— 内联 SVG，颜色跟随主题变量
 *  用法：ML15FIG.render('fig-key', element)
 * ========================================================================== */
(function () {
  'use strict';

  const INK = 'var(--ink)', SUB = 'var(--sub)', MUT = 'var(--muted)', LINE = 'var(--line)', PANEL = 'var(--panel)';
  const C1 = '#b45309', C2 = '#0ea66b', C3 = '#2563eb', C4 = '#dc2626', C5 = '#7c3aed';
  let uid = 0;

  /* ---------- 基础绘制 ---------- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const T = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" font-size="${o.size || 11}" fill="${o.fill || SUB}" text-anchor="${o.anchor || 'start'}"` +
    ` font-weight="${o.weight || 400}"${o.opacity != null ? ` opacity="${o.opacity}"` : ''}` +
    `${o.mono ? ' font-family="ui-monospace,Consolas,monospace"' : ''}${o.italic ? ' font-style="italic"' : ''}>${esc(s)}</text>`;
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
  const P = (d, o = {}) =>
    `<path d="${d}" fill="${o.fill || 'none'}" stroke="${o.stroke || 'currentColor'}" stroke-width="${o.sw || 2}"` +
    ` stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}` +
    `${o.opacity != null ? ` opacity="${o.opacity}"` : ''}/>`;
  const ARR = (x1, y1, x2, y2, o = {}) => {
    const ang = Math.atan2(y2 - y1, x2 - x1), len = o.len || 7;
    const ax = x2 - Math.cos(ang) * len, ay = y2 - Math.sin(ang) * len;
    const px = Math.cos(ang + Math.PI / 2) * (o.w || 4), py = Math.sin(ang + Math.PI / 2) * (o.w || 4);
    return L(x1, y1, x2, y2, o) +
      `<polygon points="${x2},${y2} ${ax + px},${ay + py} ${ax - px},${ay - py}" fill="${o.stroke || 'currentColor'}" opacity="${o.opacity == null ? 1 : o.opacity}"/>`;
  };
  const S = (inner, h, w = 640) =>
    `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img">${inner}</svg>`;
  const AX = (x, y, w, h, xt, yt) =>
    L(x, y + h, x + w, y + h, { stroke: MUT, opacity: .55, sw: 1 }) +
    L(x, y, x, y + h, { stroke: MUT, opacity: .55, sw: 1 }) +
    (xt ? T(x + w, y + h + 16, xt, { size: 10, fill: MUT, anchor: 'end' }) : '') +
    (yt ? T(x - 6, y + 8, yt, { size: 10, fill: MUT, anchor: 'end' }) : '');

  const pct = v => Math.round(v * 100) + '%';
  const F = {};

  /* ---------- 六边形 ---------- */
  function hex(cx, cy, r) {
    // 顶点从左上开始顺时针：sin, cos, cot, csc, sec, tan
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = -2 * Math.PI / 3 + i * Math.PI / 3;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
  }

  function drawHex(cx, cy, r, size) {
    const p = hex(cx, cy, r);
    const names = ['sin', 'cos', 'cot', 'csc', 'sec', 'tan'];
    const cols = [C2, C4, C4, C4, C2, C2];
    const offs = [[0, -1.6], [0, -1.6], [1.4, 0.45], [1.25, 1.45], [-1.25, 1.45], [-1.45, 0.45]];
    let s = '';
    s += `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${PANEL}" fill-opacity="0.5" stroke="${LINE}" stroke-width="1.6"/>`;
    // 中心 1
    s += C(cx, cy, r * 0.2, { fill: C1, opacity: .12 }) + C(cx, cy, r * 0.2, { fill: 'none', stroke: C1, sw: 1.5 });
    s += T(cx, cy + size * 0.35, '1', { size: size * 1.1, anchor: 'middle', fill: C1, weight: 800 });
    // 左正右负
    s += T(cx - r * 0.32, cy + size * 0.35, '+', { size: size, anchor: 'middle', fill: C2, weight: 800 });
    s += T(cx + r * 0.32, cy + size * 0.35, '−', { size: size, anchor: 'middle', fill: C4, weight: 800 });
    p.forEach((q, i) => {
      const name = names[i];
      const [dx, dy] = offs[i];
      const tx = q[0] + dx * size;
      const ty = q[1] + dy * size;
      const anchor = dx > 0 ? 'start' : dx < 0 ? 'end' : 'middle';
      s += `<circle cx="${q[0]}" cy="${q[1]}" r="${size * 0.28}" fill="${cols[i]}" opacity="0.9"/>`;
      s += T(tx, ty + size * 0.35, name, { size, anchor, fill: cols[i], weight: 700, italic: true });
    });
    return s;
  }

  /* 首页 hero：积分方法选择 + 六边形记法 */
  F['fig-hero-math'] = () => {
    let s = '';
    // 左侧：方法选择
    s += R(12, 18, 300, 300, { rx: 14, fill: PANEL, stroke: LINE });
    s += T(30, 44, '积分方法怎么选', { size: 11, weight: 700, fill: INK });
    const box = (x, y, w, h, txt, col) =>
      R(x, y, w, h, { rx: 8, fill: col, opacity: .1, stroke: col, sw: 1.4 }) +
      T(x + w / 2, y + h / 2 + 4, txt, { size: 9.6, anchor: 'middle', fill: INK, weight: 700 });
    s += box(40, 62, 240, 28, '先看被积函数', C1);
    const branches = [
      [20, '复合 / 根式', '凑微分', '第二类换元', C2],
      [110, '两类函数相乘', '分部积分', '表格法秒杀', C3],
      [255, '分式 / 三角有理式', '裂项 / 配方', '万能公式', C5]
    ];
    // 用两行三格排：复合、乘积、分式
    const cols = [C2, C3, C5];
    const xs = [26, 122, 218];
    const labels = [
      ['复合 / 根式', '凑微分', '第二类换元'],
      ['两类相乘', '分部积分', '表格法'],
      ['分式', '裂项', '万能公式']
    ];
    labels.forEach(([a, b, c], i) => {
      s += ARR(160, 90, xs[i] + 38, 108, { stroke: cols[i], opacity: .7, len: 6 });
      s += box(xs[i], 108, 76, 26, a, cols[i]);
      s += box(xs[i], 150, 76, 26, b, cols[i]);
      s += box(xs[i], 192, 76, 26, c, cols[i]);
    });
    s += ARR(160, 218, 160, 252, { stroke: MUT, opacity: .7 });
    s += box(40, 254, 240, 28, '基本积分表（18 条）', C1);
    s += T(160, 304, '所有方法最后都回到积分表', { size: 9.6, anchor: 'middle', fill: MUT });

    // 右侧：六边形
    s += T(470, 42, '三角函数六边形', { size: 11, weight: 700, fill: INK, anchor: 'middle' });
    s += drawHex(470, 168, 96, 13);
    s += T(470, 302, '左正右负 · 六边形记 16 条公式', { size: 9.6, anchor: 'middle', fill: MUT });
    return S(s, 332);
  };

  /* 六边形详解 */
  F['fig-hexagon'] = () => {
    let s = '';
    s += T(320, 26, '三角函数六边形：一圈记 16 条公式', { size: 12, weight: 700, fill: INK, anchor: 'middle' });
    s += drawHex(320, 152, 100, 15);
    s += T(320, 286, '01 左右互换：sin ↔ cos（左正右负）', { size: 10.5, anchor: 'middle', fill: C3 });
    s += T(320, 308, '02 往下平方：tan → sec²，cot → −csc²', { size: 10.5, anchor: 'middle', fill: C3 });
    s += T(320, 330, '03 自己乘上面：sec → sec·tan，csc → −csc·cot', { size: 10.5, anchor: 'middle', fill: C3 });
    s += T(320, 352, '04 自己加上面取 ln：sec+tan，csc+cot', { size: 10.5, anchor: 'middle', fill: C3 });
    return S(s, 368);
  };

  /* 课程地图：按 course-data 动态生成 */
  F['fig-course-map'] = () => {
    const C0 = window.ML15_COURSE || { modules: [], episodes: [] };
    const eps = C0.episodes || [];
    const mods = C0.modules || [];
    const PAL = { m0: '#2563eb', m1: '#7c3aed', m2: '#0ea5e9', m3: '#16a34a', m4: '#d97706' };
    const DEF = ['#2563eb', '#0ea66b', '#f59e0b', '#ef4444', '#8b5cf6', '#0d9488'];
    const groups = [];
    mods.forEach((m, i) => {
      const list = eps.filter(e => e.module === m.id);
      if (list.length) groups.push({ name: m.name, col: PAL[m.id] || DEF[i % 6], list });
    });
    if (!groups.length && eps.length) groups.push({ name: '全部', col: DEF[0], list: eps });
    const n = Math.max(1, eps.length);
    const x0 = n === 1 ? 320 : 40, y = 166;
    const step = n <= 1 ? 0 : Math.min(150, Math.floor(560 / (n - 1)));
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
      const fs = n > 30 ? 9 : 10.5;
      const maxc = Math.max(2, Math.floor((w - 8) / fs));
      s += T((xa + xb) / 2, 126, g.name.slice(0, maxc), { size: fs, weight: 700, fill: g.col, anchor: 'middle' });
    });
    if (eps.length) s += L(x0 - 24, y, x0 + (n - 1) * step + 26, y, { stroke: LINE, sw: 3 });
    const r = n > 30 ? 7 : n > 18 ? 10 : 12.5;
    eps.forEach((e, i) => {
      const x = x0 + i * step;
      const g = groups.find(g => g.list.includes(e));
      const col = g ? g.col : DEF[0];
      s += C(x, y, r, { fill: PANEL, stroke: col, sw: 2 });
      s += T(x, y + 3.4, String(e.no).padStart(2, '0'), { size: n > 30 ? 6.5 : 9.5, weight: 700, fill: col, anchor: 'middle', mono: true });
      if (n <= 26 && step >= 32) {
        const label = String(e.short || e.title || '').slice(0, 6);
        s += T(x, y + 30, label, { size: n > 18 ? 7.2 : 8.6, fill: SUB, anchor: 'middle' });
      }
    });
    const totalMin = Math.floor(eps.reduce((a, e) => a + (e.duration || 0), 0) / 60);
    const h = Math.floor(totalMin / 60), m = totalMin % 60;
    s += T(320, 58, `${eps.length} 讲 · ${groups.length} 个模块 · ${h ? h + ' 小时 ' + m + ' 分' : m + ' 分钟'}`, { size: 13, fill: INK, weight: 700, anchor: 'middle' });
    s += T(320, 80, '按讲解顺序排列：极限 → 求导 → 中值定理 → 积分', { size: 10.5, fill: MUT, anchor: 'middle' });
    s += T(320, 268, '圆圈里的数字是分集编号，颜色对应所属模块', { size: 9.5, fill: MUT, anchor: 'middle' });
    return S(s, 284);
  };

  /* 学习记录时间轴 */
  F['fig-log-timeline'] = (el) => {
    const eps = (el && el.__eps) || [];
    const mods = ['#2563eb', '#2563eb', '#7c3aed', '#7c3aed', '#0ea5e9', '#0ea5e9', '#16a34a', '#d97706'];
    let s = '';
    if (!eps.length) { s = T(20, 40, '暂无数据', { size: 11, fill: MUT }); return S(s, 80); }
    const max = Math.max(...eps.map(e => e.duration));
    s += L(40, 210, 616, 210, { stroke: LINE });
    eps.forEach((e, i) => {
      const x = 64 + i * 74, h = (e.duration / max) * 140;
      const c = mods[i] || C1;
      s += R(x - 19, 210 - h, 38, h, { rx: 5, fill: c, opacity: .55 });
      s += T(x, 210 - h - 6, Math.round(e.duration / 60) + ' 分', { size: 9, fill: MUT, anchor: 'middle' });
      s += T(x, 230, 'EP' + String(e.no).padStart(2, '0'), { size: 9.5, fill: SUB, anchor: 'middle', weight: 700 });
    });
    const totalMin = Math.round(eps.reduce((a, e) => a + (e.duration || 0), 0) / 60);
    s += T(40, 258, `每讲时长（分钟）；8 讲合计约 ${totalMin} 分钟。柱越高，这一讲越「重」。`, { size: 10, fill: MUT });
    return S(s, 276);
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
