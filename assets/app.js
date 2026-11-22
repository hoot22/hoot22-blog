/* ============================================================
 * app.js —— 全站脚本（无依赖）
 * 1. 深浅色切换（记住选择）
 * 2. 导航高亮
 * 3. 阅读进度条（只在文章页显示）
 * 4. 页脚年份
 * ============================================================ */
(function () {
  'use strict';

  /* ---------- 深浅色 ---------- */
  var THEME_KEY = 'blog-theme';
  var saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark') document.documentElement.dataset.theme = 'dark';

  var btn = document.getElementById('theme');
  if (btn) {
    btn.addEventListener('click', function () {
      var dark = document.documentElement.dataset.theme === 'dark';
      if (dark) {
        delete document.documentElement.dataset.theme;
        localStorage.setItem(THEME_KEY, 'light');
      } else {
        document.documentElement.dataset.theme = 'dark';
        localStorage.setItem(THEME_KEY, 'dark');
      }
    });
  }

  /* ---------- 导航高亮 ----------
   * 每个页面在 <body data-page="home|archive|about"> 上标明自己是谁 */
  var page = document.body.dataset.page;
  if (page) {
    document.querySelectorAll('.nav a[data-nav]').forEach(function (a) {
      if (a.dataset.nav === page) a.classList.add('on');
    });
  }

  /* ---------- 阅读进度条 ---------- */
  var bar = document.getElementById('bar');
  if (bar) {
    var update = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = max > 0 ? (window.scrollY / max * 100) + '%' : '0';
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- 页脚年份 ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
