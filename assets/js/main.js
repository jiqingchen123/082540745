/* ============================================================
   《数据可视化》课程网站骨架 · 原生交互（无外部依赖）
   功能：
   1. 当前章节导航高亮（依据 <body data-page="...">）
   2. 图表图片点击放大（lightbox），支持 Esc / 点击遮罩关闭
   3. 回到顶部按钮（滚动出现，平滑回顶）
   4. 页内锚点平滑滚动
   5. 页脚年份自动更新
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. 当前章节导航高亮 ---------- */
  var page = document.body.getAttribute('data-page');
  if (page) {
    var navLinks = document.querySelectorAll('.site-nav a[data-nav]');
    for (var i = 0; i < navLinks.length; i++) {
      if (navLinks[i].getAttribute('data-nav') === page) {
        navLinks[i].classList.add('active');
        navLinks[i].setAttribute('aria-current', 'page');
      }
    }
  }

  /* ---------- 2. 图片点击放大 Lightbox ---------- */
  var overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', '图表大图预览');
  overlay.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="关闭大图">&times;</button>' +
    '<figure class="lightbox-figure">' +
    '<img alt="">' +
    '<figcaption></figcaption>' +
    '</figure>';
  document.body.appendChild(overlay);

  var lbImg = overlay.querySelector('img');
  var lbCaption = overlay.querySelector('figcaption');

  function openLightbox(src, alt, caption) {
    lbImg.src = src;
    lbImg.alt = alt || '图表大图';
    lbCaption.textContent = caption || '';
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay || e.target.classList.contains('lightbox-close')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('show')) {
      closeLightbox();
    }
  });

  // 事件委托：点击任意 .chart-img 打开大图（加载失败的占位图不会触发）
  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var img = target.closest('.chart-img');
    if (!img || img.classList.contains('img-missing')) return;
    if (!img.naturalWidth) return; // 图片尚未加载成功时不弹灯箱
    var figure = img.closest('figure');
    var caption = figure ? figure.querySelector('.chart-caption') : null;
    openLightbox(img.src, img.alt, caption ? caption.textContent.trim() : '');
  });

  /* ---------- 3. 回到顶部 ---------- */
  var backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.id = 'backToTop';
  backBtn.setAttribute('aria-label', '回到顶部');
  backBtn.textContent = '↑';
  document.body.appendChild(backBtn);

  function toggleBackBtn() {
    if (window.scrollY > 320) {
      backBtn.classList.add('show');
    } else {
      backBtn.classList.remove('show');
    }
  }
  window.addEventListener('scroll', toggleBackBtn, { passive: true });
  toggleBackBtn();

  backBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 4. 页内锚点平滑滚动 ---------- */
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  for (var j = 0; j < anchorLinks.length; j++) {
    anchorLinks[j].addEventListener('click', function (e) {
      var id = this.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* ---------- 5. 页脚年份 ---------- */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
