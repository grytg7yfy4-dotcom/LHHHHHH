/* ============================================================================
 *  页面逻辑：读取 data/*.js 的数据 → 渲染计划与笔记
 *  （进度看板已撤掉；本文件不再存任何勾选状态）
 * ========================================================================== */
(function () {
  'use strict';

  var PLAN = window.PLAN_DATA || { meta: {}, weeks: [] };
  var NOTES = (window.NOTES_DATA || { notes: [] }).notes || [];

  var $ = function (sel) { return document.querySelector(sel); };
  var esc = function (s) { return MD.esc(s); };

  /* ------------------------------------------------------------ 计划 */

  function weekHead(w) {
    return '<div class="whead">' +
      '<span class="badge">' + esc(w.label) + '</span>' +
      '<span class="wtitle">' + esc(w.title) + '</span>' +
      '<span class="wrange">' + esc(w.range) + '</span>' +
      '<span class="caret">▶</span>' +
    '</div>';
  }

  function weekBody(w) {
    return '<div class="wbody">' +
      (w.learn && w.learn !== '—' ? '<div class="pit">要学：' + esc(w.learn) + '</div>' : '') +
      '<div class="accept"><b>验收</b><div>' + esc(w.acceptance) + '</div></div>' +
      (w.tasks && w.tasks.length
        ? '<div class="tasks">' + w.tasks.map(function (t) {
            return '<div class="task"><span>' + esc(t.text) + '</span></div>';
          }).join('') + '</div>'
        : '') +
      (w.pitfalls && w.pitfalls.length
        ? '<div class="pit">常见坑：<ul>' + w.pitfalls.map(function (p) {
            return '<li>' + esc(p) + '</li>';
          }).join('') + '</ul></div>'
        : '') +
    '</div>';
  }

  function renderWeeks() {
    var weeks = PLAN.weeks || [];
    if (!weeks.length) {
      $('#weeks').innerHTML = '<p class="hint">还没有计划数据。</p>';
      return;
    }
    $('#weeks').innerHTML = weeks.map(function (w) {
      return '<div class="week card" data-week="' + esc(w.id) + '">' + weekHead(w) + weekBody(w) + '</div>';
    }).join('');
  }

  /* ------------------------------------------------------------ 笔记 */

  var noteQuery = '';
  var noteCat = '';

  function renderNoteFilters() {
    var cats = [];
    NOTES.forEach(function (n) { if (cats.indexOf(n.category) < 0) cats.push(n.category); });
    $('#note-cat').innerHTML = '<option value="">全部分类</option>' +
      cats.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '</option>'; }).join('');
  }

  function renderNotes() {
    var q = noteQuery.trim().toLowerCase();
    var list = NOTES.filter(function (n) {
      if (noteCat && n.category !== noteCat) return false;
      if (!q) return true;
      return (n.title + ' ' + n.content + ' ' + (n.tags || []).join(' ')).toLowerCase().indexOf(q) > -1;
    }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });

    if (!list.length) {
      $('#notes').innerHTML = '<p class="hint">没有匹配的笔记。</p>';
      $('#note-count').textContent = '';
      return;
    }

    var html = '';
    var month = '';
    list.forEach(function (n) {
      var m = String(n.date).slice(0, 7);
      if (m !== month) {
        month = m;
        html += '<div class="month">' + esc(m.replace('-', ' 年 ')) + ' 月</div>';
      }
      html += '<div class="note card tight" data-note="' + esc(n.id) + '">' +
        '<div class="nhead">' +
          '<h3>' + esc(n.title) + '</h3>' +
          '<span class="date">' + esc(n.date) + '</span>' +
          '<span class="cat">' + esc(n.category) + '</span>' +
        '</div>' +
        '<button class="more">展开阅读</button>' +
        '<div class="body md">' + MD.render(n.content) + '</div>' +
        (n.tags && n.tags.length
          ? '<div class="tags">' + n.tags.map(function (t) {
              return '<span class="tag">#' + esc(t) + '</span>';
            }).join('') + '</div>'
          : '') +
      '</div>';
    });
    $('#notes').innerHTML = html;
    $('#note-count').textContent = '共 ' + list.length + ' 篇';
  }

  /* ------------------------------------------------------------ 路由 */

  var VIEWS = ['plan', 'notes', 'about'];

  function route() {
    var h = (location.hash || '#/').replace('#/', '').replace('#', '') || 'plan';
    if (VIEWS.indexOf(h) < 0) h = 'plan';
    VIEWS.forEach(function (v) {
      var el = document.getElementById('view-' + v);
      if (el) el.classList.toggle('hidden', v !== h);
    });
    document.querySelectorAll('nav.tabs a').forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('data-view') === h);
    });
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------ 事件 */

  document.addEventListener('click', function (e) {
    var head = e.target.closest('.whead');
    if (head) {
      head.parentElement.classList.toggle('open');
      return;
    }
    var more = e.target.closest('.note .more');
    if (more) {
      var note = more.parentElement;
      note.classList.toggle('open');
      more.textContent = note.classList.contains('open') ? '收起' : '展开阅读';
    }
  });

  window.addEventListener('hashchange', route);

  document.addEventListener('DOMContentLoaded', function () {
    renderWeeks();
    renderNoteFilters();
    renderNotes();
    route();

    $('#note-q').addEventListener('input', function (e) {
      noteQuery = e.target.value;
      renderNotes();
    });
    $('#note-cat').addEventListener('change', function (e) {
      noteCat = e.target.value;
      renderNotes();
    });
  });
})();
