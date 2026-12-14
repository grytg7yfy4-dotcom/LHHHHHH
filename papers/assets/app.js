/* ============================================================================
 *  论文精读 · 渲染器（纯静态，无依赖）
 *  页面类型：data-page="index" | "paper" | "cheatsheet"
 *  数据：data/papers.js（论文索引）、data/paper-<id>.js（单篇内容）
 * ========================================================================== */
(function () {
  'use strict';

  var body = document.body;
  var page = body.dataset.page;
  var root = document.documentElement;

  /* ---------------------------------------------------------------- 工具 */
  function h(tag, attrs) {
    var e = document.createElement(tag);
    var kids = Array.prototype.slice.call(arguments, 2);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') e.className = v;
        else if (k === 'html') e.innerHTML = v;
        else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v);
      });
    }
    function add(items) {
      items.forEach(function (kid) {
        if (kid === null || kid === undefined || kid === false) return;
        if (Array.isArray(kid)) return add(kid);
        e.appendChild(kid.nodeType ? kid : document.createTextNode(String(kid)));
      });
    }
    add(kids);
    return e;
  }

  function svg(markup) {
    var d = document.createElement('div');
    d.innerHTML = markup.trim();
    return d.firstElementChild;
  }

  var THEME_KEY = 'papers.theme';
  function boot() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved) root.setAttribute('data-theme', saved);
    else if (window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches) {
      root.setAttribute('data-theme', 'dark');
    }
  }
  boot();

  /* ------------------------------------------------------------- 顶栏 */
  var SERIES = window.PAPERS_INDEX.meta;

  function topbar(active) {
    var links = (SERIES.nav || []).map(function (n) {
      var cls = n[0] === 'home' ? 'hide-m' : (n[0] === active ? 'on' : null);
      return h('a', { href: n[2], class: cls }, n[1]);
    });
    var themeBtn = h('button', {
      class: 'iconbtn', title: '切换深浅色', 'aria-label': '切换深浅色',
      onclick: function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
        themeBtn.textContent = next === 'dark' ? '☾' : '☀';
      }
    }, root.getAttribute('data-theme') === 'dark' ? '☾' : '☀');

    return h('header', { class: 'topbar' },
      h('div', { class: 'inner' },
        h('a', { class: 'brand', href: 'index.html' },
          h('span', { class: 'logo', html: SERIES.logo || '论' }),
          h('span', null, SERIES.short || '论文精读',
            h('small', null, ' ' + (SERIES.sub || '逐段精读笔记')))),
        h('nav', { class: 'topnav' }, links, themeBtn)
      )
    );
  }

  /* --------------------------------------------------------- 阅读进度条 */
  function readbar() {
    var bar = h('div', { class: 'readbar' });
    document.body.appendChild(bar);
    function upd() {
      var st = document.scrollingElement;
      var p = st.scrollTop / Math.max(1, st.scrollHeight - st.clientHeight);
      bar.style.width = Math.min(100, Math.max(0, p * 100)) + '%';
    }
    addEventListener('scroll', upd, { passive: true });
    addEventListener('resize', upd);
    upd();
  }

  /* ------------------------------------------------------------ 回到顶部 */
  function totop() {
    var b = h('button', {
      class: 'totop', title: '回到顶部', 'aria-label': '回到顶部',
      onclick: function () { scrollTo({ top: 0, behavior: 'smooth' }); }
    }, '↑');
    document.body.appendChild(b);
    addEventListener('scroll', function () {
      b.classList.toggle('show', scrollY > 600);
    }, { passive: true });
  }

  function footer() {
    return h('footer', { class: 'site' },
      h('div', { class: 'inner' },
        h('span', null, SERIES.title + ' · ' + (SERIES.owner || '廖恒')),
        h('span', { html: SERIES.footerNote || '' }),
        h('span', null,
          h('a', { href: SERIES.home || '../' }, '回主页'), ' · ',
          h('a', { href: SERIES.repo || '#', target: '_blank', rel: 'noopener' }, '仓库'))
      )
    );
  }

  /* --------------------------------------------------------------- 首页 */
  function renderIndex() {
    var idx = window.PAPERS_INDEX;
    var done = idx.papers.filter(function (p) { return p.status === 'done'; }).length;

    var stats = h('div', { class: 'stats' },
      [['精读完成', done + ' / ' + idx.papers.length],
       ['覆盖论文', String(idx.papers.length)],
       ['知识卡片', String(idx.papers.reduce(function (s, p) { return s + (p.cards || 0); }, 0))],
       ['自测题', String(idx.papers.reduce(function (s, p) { return s + (p.quiz || 0); }, 0))]
      ].map(function (s) {
        return h('div', { class: 'stat' }, h('b', null, s[1]), h('span', null, s[0]));
      })
    );

    var hero = h('section', { class: 'hero' },
      h('div', { class: 'hero-grid solo' },
        h('div', null,
          h('span', { class: 'kicker', html: idx.meta.kicker }),
          h('h1', { html: idx.hero.title }),
          h('p', { class: 'lead', html: idx.hero.lead }),
          h('div', { class: 'hero-meta' },
            idx.hero.pills.map(function (p) { return h('span', { class: 'pill', html: p }); })),
          h('div', { class: 'hero-actions' },
            h('a', { class: 'btn primary', href: idx.papers[0].pages }, '从 Transformer 开始 →'),
            h('a', { class: 'btn', href: 'cheatsheet.html' }, '公式速查表'),
            h('a', { class: 'btn ghost', href: idx.meta.seasonUrl, target: '_blank', rel: 'noopener' }, '视频原片 ↗'))
        )
      ),
      stats
    );

    var grid = h('div', { class: 'epgrid' },
      idx.papers.map(function (p) {
        return h('a', { class: 'epcard' + (p.status === 'done' ? ' is-done' : ''), href: p.pages, style: '--mc:' + (p.color || '#0d9488') },
          h('div', { class: 'row1' },
            h('span', { class: 'num', html: p.tag }),
            h('span', { class: 'dur' }, p.year + ' · ' + p.venue)),
          h('h4', null, p.title),
          h('p', null, p.oneLiner),
          h('div', { class: 'foot' },
            (p.tags || []).map(function (t) { return h('span', { class: 'chip' }, t); }),
            h('span', { class: 'done-dot' }, '已精读'))
        );
      })
    );

    var howto = h('section', { style: 'margin-top:34px' },
      h('div', { class: 'sec-head' }, h('h2', null, '这个模块怎么用'), h('p', null, '加一篇论文 = 加一个 data 文件')),
      h('div', { class: 'callout note' },
        h('span', { class: 'ic' }, '◈'),
        h('div', { html: idx.howto }))
    );

    document.body.appendChild(topbar('index'));
    var wrap = h('main', { class: 'wrap' }, hero,
      h('section', null,
        h('div', { class: 'sec-head' },
          h('h2', null, h('span', { class: 'no' }, 'PAPERS'), '论文清单'),
          h('p', null, '共 ' + idx.papers.length + ' 篇，读完新的再往下加')),
        grid),
      howto,
      footer());
    document.body.appendChild(wrap);
    readbar(); totop();
  }

  /* ------------------------------------------------------------- 单篇论文 */
  function renderPaper() {
    var P = window.PAPER_DATA;
    root.style.setProperty('--mc', P.color || '#0d9488');
    var sections = P.cards.map(function (c, i) {
      return { id: c.id, no: c.no, h: c.h, sec: c.sec };
    });

    var head = h('section', { class: 'pagehead' },
      h('div', { class: 'crumbs' },
        h('a', { href: 'index.html' }, '论文库'), h('span', null, '/'),
        h('span', null, P.short)),
      h('h1', null, P.title),
      h('p', { class: 'sub', html: P.subtitle }),
      h('div', { class: 'meta-row' },
        h('span', { class: 'mchip2 mc', html: '<b>' + P.venue + '</b> · ' + P.year }),
        h('span', { class: 'mchip2', html: P.authors }),
        h('span', { class: 'mchip2', html: P.metaText || ('原文 <b>' + P.pages + '</b> 页 · <b>' + P.secs + '</b> 节') }),
        h('span', { class: 'mchip2', html: '视频 <b>' + P.videoDur + '</b>' }),
        h('a', { class: 'mchip2', href: P.videoUrl, target: '_blank', rel: 'noopener', html: '李沐精读 ↗' }),
        h('a', { class: 'mchip2', href: P.arxiv, target: '_blank', rel: 'noopener', html: P.linkText || 'arXiv ↗' })
      ),
      h('div', { class: 'chaps' },
        sections.slice(0, 4).map(function (s) {
          return h('a', { class: 'chap', href: '#' + s.id }, s.h);
        })
      )
    );

    var lead = h('div', { class: 'leadcard' },
      h('div', { class: 'lab' }, '一句话讲透'),
      h('p', { html: P.core }),
      h('ul', { class: 'takeaways' }, P.takeaways.map(function (t) { return h('li', { html: t }); }))
    );

    var cards = P.cards.map(function (c) {
      var kids = [
        h('h3', null, h('span', { class: 'idx' }, String(c.no).padStart(2, '0')), c.h),
        c.lead ? h('p', { class: 'lead', html: c.lead }) : null
      ];
      (c.paras || []).forEach(function (p) { kids.push(h('p', { html: p })); });
      if (c.formula) {
        kids.push(h('div', { class: 'formula' },
          h('div', { class: 'f', html: c.formula.f }),
          c.formula.n ? h('div', { class: 'n', html: c.formula.n }) : null));
      }
      if (c.list) kids.push(h('ul', null, c.list.map(function (li) { return h('li', { html: li }); })));
      if (c.fig) {
        kids.push(h('div', { class: 'figure' },
          svg(c.fig.svg),
          h('div', { class: 'cap', html: c.fig.cap })));
      }
      var tables = (c.table ? [c.table] : []).concat(c.tables || []);
      tables.forEach(function (tb) {
        kids.push(h('div', { class: 'tablewrap' },
          h('table', null,
            h('thead', null, h('tr', null, tb.head.map(function (t) { return h('th', { html: t }); }))),
            h('tbody', null, tb.rows.map(function (r) {
              return h('tr', null, r.map(function (t) { return h('td', { html: t }); }));
            })))));
      });
      if (c.callout) {
        kids.push(h('div', { class: 'callout ' + (c.callout.type || 'note') },
          h('span', { class: 'ic' }, { warn: '⚠', tip: '✦', note: '◈' }[c.callout.type || 'note']),
          h('div', { html: c.callout.t })));
      }
      return h('article', { class: 'concept', id: c.id, 'data-no': c.no }, kids);
    });

    var toc = h('aside', { class: 'toc' },
      h('div', { class: 't' }, '目录'),
      sections.map(function (s) {
        return h('a', { href: '#' + s.id, 'data-for': s.id }, s.h);
      }),
      h('div', { class: 'sep' }),
      h('a', { href: '#quiz' }, '→ 自测 ' + P.quiz.length + ' 题'),
      h('a', { href: 'cheatsheet.html' }, '→ 公式速查')
    );

    var quiz = h('section', { class: 'quiz', id: 'quiz' },
      h('div', { class: 'sec-head' }, h('h2', null, '自测 ' + P.quiz.length + ' 题'),
        h('p', null, '先自己答，再看答案')),
      P.quiz.map(function (q, i) {
        var qEl = h('div', { class: 'q' },
          h('div', { class: 'qh' }, h('span', { class: 'n' }, String(i + 1)), h('span', { html: q.q })),
          h('button', { class: 'reveal', onclick: function () { qEl.classList.add('open'); } }, '看答案'),
          h('div', { class: 'ans', html: q.a + (q.why ? '<span class="why">' + q.why + '</span>' : '') }));
        return qEl;
      })
    );

    var prevnext = h('div', { class: 'prevnext' },
      h('a', { href: 'index.html' }, h('div', { class: 'dir' }, '← 返回'), h('div', { class: 't' }, '论文库')),
      h('a', { class: 'next', href: 'cheatsheet.html' }, h('div', { class: 'dir' }, '下一篇 →'), h('div', { class: 't' }, '公式速查表'))
    );

    document.body.appendChild(topbar(P.id));
    document.body.appendChild(h('main', { class: 'wrap' },
      head,
      h('div', { class: 'doc' }, toc,
        h('div', { class: 'content' }, lead, cards, quiz, prevnext)),
      footer()));

    /* 目录高亮 */
    var links = {};
    document.querySelectorAll('.toc a[data-for]').forEach(function (a) { links[a.dataset.for] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('on'); });
          var a = links[e.target.id];
          if (a) a.classList.add('on');
        }
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    document.querySelectorAll('.concept').forEach(function (el) { io.observe(el); });

    readbar(); totop();
  }

  /* ------------------------------------------------------------- 速查表 */
  function renderCheat() {
    var C = window.CHEAT_DATA;
    root.style.setProperty('--mc', SERIES.color || '#0d9488');
    document.body.appendChild(topbar('cheatsheet'));
    var grid = h('div', { class: 'cheat-grid' },
      C.groups.map(function (g) {
        return h('div', { class: 'cheat-card' + (g.wide ? ' cheat-wide' : '') },
          h('h3', null, g.h),
          (g.formulas || []).map(function (f) {
            return h('div', { class: 'formula' },
              h('div', { class: 'f', html: f.f }),
              f.n ? h('div', { class: 'n', html: f.n }) : null);
          }),
          g.table ? h('div', { class: 'tablewrap' },
            h('table', null,
              h('thead', null, h('tr', null, g.table.head.map(function (t) { return h('th', { html: t }); }))),
              h('tbody', null, g.table.rows.map(function (r) {
                return h('tr', null, r.map(function (t) { return h('td', { html: t }); }));
              })))) : null,
          (g.bullets || []).length ? h('ul', null, g.bullets.map(function (b) { return h('li', { html: b }); })) : null
        );
      })
    );

    document.body.appendChild(h('main', { class: 'wrap' },
      h('section', { class: 'pagehead' },
        h('div', { class: 'crumbs' }, h('a', { href: 'index.html' }, '论文库'), h('span', null, '/'), h('span', null, '速查表')),
        h('h1', null, C.title),
        h('p', { class: 'sub', html: C.sub })),
      grid,
      footer()));
    readbar(); totop();
  }

  if (page === 'index') renderIndex();
  else if (page === 'paper') renderPaper();
  else if (page === 'cheatsheet') renderCheat();

  /* 内容由 JS 渲染，锚点要在渲染完之后再跳一次（关掉平滑滚动，截图和无头浏览器才稳） */
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) {
      root.style.scrollBehavior = 'auto';
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }
})();
