/* The shell's front page and its bar (index.html, styled by library.css). Runs after shell/shell.js, which loads
   screens into the frame and keeps phone width, theme and new tab; this file decides what is on screen.

   The library (no #id, or #library): four previews per live top folder, expandable in place. The index on the left
   is the folder tree, opened and closed by its chevrons. A folder's page (#library/<folder id>) shows the same
   preview groups for its subfolders and all its own screens (Uncategorized when it also holds folders).
   Each main screen has one card, including its states and versions in the counts and search. The Archive is greyed.
   Previews: an iframe of the screen at 1440 x 900, scaled to the card, mounted only near the viewport (one
   IntersectionObserver mounts, a wider one lets go) and a few at a time, nearest first. Each gets ?theme= when a theme
   is chosen; theme changes reach the loaded ones by postMessage. A click opens the screen here (#id, pushed, so Back
   returns to the library); Cmd/Ctrl/Shift or the middle button opens the card's #id link in a new tab.

   The bar (a screen's #id): Library, where the screen sits (its folders, quiet) and its name, then the selected
   state or version, or 'archived'. The screen opens in the viewer: shell/navigator.js lists its variants (states and
   versions, then the Archive: the archived screens whose of: is this screen or one of its states) in the inspector,
   and shell/viewer.js draws the inspector and the toolbar over the screen.
   Keys: left and right move along the Variants list, Esc goes back, Cmd/Ctrl+K searches.
   Hooks for comments/comments.js (loaded after this file): SHELL.onMode('lib' | 'screen') when the page switches and
   SHELL.onCards() after the cards are drawn; it also chains SHELL.onShow. */
