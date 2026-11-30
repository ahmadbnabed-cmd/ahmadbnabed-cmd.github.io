/* ═══════════════════════════════════════════════════════════════════════════
   Site engine. Reads data/portfolio.js and renders every page.
   You do not need to edit this file to change content.

   Two modes, same code:
   • pages  (default, GitHub Pages) — real files: about.html, projects/<id>.html …
   • single (window.SITE_MODE = 'single') — one page, views on #about, #<project-id> …
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var D = window.PORTFOLIO || {};
  var S = D.site || {}, A = D.about || {}, P = D.projects || [];
  var IM = window.IMAGE_META || {};
  var root = document.documentElement;
  var BASE = root.getAttribute('data-base') || '';
  var SINGLE = window.SITE_MODE === 'single';
  var app = document.getElementById('app');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var figN = 0, rvN = 0, io = null, chapIo = null;

  /* ── helpers ─────────────────────────────────────────────────────────── */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function arr(v) { return v == null ? [] : [].concat(v); }
  function paras(t) { return arr(t).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); }
  function url(p) { if (!p) return ''; return /^(https?:|data:|mailto:|tel:|#)/.test(p) ? p : BASE + p; }
  function link(view, id) {
    if (SINGLE) return '#' + (view === 'home' ? 'work' : view === 'project' ? id : view);
    if (view === 'home') return BASE || './';
    if (view === 'project') return BASE + 'projects/' + id + '.html';
    return BASE + view + '.html';
  }
  function rv(extra) { return 'rv' + (extra ? ' ' + extra : ''); }
  function telHref(p) { return 'tel:' + String(p).replace(/[^\d+]/g, ''); }

  /* ── images ──────────────────────────────────────────────────────────── */
  function imgTag(o, opt) {
    opt = opt || {};
    var m = IM[o.src] || {};
    var full = url(o.src), md = m.md ? url(m.md) : '';
    var a = ['src="' + esc(md || full) + '"'];
    if (md && m.w) a.push('srcset="' + esc(md) + ' ' + m.mdw + 'w, ' + esc(full) + ' ' + m.w + 'w"', 'sizes="' + esc(opt.sizes || '100vw') + '"');
    if (m.w) a.push('width="' + m.w + '" height="' + m.h + '"');
    a.push('alt="' + esc(o.alt || o.caption || '') + '"');
    a.push(opt.eager ? 'fetchpriority="high"' : 'loading="lazy"', 'decoding="async"');
    if (opt.zoom !== false) {
      a.push('data-full="' + esc(full) + '"');
      if (md) a.push('data-md="' + esc(md) + '"');
      if (m.w) a.push('data-w="' + m.w + '" data-h="' + m.h + '"');
      if (o.caption) a.push('data-cap="' + esc(o.caption) + '"');
      if (opt.n) a.push('data-n="' + esc(opt.n) + '"');
      if (o.scale) a.push('data-scale="' + esc(o.scale) + '"');
    }
    return '<img ' + a.join(' ') + '>';
  }
  var ZOOM = '<span class="zoom-ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M1 5V1h4M9 1h4v4M13 9v4H9M5 13H1V9" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></span>';
  function fig(o, opt) {
    opt = opt || {};
    if (!o || !o.src) return '';
    figN++;
    var n = 'FIG. ' + pad(figN);
    var mc = 'fig__m' + (opt.plate ? ' is-plate' : '') + (opt.plate && opt.blend === false ? ' no-blend' : '') + (opt.ratio ? ' has-r' : '');
    var st = opt.ratio ? ' style="--r:' + esc(opt.ratio) + '"' : '';
    var cap = '';
    if (opt.caption !== false && (o.caption || o.scale || o.credit)) {
      cap = '<figcaption class="cap"><span class="cap__n">' + n + '</span><span class="cap__t">' + esc(o.caption || '') +
        (o.credit ? ' <em>· ' + esc(o.credit) + '</em>' : '') + '</span>' +
        (o.scale ? '<span class="cap__s">' + esc(o.scale) + '</span>' : '') + '</figcaption>';
    }
    return '<figure class="fig' + (opt.noRv ? '' : ' ' + rv()) + '"><div class="' + mc + '"' + st + '>' + imgTag(o, { sizes: opt.sizes, n: n, eager: opt.eager }) + ZOOM + '</div>' + cap + '</figure>';
  }

  /* ── editorial blocks ────────────────────────────────────────────────── */
  function facts(rows, cls) {
    rows = arr(rows).filter(function (f) { return f && f[1]; });
    if (!rows.length) return '';
    return '<dl class="facts' + (cls ? ' ' + cls : '') + '">' + rows.map(function (f) { return '<dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd>'; }).join('') + '</dl>';
  }
  function itemsList(items, numbered, compact) {
    return '<ul class="items' + (numbered ? ' is-num' : '') + (compact ? ' is-compact' : '') + '">' + arr(items).map(function (it) {
      return '<li><div>' + (it.title ? '<strong>' + esc(it.title) + '</strong>' : '') + esc(it.text || '') + '</div></li>';
    }).join('') + '</ul>';
  }
  function legend(items) {
    if (!items || !items.length) return '';
    return '<ul class="legend">' + items.map(function (l) { return '<li><i style="background:' + esc(l.color) + '"></i>' + esc(l.label) + '</li>'; }).join('') + '</ul>';
  }
  var GAP = { stats: 1, steps: 1, flow: 1, quote: 1, split: 1, list: 1, table: 1, compare: 1, process: 1, key: 1 };
  function block(b, i) {
    var gap = i > 0 && GAP[b.type] ? ' blk--gap' : '';
    var cols = b.cols || 3;
    switch (b.type) {
      case 'image': {
        var size = b.size ? ' blk--' + b.size : '';
        var sz = b.size === 'full' ? '100vw' : b.size === 'medium' ? '(max-width:1024px) 100vw, 75vw' : b.size === 'small' ? '(max-width:1024px) 100vw, 50vw' : '(max-width:1560px) 100vw, 1440px';
        return '<div class="blk' + size + gap + '">' + fig(b.img, { plate: b.plate, blend: b.blend, sizes: sz }) + '</div>';
      }
      case 'grid':
        return '<div class="blk grid c' + cols + gap + '" style="--cols:' + cols + '">' + arr(b.items).map(function (it) {
          return fig(it, { plate: b.plate, blend: b.blend, ratio: b.ratio, sizes: '(max-width:760px) 100vw, ' + Math.round(100 / cols) + 'vw' });
        }).join('') + '</div>';
      case 'stack':
        return '<div class="blk stack' + gap + ' ' + rv() + '">' + arr(b.items).map(function (it) { return fig(it, { noRv: true }); }).join('') + '</div>';
      case 'split': {
        var media = b.imgs ? '<div class="split__pair">' + b.imgs.map(function (it) { return fig(it, { plate: b.plate, blend: b.blend, sizes: '30vw' }); }).join('') + '</div>'
                           : fig(b.img, { plate: b.plate, blend: b.blend, sizes: '(max-width:1024px) 100vw, 58vw' });
        var txt = (b.kicker ? '<span class="lbl">' + esc(b.kicker) + '</span>' : '') + (b.heading ? '<h3>' + esc(b.heading) + '</h3>' : '') +
          facts(b.facts) + paras(b.text) + (b.items ? itemsList(b.items, b.numbered, b.compact) : '') + legend(b.legend);
        return '<div class="blk split' + (b.side === 'right' ? ' is-rev' : '') + (b.wide ? ' is-wide' : '') + gap + '"><div class="split__m">' + media + '</div><div class="split__t ' + rv() + '">' + txt + '</div></div>';
      }
      case 'stats':
        return '<div class="blk' + gap + '"><div class="stats">' + arr(b.items).map(function (s) {
          return '<div class="stat ' + rv() + '"><span class="stat__v">' + esc(s.value) + '</span><span class="stat__l">' + esc(s.label) + '</span></div>';
        }).join('') + '</div>' + (b.note ? '<p class="note">' + esc(b.note) + '</p>' : '') + '</div>';
      case 'steps':
        return '<div class="blk steps' + gap + '">' + (b.heading ? '<h3 class="blk__h lbl mk">' + esc(b.heading) + '</h3>' : '') + '<ol>' + arr(b.items).map(function (s, k) {
          return '<li class="' + rv() + '"><span class="steps__n">' + pad(k + 1) + '</span><div><strong>' + esc(s.title) + '</strong><p>' + esc(s.text) + '</p></div></li>';
        }).join('') + '</ol></div>';
      case 'process':
        return '<ol class="blk process' + gap + '">' + arr(b.items).map(function (s, k) {
          return '<li class="' + rv() + '">' + fig(s, { noRv: true, caption: false, sizes: '200px' }) + '<b><span>' + pad(k + 1) + '</span>' + esc(s.title) + '</b><p>' + esc(s.text) + '</p></li>';
        }).join('') + '</ol>';
      case 'flow':
        return '<div class="blk flow ' + rv() + gap + '">' + (b.heading ? '<h3 class="blk__h lbl mk">' + esc(b.heading) + '</h3>' : '') + arr(b.rows).map(function (r) {
          return '<div class="flow__row"><span class="flow__dir">' + esc(r.label) + '</span><ol class="flow__steps">' + r.steps.map(function (s, k) {
            return (k ? '<li class="flow__arrow" aria-hidden="true"></li>' : '') + '<li class="flow__step">' + esc(s) + '</li>';
          }).join('') + '</ol></div>';
        }).join('') + '</div>';
      case 'quote':
        return '<blockquote class="blk quote ' + rv() + gap + '" style="margin-inline:0"><p>' + esc(b.text) + '</p></blockquote>';
      case 'list':
        return '<div class="blk' + gap + '">' + (b.heading ? '<h3 class="blk__h lbl mk">' + esc(b.heading) + '</h3>' : '') + '<ul class="list' + (b.numbered ? ' is-num' : '') + '" style="--cols:' + cols + '">' + arr(b.items).map(function (it) {
          return '<li class="' + rv() + '"><strong>' + esc(it.title) + '</strong><p>' + esc(it.text) + '</p></li>';
        }).join('') + '</ul></div>';
      case 'table':
        return '<div class="blk' + gap + ' ' + rv() + '">' + (b.heading ? '<h3 class="blk__h lbl mk">' + esc(b.heading) + '</h3>' : '') +
          '<div class="table-wrap" tabindex="0" role="region" aria-label="' + esc(b.heading || 'Table') + '"><table class="table"><thead><tr>' + arr(b.columns).map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          arr(b.rows).map(function (r) { return '<tr>' + r.map(function (c, k) { return k ? '<td>' + esc(c) + '</td>' : '<th scope="row">' + esc(c) + '</th>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div>' + (b.caption ? '<p class="table-cap">' + esc(b.caption) + '</p>' : '') + '</div>';
      case 'compare':
        return '<div class="blk compare' + gap + '">' + arr(b.items).map(function (c) {
          return '<div><h3 class="mk">' + esc(c.heading) + '</h3>' + fig(c.img, { plate: true, sizes: '(max-width:760px) 100vw, 50vw' }) +
            '<dl>' + arr(c.rows).map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl></div>';
        }).join('') + '</div>';
      case 'key':
        return '<div class="blk key' + gap + ' ' + rv() + '"><h3 class="lbl mk">' + esc(b.heading || 'Key') + '</h3><ol>' + arr(b.items).map(function (t, k) {
          return '<li><b>' + (k + 1) + '</b>' + esc(t) + '</li>';
        }).join('') + '</ol></div>';
      case 'text':
        return '<div class="blk p-text ' + rv() + '">' + paras(b.text) + '</div>';
    }
    return '';
  }

  /* ── views ───────────────────────────────────────────────────────────── */
  function viewHome() {
    var feat = P.filter(function (p) { return p.featured; })[0];
    var rest = P.filter(function (p) { return p !== feat; });
    var nm = String(S.name || '').split(' ');
    var first = nm.shift(), last = nm.join(' ');
    var featHtml = '';
    if (feat) {
      var fi = P.indexOf(feat) + 1;
      featHtml = '<a class="feature" href="' + link('project', feat.id) + '">' +
        '<div class="feature__m ' + rv() + '">' + imgTag(feat.cover || feat.hero, { zoom: false, sizes: '(max-width:1180px) 100vw, 66vw', eager: true }) + '</div>' +
        '<div class="feature__t ' + rv() + '"><span class="feature__no">/' + pad(fi) + '</span><div><span class="lbl mk">' + esc(feat.category) + '</span><h3>' + esc(feat.title) + '</h3>' +
        (feat.alias ? '<p class="feature__alias">' + esc(feat.alias) + '</p>' : '') + '</div>' +
        '<div><dl class="feature__meta">' + [['Type', feat.type], ['Location', feat.location], ['Year', feat.year], ['Team', teamOf(feat)]].filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' +
        '<p style="margin:22px 0 0"><span class="more">View project</span></p></div></div></a>';
    }
    var cards = rest.map(function (p) {
      var i = P.indexOf(p) + 1;
      return '<a class="card ' + rv() + '" href="' + link('project', p.id) + '">' +
        '<div class="card__m">' + imgTag(p.cover || p.hero, { zoom: false, sizes: '(max-width:760px) 100vw, 50vw' }) + '</div>' +
        '<div class="card__b"><span class="card__no">/' + pad(i) + '</span><h3>' + esc(p.title) + '</h3><span class="card__yr">' + esc(p.year || '') + '</span>' +
        '<span class="card__c">' + esc([p.category, p.location].filter(Boolean).join(' · ')) + '</span></div></a>';
    }).join('');
    if (rest.length % 2) {
      var langs = arr(A.languages).map(function (l) { return l.name; }).join(', ');
      var edu = arr(A.education)[0];
      cards += '<div class="card card--note ' + rv() + '"><span class="lbl mk">Profile</span>' +
        '<p class="card__lead">' + esc(S.role) + (edu ? '. ' + esc(edu.title) + ', ' + esc(edu.place) + ' (' + esc(edu.years) + ')' : '') + '.</p>' +
        '<dl class="feature__meta">' +
          (arr(A.software).length ? '<dt>Software</dt><dd>' + esc(A.software.slice(0, 6).join(', ')) + '</dd>' : '') +
          (langs ? '<dt>Languages</dt><dd>' + esc(langs) + '</dd>' : '') +
        '</dl><p class="btns"><a class="btn btn--solid" href="' + link('about') + '">About</a><a class="btn" href="' + link('cv') + '">View CV</a></p></div>';
    }
    return '<div class="wrap">' +
      '<section class="intro" aria-labelledby="h-name">' +
        '<p class="intro__k lbl mk ' + rv() + '">Architecture portfolio</p>' +
        '<h1 id="h-name" class="' + rv() + '"><span>' + esc(first) + '</span><span>' + esc(last) + '</span></h1>' +
        '<p class="intro__role ' + rv() + '"><b>' + esc(S.role) + '</b><span>' + esc(S.tagline || '') + '</span></p>' +
        '<p class="intro__st ' + rv() + '">' + esc(S.statement) + '</p>' +
      '</section>' +
      '<section aria-labelledby="h-work"><div class="work-head ' + rv() + '"><h2 id="h-work">Selected work</h2><p>' + P.length + ' projects</p></div>' +
      featHtml + '<div class="cards">' + cards + '</div></section></div>';
  }
  function teamOf(p) { var f = arr(p.facts).filter(function (r) { return r[0] === 'Team'; })[0]; return f ? f[1] : ''; }

  function viewProject(p) {
    var i = P.indexOf(p), prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    var hero = p.hero || p.cover, hm = IM[hero && hero.src] || {};
    var bleed = (hm.w || 0) >= 1800;
    var secs = arr(p.sections);
    var chap = secs.length >= 3 ? '<nav class="chap" aria-label="Project sections"><ol>' + secs.map(function (s, k) {
      return '<li><a href="#' + esc(s.id || 's' + k) + '" data-chap="' + esc(s.id || 's' + k) + '"><span>' + pad(k + 1) + '</span>' + esc(s.label || s.heading) + '</a></li>';
    }).join('') + '</ol></nav>' : '';
    var body = secs.map(function (s, k) {
      return '<section class="p-sec" id="' + esc(s.id || 's' + k) + '" aria-labelledby="h-' + esc(s.id || 's' + k) + '">' +
        '<header class="p-sec__h ' + rv() + '"><div><span class="lbl mk">' + pad(k + 1) + ' — ' + esc(s.label || '') + '</span><h2 id="h-' + esc(s.id || 's' + k) + '">' + esc(s.heading || s.label) + '</h2></div>' + (s.text ? '<p>' + esc(s.text) + '</p>' : '') + '</header>' +
        arr(s.blocks).map(block).join('') + '</section>';
    }).join('');
    var heroHtml = '';
    if (hero) {
      figN++;
      heroHtml = '<figure class="p-hero ' + (bleed ? 'is-bleed' : 'is-inset') + ' ' + rv() + '"' + (!bleed && hm.w ? ' style="--hmax:' + Math.round(hm.w * 1.35) + 'px"' : '') + '>' +
        imgTag({ src: hero.src, alt: hero.alt, caption: hero.caption || p.title }, { eager: true, sizes: '100vw', n: 'FIG. ' + pad(figN) }) + '</figure>';
    }
    return '<article class="project wrap">' +
      '<a class="back" href="' + link('home') + '">← All work</a>' +
      '<header class="p-head">' +
        '<p class="p-head__no lbl mk ' + rv() + '"><b>/' + pad(i + 1) + '</b>' + esc([p.category, p.year].filter(Boolean).join(' · ')) + '</p>' +
        '<h1 class="' + rv() + '">' + esc(p.title) + (p.alias ? '<span class="p-head__alias">' + esc(p.alias) + '</span>' : '') + '</h1>' +
        (p.subtitle ? '<p class="sub ' + rv() + '">' + esc(p.subtitle) + '</p>' : '') +
      '</header>' + heroHtml +
      '<div class="p-info"></div>' +
      chap + body +
      '<nav class="p-next" aria-label="More projects"><a href="' + link('project', prev.id) + '"><span class="lbl">← Previous project</span><strong>' + esc(prev.title) + '</strong></a>' +
      '<a href="' + link('project', next.id) + '"><span class="lbl">Next project →</span><strong>' + esc(next.title) + '</strong></a></nav>' +
      '<p class="p-all"><a class="btn" href="' + link('home') + '">Back to all work</a></p>' +
      '</article>';
  }
  /* p-info is filled separately so facts and text sit in the 12-column grid */
  function fillInfo(p) {
    var box = app.querySelector('.p-info');
    if (!box) return;
    var credit = p.credit ? '<div class="credit"><span>' + esc(p.credit.text) + '</span>' + (p.credit.link ? '<a href="' + esc(p.credit.link.url) + '" target="_blank" rel="noopener">' + esc(p.credit.link.label) + ' ↗</a>' : '') + '</div>' : '';
    var tags = p.tags ? '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '';
    box.innerHTML = facts(p.facts, rv()) + '<div class="p-text ' + rv() + '">' + paras(p.summary) + tags + credit + '</div>';
  }

  function cvList(title, rows) {
    rows = arr(rows);
    if (!rows.length) return '';
    return '<h2 class="lbl mk">' + esc(title) + '</h2><ul>' + rows.map(function (r) {
      return '<li class="' + rv() + '"><span class="yr">' + esc(r.years) + '</span><div>' + esc(r.title) + (r.place ? '<span>' + esc(r.place) + '</span>' : '') + '</div></li>';
    }).join('') + '</ul>';
  }
  function chips(title, list) {
    list = arr(list);
    if (!list.length) return '';
    return '<h2 class="lbl mk">' + esc(title) + '</h2><div class="chips ' + rv() + '">' + list.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>';
  }
  function viewAbout() {
    var pt = A.portrait;
    return '<div class="wrap"><section class="about">' +
      '<div class="about__img ' + rv() + '">' + (pt && pt.src ? '<figure>' + imgTag(pt, { zoom: false, eager: true, sizes: '342px' }) + '<figcaption class="lbl mk">' + esc(S.name) + '</figcaption></figure>' : '') + '</div>' +
      '<div class="about__body">' +
        '<h1 class="' + rv() + '">About</h1>' +
        '<div class="bio ' + rv() + '">' + paras(A.bio) + '</div>' +
        '<div class="btns ' + rv() + '"><a class="btn btn--solid" href="' + link('cv') + '">View CV</a>' +
          (S.cvPdf ? '<a class="btn" href="' + esc(url(S.cvPdf)) + '" download>Download CV (PDF)</a>' : '') + '</div>' +
        '<div class="cvl">' +
          cvList('Education', A.education) +
          cvList('Experience', A.experience) +
          chips('Focus', A.interests) +
          chips('Software', A.software) +
          (arr(A.languages).length ? '<h2 class="lbl mk">Languages</h2><ul>' + A.languages.map(function (l) { return '<li class="' + rv() + '"><span class="yr">' + esc(l.name) + '</span><div>' + esc(l.level) + '</div></li>'; }).join('') + '</ul>' : '') +
        '</div>' +
      '</div></section></div>';
  }

  function cvSheet() {
    var C = D.cv || {}, G = C.graduation || {};
    var nm = String(S.name || '').split(' '), first = nm.shift(), last = nm.join(' ');
    var contact = [];
    if (S.phone && S.showPhone) contact.push(['Phone', S.phone]);
    if (S.email) contact.push(['Email', S.email]);
    if (S.location) contact.push(['Based in', S.location]);
    arr(S.links).forEach(function (l) { if (l.url) contact.push([l.label, l.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')]); });
    if (S.url) contact.push(['Portfolio', S.url.replace(/^https?:\/\//, '').replace(/\/$/, '')]);
    var it = function (yr, title, sub, bullets) {
      return '<div class="cvs__it"><span class="cvs__yr">' + esc(yr) + '</span><span class="cvs__dot"></span><div class="cvs__tx"><h3>' + esc(title) + '</h3>' +
        arr(sub).map(function (s) { return '<span class="sub">' + esc(s) + '</span>'; }).join('') +
        (bullets && bullets.length ? '<ul>' + bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '') + '</div></div>';
    };
    var sec = function (title, html) { return html ? '<section class="cvs__sec"><h2 class="cvs__h"><i></i><span>' + esc(title) + '</span></h2>' + html + '</section>' : ''; };
    var others = P.filter(function (p) { return !p.featured; });
    var projRows = others.map(function (p) {
      return '<div class="cvs__proj"><div><b>' + esc(p.title) + '</b><small>' + esc([p.type || p.category, p.location, p.type !== p.category ? p.category : ''].filter(Boolean).join(' · ')) + '</small></div><em>' + esc(p.year || '') + '</em></div>';
    }).join('');
    var edu = arr(A.education).filter(function (e) { return !/graduation/i.test(e.title); });
    return '<article class="cvs" aria-label="Curriculum vitae">' +
      '<aside class="cvs__l">' +
        '<div class="cvs__id"><div class="cvs__name">' + esc(first) + '<b>' + esc(last) + '</b></div><div class="cvs__role">' + esc(S.role) + '</div>' +
          (A.portrait && A.portrait.src && C.showPhoto !== false ? '<img class="cvs__photo" src="' + esc(url(A.portrait.src)) + '" alt="' + esc(A.portrait.alt || S.name) + '">' : '') +
          '<div class="cvs__contact">' + contact.map(function (c) { return '<div><span>' + esc(c[0]) + '</span>' + esc(c[1]) + '</div>'; }).join('') + '</div></div>' +
        '<div class="cvs__lb">' +
          (arr(A.software).length ? '<section><h2 class="cvs__lh">Software</h2><ul>' + A.software.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></section>' : '') +
          (arr(A.interests).length ? '<section><h2 class="cvs__lh">Focus</h2><ul>' + A.interests.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></section>' : '') +
          (arr(A.languages).length ? '<section><h2 class="cvs__lh">Languages</h2><ul>' + A.languages.map(function (l) { return '<li class="lang">' + esc(l.name) + '<em>' + esc(l.level) + '</em></li>'; }).join('') + '</ul></section>' : '') +
        '</div>' +
      '</aside>' +
      '<div class="cvs__r">' +
        sec('Profile', C.profile ? '<div class="cvs__body"><p>' + esc(C.profile) + '</p></div>' : '') +
        sec('Education', edu.map(function (e) { return it(e.years, e.title, e.place); }).join('')) +
        sec('Graduation project', G.title ? it(G.years, G.title, [G.subtitle, G.supervisor].filter(Boolean), G.bullets) : '') +
        sec('Work experience', arr(A.experience).map(function (e) { return it(e.years, e.title, e.place); }).join('')) +
        sec('Selected projects', projRows ? '<div class="cvs__body">' + projRows + '</div>' : '') +
      '</div>' +
    '</article>';
  }
  function viewCv() {
    return '<div class="wrap cvpage">' +
      '<header class="cvpage__h"><div><p class="lbl mk ' + rv() + '" style="margin:0 0 16px">Curriculum vitae · A4</p><h1 class="' + rv() + '">CV</h1></div>' +
      '<div class="btns ' + rv() + '">' +
        (S.cvPdf ? '<a class="btn btn--solid" href="' + esc(url(S.cvPdf)) + '" download>Download PDF</a>' : '') +
        (S.cvDocx ? '<a class="btn" href="' + esc(url(S.cvDocx)) + '" download>Download Word</a>' : '') +
        (SINGLE ? '' : '<button class="btn" type="button" data-print>Print</button>') +
      '</div></header>' +
      '<div class="cv-scroll ' + rv() + '">' + cvSheet() + '</div></div>';
  }

  function viewContact() {
    var rows = [];
    if (S.email) rows.push(['Email', '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a><button class="copy" type="button" data-copy="' + esc(S.email) + '">Copy</button>']);
    if (S.phone && S.showPhone) rows.push(['Phone', '<a href="' + esc(telHref(S.phone)) + '">' + esc(S.phone) + '</a>']);
    if (S.location) rows.push(['Location', esc(S.location)]);
    arr(S.links).forEach(function (l) { if (l.url) rows.push([l.label, '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.url.replace(/^https?:\/\/(www\.)?/, '')) + ' ↗</a>']); });
    if (S.cvPdf) rows.push(['CV', '<a href="' + esc(url(S.cvPdf)) + '" download>Download PDF</a> · <a href="' + link('cv') + '">View online</a>']);
    return '<div class="wrap"><section class="contact">' +
      '<div class="contact__main"><p class="kicker lbl mk ' + rv() + '">Contact</p>' +
      (S.email ? '<a class="contact__mail ' + rv() + '" href="mailto:' + esc(S.email) + '">' + esc(S.email).replace('@', '@<wbr>') + '</a>' : '') + '</div>' +
      '<p class="contact__note ' + rv() + '">' + esc(S.contactNote || '') + '</p>' +
      '<dl class="contact__list ' + rv() + '">' + rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>' +
      '</section></div>';
  }
  function viewNotFound() {
    return '<div class="wrap nf"><p class="lbl mk">Page not found</p><h1>404</h1><p>This page does not exist, or it has moved.</p><a class="btn btn--solid" href="' + link('home') + '">Back to the work</a></div>';
  }

  /* ── behaviour ───────────────────────────────────────────────────────── */
  function reveal() {
    var els = [].slice.call(app.querySelectorAll('.rv'));
    if (!('IntersectionObserver' in window) || reduce) { root.classList.add('no-io'); els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    if (io) io.disconnect();
    var batch = 0;
    io = new IntersectionObserver(function (entries) {
      batch = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--d', Math.min(batch++ * 70, 420) + 'ms');
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    els.forEach(function (e) { io.observe(e); });
  }
  function chapters() {
    var links = [].slice.call(app.querySelectorAll('[data-chap]'));
    if (!links.length) return;
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var t = document.getElementById(a.getAttribute('data-chap'));
        if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      });
    });
    links[0].classList.add('is-on');
    if (!('IntersectionObserver' in window)) return;
    if (chapIo) chapIo.disconnect();
    chapIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('data-chap') === en.target.id); });
        var on = app.querySelector('.chap a.is-on');
        if (on && on.parentNode && on.parentNode.parentNode) { var ol = on.parentNode.parentNode; ol.scrollTo({ left: on.offsetLeft - 24, behavior: reduce ? 'auto' : 'smooth' }); }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(function (a) { var t = document.getElementById(a.getAttribute('data-chap')); if (t) chapIo.observe(t); });
  }
  function setMeta(title, desc) {
    if (!SINGLE) return;
    document.title = title;
    var m = document.querySelector('meta[name="description"]'); if (m && desc) m.setAttribute('content', desc);
  }
  function current(view) {
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      var v = a.getAttribute('data-nav');
      if (SINGLE) a.setAttribute('href', link(v));
      if (v === view || (v === 'home' && view === 'project')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-link]').forEach(function (a) { a.setAttribute('href', link(a.getAttribute('data-link'))); });
    document.body.classList.toggle('is-cv', view === 'cv');
  }

  function route() {
    var page = root.getAttribute('data-page') || 'home', id = root.getAttribute('data-project') || '';
    if (SINGLE) {
      var h = decodeURIComponent((location.hash || '').replace(/^#\/?/, ''));
      if (!h || h === 'work' || h === 'home') page = 'home';
      else if (h === 'about' || h === 'cv' || h === 'contact') page = h;
      else if (P.some(function (p) { return p.id === h; })) { page = 'project'; id = h; }
      else if (h === 'top' || h === 'main') page = 'home';
      else page = '404';
    }
    return { page: page, id: id };
  }
  function render() {
    var r = route(), html = '', p = null;
    figN = 0;
    if (r.page === 'project') p = P.filter(function (x) { return x.id === r.id; })[0];
    if (r.page === 'home') { html = viewHome(); setMeta(S.name + ' | ' + S.role + ' & Portfolio', S.statement); }
    else if (r.page === 'project' && p) { html = viewProject(p); setMeta(p.title + ' | ' + S.name, p.subtitle); }
    else if (r.page === 'about') { html = viewAbout(); setMeta('About | ' + S.name, A.bio && A.bio[0]); }
    else if (r.page === 'cv') { html = viewCv(); setMeta('CV | ' + S.name, 'Curriculum vitae of ' + S.name + ', ' + S.role); }
    else if (r.page === 'contact') { html = viewContact(); setMeta('Contact | ' + S.name, 'Contact ' + S.name); }
    else { html = viewNotFound(); setMeta('Not found | ' + S.name); r.page = '404'; }
    app.innerHTML = html;
    if (p) fillInfo(p);
    current(r.page === 'project' ? 'project' : r.page);
    reveal();
    chapters();
    if (window.Gallery) window.Gallery.bind(app);
    fitCv();
  }
  function fitCv() {
    var box = app.querySelector('.cv-scroll');
    if (!box) return;
    var cs = getComputedStyle(box), avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    box.style.setProperty('--cvz', Math.min(1, avail / 794).toFixed(4));
  }
  window.addEventListener('resize', fitCv);

  /* ── chrome: header, mobile sheet, transitions, copy, print ─────────── */
  var top = document.querySelector('.top');
  function onScroll() { if (top) top.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });

  var sheet = document.getElementById('menu'), menuBtn = document.querySelector('.menu-btn');
  function setMenu(open) {
    if (!sheet) return;
    sheet.classList.toggle('is-open', open);
    sheet.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { var f = sheet.querySelector('nav a'); if (f) f.focus(); } else if (menuBtn) menuBtn.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('.menu-btn')) { e.preventDefault(); setMenu(true); return; }
    if (t.closest('[data-close-menu]')) { e.preventDefault(); setMenu(false); return; }
    var cp = t.closest('[data-copy]');
    if (cp) {
      e.preventDefault();
      var done = function () { cp.textContent = 'Copied'; setTimeout(function () { cp.textContent = 'Copy'; }, 1600); };
      try { navigator.clipboard.writeText(cp.getAttribute('data-copy')).then(done, function () { cp.textContent = 'Select to copy'; }); } catch (err) { cp.textContent = 'Select to copy'; }
      return;
    }
    if (t.closest('[data-top]')) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
    if (t.closest('[data-print]')) { e.preventDefault(); try { window.print(); } catch (err) {} return; }
    var a = t.closest('a[href]');
    if (!a) return;
    if (sheet && sheet.classList.contains('is-open') && sheet.contains(a)) { sheet.classList.remove('is-open'); document.documentElement.style.overflow = ''; }
    // gentle fade before leaving for another page of the site (pages mode)
    if (SINGLE || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:)/.test(href)) return;
    if (a.host !== location.host || !/\.html$|\/$/.test(a.pathname)) return;
    e.preventDefault();
    app.classList.add('is-leaving');
    setTimeout(function () { location.href = a.href; }, 200);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet && sheet.classList.contains('is-open')) setMenu(false); });
  window.addEventListener('pageshow', function () { app.classList.remove('is-leaving'); });

  if (SINGLE) {
    window.addEventListener('hashchange', function () {
      var h = (location.hash || '').replace(/^#/, '');
      if (document.getElementById(h) && !P.some(function (p) { return p.id === h; }) && ['about', 'cv', 'contact', 'work'].indexOf(h) < 0) return;
      if (reduce) { render(); window.scrollTo(0, 0); return; }
      app.classList.add('is-leaving');
      setTimeout(function () { render(); window.scrollTo(0, 0); app.classList.remove('is-leaving'); }, 220);
    });
  }

  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  render();
  onScroll();
  if (window.Theme) window.Theme.sync();
})();
