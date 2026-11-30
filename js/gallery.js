/* Architectural image viewer.
   Opens any image marked [data-full]. Zoom with the wheel, pinch, double-click
   or the + / − buttons; drag to pan; ← → to move between images; Esc to close.
   Drawings are shown on their own colours and never inverted. */
(function () {
  'use strict';

  var lb, stage, img, capEl, countEl, origLink, prevBtn, nextBtn, spin, fsBtn;
  var items = [], idx = 0, lastFocus = null;
  var nw = 1, nh = 1, s = 1, tx = 0, ty = 0, fit = 1, minS = 1, maxS = 4;
  var pointers = {}, pinch = null, drag = null, lastTap = 0, spinT = 0;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    lb = el('div', 'lb');
    lb.id = 'lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Image viewer');
    lb.innerHTML =
      '<div class="lb__bar">' +
        '<span class="lb__count" aria-live="polite"></span>' +
        '<span class="lb__hint">Scroll or pinch to zoom · drag to pan</span>' +
        '<div class="lb__tools">' +
          '<button type="button" data-a="out" aria-label="Zoom out" title="Zoom out (−)">−</button>' +
          '<button type="button" data-a="fit" aria-label="Fit to screen" title="Fit (0)">Fit</button>' +
          '<button type="button" data-a="in" aria-label="Zoom in" title="Zoom in (+)">+</button>' +
          '<span class="sep opt"></span>' +
          '<button type="button" class="opt" data-a="fs" aria-label="Full screen" title="Full screen">Full screen</button>' +
          '<a class="opt" data-a="orig" target="_blank" rel="noopener" title="Open the original file">Original</a>' +
          '<span class="sep"></span>' +
          '<button type="button" data-a="close" aria-label="Close viewer" title="Close (Esc)">Close ✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="lb__stage">' +
        '<img class="lb__img" alt="" draggable="false">' +
        '<div class="lb__spin" hidden>Loading</div>' +
        '<button type="button" class="lb__nav lb__prev" data-a="prev" aria-label="Previous image">←</button>' +
        '<button type="button" class="lb__nav lb__next" data-a="next" aria-label="Next image">→</button>' +
      '</div>' +
      '<div class="lb__cap"></div>';
    document.body.appendChild(lb);
    stage = lb.querySelector('.lb__stage');
    img = lb.querySelector('.lb__img');
    capEl = lb.querySelector('.lb__cap');
    countEl = lb.querySelector('.lb__count');
    origLink = lb.querySelector('[data-a="orig"]');
    prevBtn = lb.querySelector('.lb__prev');
    nextBtn = lb.querySelector('.lb__next');
    spin = lb.querySelector('.lb__spin');
    fsBtn = lb.querySelector('[data-a="fs"]');

    lb.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'orig') return;
      e.preventDefault();
      if (a === 'close') close();
      else if (a === 'prev') go(-1);
      else if (a === 'next') go(1);
      else if (a === 'in') zoomAt(s * 1.6, stage.clientWidth / 2, stage.clientHeight / 2, true);
      else if (a === 'out') zoomAt(s / 1.6, stage.clientWidth / 2, stage.clientHeight / 2, true);
      else if (a === 'fit') reset(true);
      else if (a === 'fs') toggleFs();
    });
    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    stage.addEventListener('dblclick', function (e) { if (e.target.closest('.lb__nav')) return; toggleZoom(e.offsetX, e.offsetY, e); });
    img.addEventListener('load', function () { spin.hidden = true; });
    img.addEventListener('error', function () { spin.hidden = true; });
    window.addEventListener('resize', function () { if (!lb.hidden) reset(false); });
    document.addEventListener('keydown', onKey);
    if (!(document.fullscreenEnabled || document.webkitFullscreenEnabled)) fsBtn.hidden = true;
  }

  /* ── geometry ── */
  function apply(anim) {
    img.classList.toggle('is-anim', !!anim);
    img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')';
    stage.style.cursor = s > fit * 1.01 ? '' : 'default';
  }
  function clamp() {
    var sw = stage.clientWidth, sh = stage.clientHeight, w = nw * s, h = nh * s;
    tx = w <= sw ? (sw - w) / 2 : Math.min(0, Math.max(sw - w, tx));
    ty = h <= sh ? (sh - h) / 2 : Math.min(0, Math.max(sh - h, ty));
  }
  function reset(anim) {
    var sw = stage.clientWidth, sh = stage.clientHeight;
    fit = Math.min(sw / nw, sh / nh, 2);
    minS = fit; maxS = Math.max(fit * 6, 4);
    s = fit; clamp(); apply(anim);
  }
  function zoomAt(ns, px, py, anim) {
    ns = Math.max(minS, Math.min(maxS, ns));
    var ix = (px - tx) / s, iy = (py - ty) / s;
    s = ns; tx = px - ix * s; ty = py - iy * s;
    clamp(); apply(anim);
  }
  function toggleZoom(px, py, e) {
    if (e) e.preventDefault();
    if (s > fit * 1.05) reset(true);
    else zoomAt(Math.max(fit * 2.5, Math.min(1, maxS)), px, py, true);
  }

  /* ── input ── */
  function onWheel(e) {
    e.preventDefault();
    var r = stage.getBoundingClientRect();
    var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
    zoomAt(s * Math.exp(-d * 0.0016), e.clientX - r.left, e.clientY - r.top, false);
  }
  function onDown(e) {
    if (e.target.closest('.lb__nav')) return;
    stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      var a = pointers[ids[0]], b = pointers[ids[1]];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: s };
      drag = null;
    } else if (ids.length === 1) {
      drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty, moved: false, t: Date.now() };
      stage.classList.add('is-drag');
    }
  }
  function onMove(e) {
    if (!pointers[e.pointerId]) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers), r = stage.getBoundingClientRect();
    if (pinch && ids.length >= 2) {
      var a = pointers[ids[0]], b = pointers[ids[1]];
      var d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt(pinch.s * d / pinch.d, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, false);
    } else if (drag) {
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      if (s > fit * 1.01) { tx = drag.tx + dx; ty = drag.ty + dy; clamp(); apply(false); }
    }
  }
  function onUp(e) {
    var p = pointers[e.pointerId];
    delete pointers[e.pointerId];
    if (Object.keys(pointers).length < 2) pinch = null;
    stage.classList.remove('is-drag');
    if (drag && p) {
      var dx = p.x - drag.x, dt = Date.now() - drag.t;
      if (s <= fit * 1.01 && Math.abs(dx) > 60 && dt < 700) go(dx < 0 ? 1 : -1);
      else if (!drag.moved && e.pointerType === 'touch') {
        var now = Date.now(), r = stage.getBoundingClientRect();
        if (now - lastTap < 320) { toggleZoom(p.x - r.left, p.y - r.top); lastTap = 0; } else lastTap = now;
      }
    }
    drag = null;
  }
  function onKey(e) {
    if (!lb || lb.hidden) return;
    var k = e.key, cx = stage.clientWidth / 2, cy = stage.clientHeight / 2, zoomed = s > fit * 1.01;
    if (k === 'Escape') { e.preventDefault(); close(); }
    else if (k === 'ArrowRight') { e.preventDefault(); if (zoomed) { tx -= 80; clamp(); apply(true); } else go(1); }
    else if (k === 'ArrowLeft') { e.preventDefault(); if (zoomed) { tx += 80; clamp(); apply(true); } else go(-1); }
    else if (k === 'ArrowUp' && zoomed) { e.preventDefault(); ty += 80; clamp(); apply(true); }
    else if (k === 'ArrowDown' && zoomed) { e.preventDefault(); ty -= 80; clamp(); apply(true); }
    else if (k === '+' || k === '=') { e.preventDefault(); zoomAt(s * 1.6, cx, cy, true); }
    else if (k === '-' || k === '_') { e.preventDefault(); zoomAt(s / 1.6, cx, cy, true); }
    else if (k === '0') { e.preventDefault(); reset(true); }
    else if (k === 'Tab') trap(e);
  }
  function trap(e) {
    var f = [].filter.call(lb.querySelectorAll('button, a[href]'), function (n) { return !n.hidden && n.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function toggleFs() {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        var p = (lb.requestFullscreen || lb.webkitRequestFullscreen).call(lb);
        if (p && p.catch) p.catch(function () { fsBtn.hidden = true; });
      }
    } catch (err) { fsBtn.hidden = true; }
  }

  /* ── show ── */
  function show(i) {
    idx = (i + items.length) % items.length;
    var it = items[idx];
    nw = it.w || 1600; nh = it.h || 1000;
    spin.hidden = true;
    clearTimeout(spinT); spinT = setTimeout(function () { if (!img.complete) spin.hidden = false; }, 300);
    img.removeAttribute('src');
    img.style.width = nw + 'px'; img.style.height = nh + 'px';
    img.alt = it.alt || '';
    reset(false);
    if (it.md && it.md !== it.full) {
      var pre = new Image();
      img.src = it.md;
      pre.onload = function () { if (items[idx] === it) img.src = it.full; };
      pre.src = it.full;
    } else img.src = it.full;
    if (!it.w) img.onload = function () { nw = img.naturalWidth; nh = img.naturalHeight; img.style.width = nw + 'px'; img.style.height = nh + 'px'; reset(false); img.onload = null; spin.hidden = true; };
    countEl.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
    capEl.innerHTML = '';
    if (it.n) capEl.appendChild(el('b', null, it.n));
    if (it.cap) { var t = el('span'); t.textContent = it.cap; capEl.appendChild(t); }
    if (it.scale) { var sc = el('span'); sc.textContent = it.scale; capEl.appendChild(sc); }
    origLink.href = it.full;
    var many = items.length > 1;
    prevBtn.hidden = nextBtn.hidden = !many;
  }
  function go(d) { if (items.length > 1) show(idx + d); }
  function open(i) {
    if (!lb) build();
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    show(i);
    lb.querySelector('[data-a="close"]').focus();
  }
  function close() {
    if (document.fullscreenElement) { try { document.exitFullscreen(); } catch (e) {} }
    lb.hidden = true;
    document.documentElement.style.overflow = '';
    img.removeAttribute('src');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ── wire up a rendered page ── */
  function bind(root) {
    var nodes = [].slice.call(root.querySelectorAll('img[data-full]'));
    items = nodes.map(function (n, i) {
      n.setAttribute('tabindex', '0');
      n.setAttribute('role', 'button');
      var label = n.getAttribute('data-cap') || n.alt || 'image';
      n.setAttribute('aria-label', 'Open larger: ' + label);
      n.onclick = function () { open(i); };
      n.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } };
      return {
        full: n.getAttribute('data-full'), md: n.getAttribute('data-md') || '',
        w: +n.getAttribute('data-w') || 0, h: +n.getAttribute('data-h') || 0,
        cap: n.getAttribute('data-cap') || '', n: n.getAttribute('data-n') || '',
        scale: n.getAttribute('data-scale') || '', alt: n.alt || ''
      };
    });
  }

  window.Gallery = { bind: bind, open: open, close: close };
})();