(function () {
  'use strict';
  var API = SHELL.api;
  /* Navigation inside a framed app (a mock) belongs to the mock, not the reviewer's Back stack. */
  var navigate = SHELL.framed ? 'replaceState' : 'pushState';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var root = document.documentElement;

  /* ---------- the model, from the map (shell.js has walked the tree: each folder has parent, depth, arc) ---------- */
  var BY = Object.create(null), FOLDER = Object.create(null), LIVE = [], ARCH = [];
  API.screens.forEach(function (s) { BY[s.id] = s; });
  API.folders.forEach(function (F) { FOLDER[F.id] = F; });
  var ARC_F = SHELL.folders.filter(function (F) { return F.arc; })[0] || null;
  /* Only main screens and archived entries get cards. Keep every state and version addressable in the viewer. */
  API.folders.forEach(function (F) {
    var own = F.screens, here = function (id) { return !!id && own.indexOf(BY[id]) > -1; };
    F.cards = [];
    var vers = function (b) {
      b.vers = own.filter(function (x) { return x.ver === b.id; });
      b.vers.forEach(function (v) { v.kind = 'version'; v.base = b; v.main = b.main; v.row = F; });
    };
    own.forEach(function (m) {
      if (!F.arc && (here(m.of) || here(m.ver))) return;
      m.kind = F.arc ? 'archived' : 'main'; m.main = m; m.row = F; F.cards.push(m);
      if (F.arc) { ARCH.push(m); return; }
      LIVE.push(m); vers(m);
      m.states = own.filter(function (x) { return x.of === m.id && !x.ver; });
      m.states.forEach(function (s) { s.kind = 'state'; s.main = m; s.row = F; vers(s); });
    });
  });
  /* Folder previews include descendants, in the same order as the screen map. */
  var count = function (F) {
    F.kids = F.folders.filter(function (c) { return count(c) > 0; });
    F.all = F.cards.concat(F.kids.flatMap(function (c) { return c.all; }));
    F.n = F.all.length;
    return F.n;
  };
  SHELL.folders.forEach(count);
  var TOP = SHELL.folders.filter(function (F) { return !F.arc && F.n; }), SHOWN_TOP = TOP.concat(ARC_F ? [ARC_F] : []);
  /* a folder and the ones it sits in, from the top */
  var chain = function (F) { var a = []; for (; F; F = F.parent) a.unshift(F); return a; };
  /* archived versions of a live screen: of: that screen (versionsOf[id]); liveOf: an archived screen's live screen */
  var liveOf = function (s) { var l = s.of && BY[s.of]; return l && l.kind && l.kind !== 'archived' ? l : null; };
  var versionsOf = {};
  ARCH.forEach(function (s) { if (liveOf(s)) (versionsOf[s.of] = versionsOf[s.of] || []).push(s); });
  var family = function (m) { return [m].concat(m.states || []); };
  /* a card's screens: the screen and each state, each followed by its versions */
  var cardScreens = function (m) { return family(m).flatMap(function (s) { return [s].concat(s.vers || []); }); };
  /* a preview's URL: the screen's file, its state's query and #hash, with the theme when one is set */
  var srcOf = function (s, T) { return API.url(s, 'preview=1&theme=' + T); };
  var findText = function (s) { return [s.id, s.label].concat(chain(s.row).map(function (F) { return F.label; })).concat([s.file, s.kind, s.main !== s ? s.main.label : '', s.base ? s.base.label : '', s.note]).join(' ').toLowerCase(); };

  /* ---------- theme: Auto (follow the system), Light or Dark (shell.js keeps it), at the foot of the sidebar ---------- */
  var paintTheme = function () { var t = API.theme(); $$('#libTheme button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-t') === t)); }); };
  var tellPreviews = function () {
    var T = API.theme();
    mounted.forEach(function (job) { try { job.frame.contentWindow.postMessage({ type: 'ps-theme', theme: T }, '*'); } catch (e) { /* gone */ } });
  };
  SHELL.onTheme = function () { paintTheme(); tellPreviews(); };
  $('#libTheme').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) API.setTheme(b.getAttribute('data-t')); });

  /* ---------- the library ---------- */
  var OPEN_KEY = 'ps-lib-open';
  var q = (SHELL.params.get('search') || '').trim();   /* a preset for mocks of the library */
  /* the page on show: 'all' (every live top folder) or a folder's id, at any depth ('archive' is the Archive).
     Searching looks through everything. */
  var ALL_PAGE = 'all', page = ALL_PAGE;
  var libHash = function (k) { return '#library' + (k && k !== ALL_PAGE ? '/' + k : ''); };
  var home = { id: ALL_PAGE, label: 'All screens', n: LIVE.length, kids: TOP, cards: [] };
  var main = $('#libMain'), heading = $('#libHeading'), index = $('#libIndex'), qi = $('#libQ');
  qi.value = q;

  /* Each step changes the grid by one column. Keep the preferred size when a narrow window limits it.
     Like the open folder, it is remembered by the app only, not by a framed one (a mock shares the host's storage). */
  var scale = $('#libScale'), sizeKey = 'ps-og-card-size';
  var slider = $('input', scale);
  var maxSize = 7, minSize = 1, preferredSize = 4, size;
  try {
    var savedSize = SHELL.framed ? 0 : Number(localStorage.getItem(sizeKey));
    if (Number.isInteger(savedSize) && savedSize >= 1 && savedSize <= maxSize) preferredSize = savedSize;
  } catch (e) { /* no storage */ }
  var applyScale = function () {
    size = Math.max(minSize, preferredSize);
    var columns = 1 + maxSize - size;
    main.style.setProperty('--card-columns', columns);
    slider.min = minSize;
    slider.value = size;
    slider.setAttribute('aria-valuetext', columns + (columns === 1 ? ' card per row' : ' cards per row'));
  };
  slider.addEventListener('input', function () {
    preferredSize = Number(slider.value);
    applyScale();
    if (!SHELL.framed) try { localStorage.setItem(sizeKey, preferredSize); } catch (e) { /* this page only */ }
  });
  new ResizeObserver(function (entries) {
    var width = entries[0].contentRect.width;
    if (!width) return;
    var gap = parseFloat(getComputedStyle(main).getPropertyValue('--card-gap'));
    var capacity = Math.max(1, Math.floor((width + gap) / (150 + gap)));
    scale.hidden = capacity === 1;
    minSize = Math.max(1, 1 + maxSize - capacity);
    applyScale();
  }).observe(main);

  var PREVIEW_LIMIT = 4, expanded = new Set();
  var card = function (s, hidden) {
    var screens = cardScreens(s).filter(function (x) { return !x.navigatorOnly; });
    var states = screens.filter(function (x) { return x.kind === 'state'; }).length, versions = screens.length - 1 - states;
    var counts = [];
    if (versions) counts.push(versions + (versions === 1 ? ' version' : ' versions'));
    if (states) counts.push(states + (states === 1 ? ' state' : ' states'));
    var find = screens.map(findText).join(' ');
    return '<a class="c"' + (hidden ? ' hidden' : '') + ' href="#' + esc(s.id) + '" data-id="' + esc(s.id) + '" data-find="' + esc(find) + '"' + (s.note ? ' title="' + esc(s.note) + '"' : '') + ' aria-label="' + esc([s.label].concat(counts).join(', ') + '. Open the screen') + '">' +
      '<span class="c-th"><span class="c-pv" data-f="' + esc(s.file) + '"></span></span>' +
      '<span class="c-cap"><span class="c-label"><span class="c-l">' + esc(s.label) + '</span>' +
      (counts.length ? '<span class="c-meta">' + counts.join(' • ') + '</span>' : '') + '</span></span>' +
      '</a>';
  };
  var grid = function (screens, limit) {
    return '<div class="grid">' + screens.map(function (s, i) { return card(s, !!limit && i >= limit); }).join('') + '</div>';
  };
  var folderGroup = function (F) {
    var full = expanded.has(F.id), id = esc(F.id);
    return '<section class="folder-group">' +
      '<header><h3><a href="' + esc(libHash(F.id)) + '" data-page="' + id + '">' + esc(F.label) + '</a></h3>' +
      (F.n > PREVIEW_LIMIT ? '<button type="button" data-more="' + id + '" aria-expanded="' + full + '"><span>' + (full ? 'Show less' : 'Show all') + '</span><span class="sr"> in ' + esc(F.label) + '</span>' + CHEV + '</button>' : '') +
      '</header>' + grid(F.all, full ? 0 : PREVIEW_LIMIT) + '</section>';
  };
  var folderHeading = function (F) {
    var crumb = F === home ? '' : [home].concat(chain(F.parent)).map(function (x) {
      return '<a href="' + esc(libHash(x.id)) + '" data-page="' + esc(x.id) + '">' + esc(x.label) + '</a><i>/</i>';
    }).join('');
    return crumb + '<h2 tabindex="-1">' + esc(F.label) + '</h2>';
  };
  var folderPage = function (F) {
    return '<div class="fd' + (F.arc ? ' arc' : '') + '">' +
      (F !== ARC_F || F.n ? '' : '<p>No screens have been archived yet.</p>') +
      F.kids.map(folderGroup).join('') +
      (F.cards.length && F.kids.length ? '<h3 class="uncat">Uncategorized</h3>' : '') +
      (F.cards.length ? grid(F.cards) : '') + '</div>';
  };
  /* Search each screen once, under the folder that owns it, regardless of the preview limit. */
  var searchPage = function () {
    return API.folders.map(function (F) {
      if (!F.cards.length) return '';
      return '<section class="fd' + (F.arc ? ' arc' : '') + '" data-folder="' + esc(F.id) + '">' +
        '<div class="fd-h">' + folderHeading(F) + '</div>' + grid(F.cards) + '</section>';
    }).join('') + '<div class="none" id="libNone" hidden></div>';
  };

  /* Only one branch can be expanded. Remember its deepest open folder; its ancestors stay open to show it. */
  var ICON_F = '<svg class="xi" viewBox="0 0 16 16" aria-hidden="true">' +
    '<path fill="none" stroke="currentColor" stroke-linejoin="round" d="M3.85 1.75H6q.65 0 1.1.55l.35.4q.45.55 1.15.55h3.55a2.6 2.6 0 0 1 2.6 2.6v4.8a2.6 2.6 0 0 1-2.6 2.6h-8.3a2.6 2.6 0 0 1-2.6-2.6v-6.3a2.6 2.6 0 0 1 2.6-2.6ZM1.25 6.25h13.5"/>' +
    '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M1.7 12.6Q1 12 1 10.65V4.25a2.5 2.5 0 0 1 2.5-2.5h2.2q.65 0 1.1.55l.35.4q.45.55 1.15.55h2.95q2 0 2 2v1M1.7 12.6 3.4 7.5q.42-1.25 1.75-1.25H14q1.55 0 1.05 1.55l-1.35 4.1q-.45 1.35-1.95 1.35H3.6q-1.25 0-1.9-.65Z"/>' +
    '</svg>';
  var ICON_A = '<svg class="xi-archive" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="2" width="14" height="3.5" rx="1"/><path d="M2.25 5.5v6.25a2 2 0 0 0 2 2h7.5a2 2 0 0 0 2-2V5.5M6.25 8.25h3.5"/></svg>';
  var CHEV = '<svg class="xc" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6.25 4 4 4-4 4"/></svg>';
  var restoreBranch = function () {
    try {
      var raw = SHELL.framed ? null : localStorage.getItem(OPEN_KEY);
      if (raw !== null) {
        var saved = JSON.parse(raw);
        /* Older libraries saved a map of independently expanded folders. Keep one visible branch. */
        if (saved && typeof saved === 'object') {
          var old = saved;
          saved = Object.keys(old).reverse().find(function (id) {
            return FOLDER[id] && FOLDER[id].kids.length && old[id] && chain(FOLDER[id]).every(function (p) { return old[p.id] !== false; });
          });
        }
        if (!saved) return null;
        if (FOLDER[saved] && FOLDER[saved].kids.length) return FOLDER[saved];
      }
    } catch (e) { /* no storage */ }
    return SHOWN_TOP.find(function (F) { return F.kids.length; });
  };
  var opened = chain(restoreBranch());
  var isOpen = function (F) { return opened.indexOf(F) !== -1; };
  var item = function (F) {
    var kids = F.kids.length, open = kids && isOpen(F);
    return '<div class="xf' + (F === ARC_F ? ' arc' : '') + (open ? ' open' : '') + '" data-key="' + esc(F.id) + '">' +
      '<div class="xr">' +
        '<a class="xa" href="#library/' + esc(F.id) + '" data-key="' + esc(F.id) + '" title="' + esc(F.label) + '">' + (F === ARC_F ? ICON_A : ICON_F) + '<span>' + esc(F.label) + '</span></a>' +
        (kids ? '<button type="button" class="xt" data-tog aria-expanded="' + open + '" aria-label="Folders in ' + esc(F.label) + '">' + CHEV + '</button>' : '') +
      '</div>' +
      (kids ? '<div class="xk"' + (open ? '' : ' inert') + '><div class="xk-in">' + F.kids.map(item).join('') + '</div></div>' : '') +
      '</div>';
  };
  var renderIndex = function () { index.innerHTML = SHOWN_TOP.map(item).join(''); };
  var xf = function (id) { return $('.xf[data-key="' + CSS.escape(id) + '"]', index); };
  var paintOpen = function (F, on) {
    var el = xf(F.id), k = el && $(':scope > .xk', el), b = el && $(':scope > .xr > .xt', el);
    if (!k) return;
    el.classList.toggle('open', on); k.inert = !on; b.setAttribute('aria-expanded', String(on));
  };
  var setBranch = function (F) {
    var next = chain(F);
    opened.forEach(function (p) { if (next.indexOf(p) === -1) paintOpen(p, false); });
    next.forEach(function (p) { if (!isOpen(p)) paintOpen(p, true); });
    opened = next;
    if (SHELL.framed) return;
    try { localStorage.setItem(OPEN_KEY, JSON.stringify(F ? F.id : null)); } catch (e) { /* no storage */ }
  };

  /* Keep the current grids mounted while filtering results or expanding a group. */
  var displayed;
  var render = function (F) {
    if (displayed === F) return;
    displayed = F;
    pause();
    mounted.forEach(function (job) { unmount(job.el); });
    heading.innerHTML = F ? folderHeading(F) : '<h2>Search results</h2>';
    main.classList.toggle('searching', !F);
    main.innerHTML = F ? folderPage(F) : searchPage();
    observe();
    if (SHELL.onCards) SHELL.onCards();   /* comments/comments.js adds the open-comment badges */
  };
  /* Search shows the matching screens directly and keeps their paths visible in the sidebar. */
  var filter = function () {
    if (!q) {
      render(page === ALL_PAGE ? home : FOLDER[page]);
      $$('.xf[hidden]', index).forEach(function (x) { x.hidden = false; });
      return;
    }
    render(null);
    var t = q.toLowerCase(), matches = new Set(), paths = new Set();
    $$('.c', main).forEach(function (c) {
      c.hidden = c.getAttribute('data-find').indexOf(t) < 0;
      if (!c.hidden) matches.add(BY[c.getAttribute('data-id')].row.id);
    });
    matches.forEach(function (id) { chain(FOLDER[id]).forEach(function (F) { paths.add(F.id); }); });
    $$('.fd', main).forEach(function (el) {
      var id = el.getAttribute('data-folder');
      el.hidden = !matches.has(id);
    });
    $$('.xf', index).forEach(function (x) { x.hidden = !paths.has(x.getAttribute('data-key')); });
    var none = $('#libNone'); none.hidden = matches.size > 0;
    if (!none.hidden) none.innerHTML = 'No screens match <b>“' + esc(q) + '”</b>.<button type="button" data-clear>Clear</button>';
  };
  qi.addEventListener('input', function () { q = qi.value.trim(); filter(); });
  qi.addEventListener('keydown', function (e) { if (e.key === 'Escape' && qi.value) { e.stopPropagation(); qi.value = ''; q = ''; filter(); } });
  /* Folder headings, breadcrumbs, the sidebar and the title all navigate the same library history. */
  var toPage = function (e, k, fromIndex) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    var collapse = !!fromIndex && k === page && !q && isOpen(FOLDER[k]);
    if (q) { qi.value = ''; q = ''; }
    if (k !== page) { try { history[navigate](null, '', libHash(k)); } catch (x) { /* file:// in some browsers */ } }
    setPage(k, collapse); savedY = 0; main.scrollTop = 0;
  };
  index.addEventListener('click', function (e) {
    var tg = e.target.closest('[data-tog]');
    if (tg) { var T = FOLDER[tg.closest('.xf').getAttribute('data-key')]; setBranch(isOpen(T) ? T.parent : T); return; }
    var a = e.target.closest('.xa'); if (a) toPage(e, a.getAttribute('data-key'), true);
  });
  $('#libHome').addEventListener('click', function (e) { toPage(e, ALL_PAGE); });
  $('.lb').addEventListener('click', function (e) {
    if (e.target.closest('[data-clear]')) { qi.value = ''; q = ''; filter(); return; }
    var more = e.target.closest('[data-more]');
    if (more) {
      var id = more.getAttribute('data-more'), full = !expanded.has(id);
      if (full) expanded.add(id); else expanded.delete(id);
      more.setAttribute('aria-expanded', String(full));
      $('span', more).textContent = full ? 'Show less' : 'Show all';
      $$('.c', more.closest('.folder-group')).slice(PREVIEW_LIMIT).forEach(function (c) { c.hidden = !full; });
      return;
    }
    var link = e.target.closest('[data-page]');
    if (link) {
      toPage(e, link.getAttribute('data-page'));
      if (e.defaultPrevented && !e.detail) $('h2', heading).focus({ preventScroll: true });
      return;
    }
    var c = e.target.closest('.c');
    if (c) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;   /* a new tab: the browser opens the #id */
      e.preventDefault(); go(c.getAttribute('data-id'));
    }
  });
  /* the index marks the page that is open */
  var markPage = function () { $$('.xa', index).forEach(function (a) { var on = a.getAttribute('data-key') === page; a.setAttribute('aria-current', String(on)); a.parentNode.classList.toggle('on', on); }); };
  var setPage = function (k, collapse) {
    var to = k === ALL_PAGE || FOLDER[k] ? k : ALL_PAGE, changed = to !== page;
    page = to; markPage();
    if (page !== ALL_PAGE && (changed || collapse !== undefined)) {
      var F = FOLDER[page];
      setBranch(F.kids.length && !collapse ? F : F.parent);
    }
    if (main.firstChild) filter();
    if (changed) { savedY = 0; main.scrollTop = 0; }
  };

  /* ---------- live previews ---------- */
  /* The grid sets card width. Scale each 1440px frame to its actual preview. */
  var previewSize = new ResizeObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.contentRect.width) entry.target.style.setProperty('--s', String(entry.contentRect.width / 1440));
    });
  });
  var mounted = new Map(), queue = [], loading = 0, MAX_LOADING = 3, MAX_MOUNTED = 28;
  var near = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) mount(en.target); }); }, { root: main, rootMargin: '600px 0px' });
  var far = new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) unmount(en.target); }); }, { root: main, rootMargin: '1800px 0px' });
  var observe = function () { $$('.c', main).forEach(function (c) { near.observe(c); far.observe(c); }); };
  var pause = function () {
    near.disconnect(); far.disconnect();
    /* Queued cards need to be eligible for mounting again when returning to an expanded group. */
    queue.forEach(function (job) { if (!job.dead) mounted.delete(job.el); });
    queue = [];
  };
  var dist = function (el) { var r = el.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2) + Math.abs(r.left + r.width / 2 - innerWidth / 2) * 0.5; };
  var mount = function (el) {
    if (mounted.has(el)) return;
    var job = { el: el, s: BY[el.getAttribute('data-id')], box: $('.c-pv', el), frame: null, dead: false };
    mounted.set(el, job); queue.push(job); pump();
    if (mounted.size > MAX_MOUNTED) {
      var f1 = null, d1 = -1; mounted.forEach(function (j) { var d = dist(j.el); if (d > d1) { d1 = d; f1 = j.el; } }); if (f1 && f1 !== el) unmount(f1);
    }
  };
  var unmount = function (el) {
    var job = mounted.get(el); if (!job) return;
    job.dead = true; mounted.delete(el); previewSize.unobserve(job.box);
    if (job.frame) { job.frame.remove(); job.finish(); }
    el.classList.remove('ready');
  };
  var pump = function () {
    queue = queue.filter(function (j) { return !j.dead; });
    queue.sort(function (a, b) { return dist(a.el) - dist(b.el); });
    while (loading < MAX_LOADING && queue.length) load(queue.shift());
  };
  var load = function (job) {
    var f = document.createElement('iframe'), done = false;
    loading++;
    var finish = function () { if (done) return; done = true; clearTimeout(guard); loading--; if (!job.dead) job.el.classList.add('ready'); pump(); };
    var guard = setTimeout(finish, 12000);
    f.title = job.s.label; f.setAttribute('tabindex', '-1'); f.setAttribute('aria-hidden', 'true'); f.inert = true;
    f.addEventListener('load', function () { quiet(f); setTimeout(finish, 120); });
    f.src = srcOf(job.s, API.theme());
    job.finish = finish; job.frame = f; job.box.appendChild(f); previewSize.observe(job.box);
  };
  /* Keep a preview focusing something as it loads from scrolling the library. */
  var lastInput = 0, savedY = 0;
  var own = function () { lastInput = Date.now(); };
  ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'].forEach(function (t) { addEventListener(t, own, { passive: true, capture: true }); });
  var byUser = function () { return Date.now() - lastInput < 1200; };
  main.addEventListener('scroll', function () {
    if (!root.classList.contains('lib-on')) return;
    if (byUser() || document.activeElement === qi) savedY = main.scrollTop; else if (Math.abs(main.scrollTop - savedY) > 1) main.scrollTop = savedY;
  }, { passive: true });
  var quiet = function (f) {
    try { var w = f.contentWindow, H = w.HTMLElement.prototype, of = H.focus; H.focus = function () { try { of.call(this, { preventScroll: true }); } catch (x) { /* */ } }; w.Element.prototype.scrollIntoView = function () {}; } catch (e) { /* another origin (file://) */ }
  };

  /* ---------- the bar ---------- */
  var ICON_SCREEN = '<svg class="sb-screen-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" aria-hidden="true"><rect x="1.25" y="2.25" width="13.5" height="9.5" rx="1.75"/><path d="M8 12v2m-2.75 0h5.5"/></svg>';
  var where = $('#sbWhere');
  var sidebar;
  var drawBar = function (s) {
    var live = s.kind !== 'archived', m = s.main;
    var parts = chain(s.row).filter(function (F) { return F !== ARC_F; });
    /* The bar names the selection too, so the path still reads without the inspector. */
    if (parts.length && parts[parts.length - 1].label === m.label) parts.pop();
    var crumbs = parts.map(function (F, i) {
      return '<a href="' + esc(libHash(F.id)) + '" data-lib="' + esc(F.id) + '">' + (i === 0 ? ICON_F : '') + esc(F.label) + '</a>';
    }).join(CHEV);
    where.innerHTML = (crumbs ? '<span class="sb-crumb">' + crumbs + '</span>' + CHEV : '') +
      '<span class="sb-name">' + ICON_SCREEN + esc(m.label) + '</span>' +
      (s !== m ? CHEV + '<span class="sb-name">' + esc(s.label) + '</span>' : '') +
      (live ? '' : '<span class="sb-tag">archived</span>');
    /* Earlier designs stay in the same list as their live screen. */
    var owner = live ? s : liveOf(s), current = owner && owner.main;
    var earlier = current ? cardScreens(current).flatMap(function (x) { return versionsOf[x.id] || []; }) : [s];
    sidebar.show(current, s, earlier);
  };
  $('#sb').addEventListener('click', function (e) {
    var l = e.target.closest('[data-lib]');
    if (l) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); qi.value = ''; q = ''; savedY = 0; toLibrary(true, l.getAttribute('data-lib')); }
  });
  $('#sbBack').addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); toLibrary(true); });
  SHELL.onShow = function (s) { if (s.row) drawBar(s); };

  /* ---------- routing: #library or nothing = every live top folder; #library/<folder id> = that folder's page
     (archive: the Archive); a screen's #id (or one of its also: ids) = that screen ---------- */
  var mode = '';
  var showLibrary = function () {
    if (mode === 'lib') return;
    mode = 'lib'; SHELL.paused = true; if (SHELL.endPresentation) SHELL.endPresentation(); root.classList.add('lib-on'); document.title = 'Design Workflow Template · All screens';
    if (SHELL.onMode) SHELL.onMode('lib');
    paintTheme();
    if (!main.firstChild) filter(); else { observe(); tellPreviews(); }
    main.scrollTop = savedY;   /* savedY is where the guard holds the page, so this one is ours */
  };
  var showScreen = function (id) {
    if (mode === 'lib') { savedY = main.scrollTop; pause(); }
    mode = 'screen'; SHELL.paused = false; root.classList.remove('lib-on');
    if (SHELL.onMode) SHELL.onMode('screen');
    API.open(id);
  };
  var route = function () {
    var h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) { /* bad hash */ }
    if (!h || h === 'library') { setPage(ALL_PAGE); showLibrary(); return; }
    if (h.indexOf('library/') === 0) { setPage(h.slice(8)); showLibrary(); return; }
    var s = API.find(h);
    if (s) {
      var c = API.current();
      if (mode === 'screen' && c && c === s) return;
      showScreen(h); return;
    }
    try { history.replaceState(null, '', '#library'); } catch (e) { /* file:// in some browsers */ }
    setPage(ALL_PAGE); showLibrary();
  };
  var go = function (id) { try { history[navigate](null, '', '#' + id); } catch (e) { location.hash = id; return; } route(); };
  var replaceTo = function (h) { try { history.replaceState(null, '', '#' + h); } catch (e) { /* */ } route(); };
  var toLibrary = function (push, target) { var h = libHash(target || page); try { history[push ? navigate : 'replaceState'](null, '', h); } catch (e) { location.hash = h.slice(1); return; } route(); };
  addEventListener('popstate', route);
  addEventListener('hashchange', route);

  /* ---------- keys ---------- */
  document.addEventListener('keydown', function (e) {
    var typing = e.target.closest && e.target.closest('input, textarea, select');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (mode !== 'lib') toLibrary(true); qi.focus(); qi.select(); return; }
    if (mode === 'lib') { if (e.key === '/' && !typing) { e.preventDefault(); qi.focus(); } return; }
    if (typing || e.target.closest('.cm')) return;   /* .cm: the comments panel keeps its own keys */
    if (e.key === 'Escape') { e.preventDefault(); toLibrary(true); return; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      var s = API.current(); if (!s || !s.row) return;
      var row = sidebar.items, i = row.indexOf(s), n = row[i + (e.key === 'ArrowRight' ? 1 : -1)];
      if (n) { e.preventDefault(); replaceTo(n.id); }
    }
  });

  sidebar = SHELL.createNavigator({ folder: ICON_F, chevron: CHEV, screen: variantIcon, archive: variantIcon('archived') }, esc, replaceTo);
  renderIndex(); paintTheme(); route();
})();
