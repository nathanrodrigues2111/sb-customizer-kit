/* The frame under the bar (index.html). The page sets, before loading this:
     SHELL.folders  the project's map (FOLDERS from <project>/screens.js)
     SHELL.base     the project's folder, relative to the page ('../project/', or '../<name>/' with ?project=<name>)
     SHELL.framed   whether the app runs inside another page (a mock in a library card or in another app's viewer)
   This file loads a screen into #frame, keeps the phone width and the theme, and follows the screen
   when a link inside it opens another one. It draws nothing itself: library.js draws the library and the bar, does the
   routing, and gets SHELL.api (open a screen by id, the screen on show, a screen's URL, the theme) and two hooks,
   SHELL.onShow(screen) after every show and SHELL.onTheme(theme) after every theme change.

   It walks the folder tree once: every folder gets parent, depth (0 at the top) and arc (inside the Archive), and
   always has folders and screens arrays; every screen gets folder. SHELL.api.folders lists them all in tree order.
   A screen's file is SHELL.base + 'screens/' + file, or SHELL.base + 'archive/' + file inside the Archive.
   A state can be the same file in another condition: q:'sort=name' (a query, without ?) and hash:'#filtered' are
   added whenever it is opened. also:['old-id'] keeps old #links opening a screen.
   Screens tell the shell what they show by postMessage {type:'ps-screen', path}; the theme goes to them as
   ?theme= on load and {type:'ps-theme', theme} after. */
(function () {
  'use strict';
  var root = document.documentElement, frame = document.getElementById('frame'), stage = document.getElementById('stage');
  var THEME_KEY = 'ps-theme';
  var ALL = [], FOLDERS = [];
  var walk = function (f, parent, arc) {
    f.parent = parent; f.depth = parent ? parent.depth + 1 : 0; f.arc = arc;
    f.folders = f.folders || []; f.screens = f.screens || [];
    FOLDERS.push(f);
    f.screens.forEach(function (s) { s.folder = f; ALL.push(s); });
    f.folders.forEach(function (c) { walk(c, f, arc); });
  };
  SHELL.folders.forEach(function (f) { walk(f, null, f.id === 'archive'); });
  var is = function (x, id) { return x.id === id || (x.also || []).indexOf(id) > -1; };
  var find = function (id) { return ALL.find(function (x) { return is(x, id); }) || null; };

  /* index.html applies the initial theme. A framed app can change its own theme without changing its host's (they
     share sessionStorage), and follows its host's theme changes. */
  var theme = function () { return root.getAttribute('data-theme') || 'system'; };
  var themeNow = function () { return root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); };
  /* 'light', 'dark', or anything else for Auto (follow the system) */
  var setTheme = function (t) {
    var on = t === 'light' || t === 'dark';
    if (on) root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
    if (!SHELL.framed) {
      try { if (on) sessionStorage.setItem(THEME_KEY, t); else sessionStorage.removeItem(THEME_KEY); } catch (e) { /* no storage */ }
    }
    try { frame.contentWindow.postMessage({ type: 'ps-theme', theme: on ? t : 'system' }, '*'); } catch (e) { /* no screen */ }
    if (SHELL.onTheme) SHELL.onTheme(on ? t : 'system');
  };
  if (SHELL.framed) {
    addEventListener('message', function (e) {
      if (e.source === parent && e.data && e.data.type === 'ps-theme') setTheme(e.data.theme);
    });
  }

  /* a screen's path and URL: its folder and file, then its state's query (q, plus any extra params) and #hash */
  var path = function (s) { return SHELL.base + (s.folder.arc ? 'archive/' : 'screens/') + s.file; };
  var url = function (s, extra) { var q = [s.q, extra].filter(Boolean).join('&'); return path(s) + (q ? '?' + q : '') + (s.hash || ''); };
  /* Pass system explicitly too: the mock may follow the system while its host forces a theme. */
  var src = function (s) { return url(s, 'v=' + Date.now() + '&theme=' + theme()); };
  /* the frame's page is replaced, not added to the history, so the browser's Back leaves the screen (to the library)
     rather than stepping through every state seen */
  var load = function (u) { try { frame.contentWindow.location.replace(u); return; } catch (e) { /* not reachable yet */ } frame.src = u; };

  var cur = null;
  /* fromWin: the frame already navigated to this screen itself (a link inside it), so it isn't reloaded */
  var show = function (s, fromWin) {
    cur = s;
    if (fromWin !== frame.contentWindow) load(src(s));
    if (location.hash.slice(1) !== s.id) history.replaceState(null, '', '#' + s.id);
    document.title = s.label + ' · ' + s.folder.label + ' · Design Workflow Template';
    if (SHELL.onShow) SHELL.onShow(s);
  };

  /* A link inside a screen navigates the frame; the screen reports its path and the bar follows. Paths are compared
     without .html and a folder's index, so a host with clean URLs still matches. A screen that is the same file as
     the one on show (a state by hash or query) keeps the bar where it is. */
  addEventListener('message', function (e) {
    if (!e.data || e.data.type !== 'ps-screen' || e.source !== frame.contentWindow || SHELL.paused) return;
    var bare = function (p) { return String(p || '').replace(/\.html$/, '').replace(/\/index$/, '/'); };
    var abs = function (x) { try { return bare(decodeURI(new URL(path(x), location.href).pathname)); } catch (er) { return ''; } };
    var P = ''; try { P = bare(decodeURI(e.data.path || '')); } catch (er) { return; }
    if (!P || (cur && abs(cur) === P)) return;
    var hit = ALL.find(function (x) { return abs(x) === P && !x.q && !x.hash; }) || ALL.find(function (x) { return abs(x) === P; });
    if (hit) show(hit, e.source);
  });

  /* phone width: the toolbar's Desktop and Phone buttons (shell/viewer.js) call setPhone */
  var setPhone = function (on) { stage.classList.toggle('phone', on); };
  if (SHELL.params.get('phone') === '1') setPhone(true);   /* a preset for mocks of the viewer */
  document.getElementById('theme').addEventListener('click', function () { setTheme(themeNow() === 'dark' ? 'light' : 'dark'); });

  SHELL.api = {
    open: function (id) { var s = find(id); if (s) show(s); },
    find: find,
    current: function () { return cur; },
    screens: ALL,
    folders: FOLDERS,
    frame: function () { return frame; },
    path: path, url: url,
    setPhone: setPhone,
    theme: theme,
    setTheme: setTheme
  };
})();
