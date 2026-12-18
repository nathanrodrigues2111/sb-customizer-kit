/* Comments on the screens (index.html; styled by comments/comments.css). Loaded last: after library.js, comments/lib.js
   (anchoring, text, time) and comments/store.js (where comments are kept).

   The inspector's Comments tab (or C) shows the panel beside the screen (shell/viewer.js holds the tabs).
   While it is open the screen's pins show over it: selecting a pin opens its thread, selecting a thread scrolls the screen to its
   pin. The composer is at the panel's foot: one field ("Add a comment") that opens, when focused, into the text, an
   email (required, remembered in this browser) and a Pin toggle. With Pin on, a click on the screen places the pin
   (another click moves it; Pin off takes it away); only then, and only while the composer is open, are clicks on the
   screen caught, so links in a screen work as always otherwise. Posting with no pin placed makes an unpinned comment.
   Everything is per screen id (with its also: ids), so a state or a version has its own comments.

   Screen pages are never edited: each time a page loads in the frame (same origin), this file adds listeners to it for
   clicks, scrolls and resizes, and a crosshair cursor while a pin is being placed. Pins are buttons in #cmLayer, a
   layer the size of the frame over it, placed from their anchors (CommentLib.place) on every scroll, resize, redraw.
   The threads refetch every few seconds while a screen is open, so people on one server see each other's comments.
   In the library, a card with open threads gets a small count badge (search reads data-find, which it leaves alone).
   Keys: C shows the Comments tab. Esc closes what is open, innermost first (a delete question, an edit, the
   composer), then goes back to the Variants tab. Cmd/Ctrl+Enter posts.
   Text in the panel is kept to labels: status messages are spoken (role=status) and only errors are shown. */
(function () {
  'use strict';
  var API = SHELL.api, L = CommentLib, esc = L.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement, frame = API.frame();
  var store = CommentsStore.open();
  var EMAIL_KEY = 'ps-cm-email', POLL_SCREEN = 6000, POLL_LIB = 30000;
  var MOD = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '') ? '⌘' : 'Ctrl+';
  var BUBBLE = '<svg class="ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" aria-hidden="true"><path d="M3.25 3h9.5c.69 0 1.25.56 1.25 1.25v5.5c0 .69-.56 1.25-1.25 1.25H7.5L4.5 13.5V11H3.25C2.56 11 2 10.44 2 9.75v-5.5C2 3.56 2.56 3 3.25 3Z"/></svg>';
  var LINES = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4.5 6h7M4.5 9.5h4.5"/></svg>';
  /* the empty states: a placeholder screen card (the skeleton look of the screens) with a pin on it; when everything
     is resolved, the pin carries a check */
  var art = function (done) {
    return '<svg class="cm-art" viewBox="0 0 96 72" aria-hidden="true">' +
      '<rect class="a-frame" x="6" y="10" width="84" height="56" rx="10"/>' +
      '<rect class="a-card" x="14" y="18" width="68" height="40" rx="6"/>' +
      '<rect class="a-sk" x="21" y="25" width="22" height="4" rx="2"/><rect class="a-sk lo" x="21" y="34" width="40" height="3" rx="1.5"/>' +
      '<rect class="a-sk lo" x="21" y="41" width="30" height="3" rx="1.5"/><rect class="a-well" x="21" y="48" width="54" height="4" rx="2"/>' +
      '<g class="a-pin' + (done ? ' done' : '') + '"><path d="M58 22a10 10 0 0 1 20 0 10 10 0 0 1-10 10h-8a2 2 0 0 1-2-2Z"/>' +
      (done ? '<path class="a-mark" d="m63.5 22 3 3 5.5-6"/>' : '<circle class="a-dot" cx="68" cy="22" r="2.5"/>') + '</g></svg>';
  };

  var btnN = $('#cmTabN'), panel = $('#cm'), list = $('#cmList'), statusEl = $('#cmStatus'), layer = $('#cmLayer');
  var countEl = $('#cmCount'), resBtn = $('#cmShowRes'), resN = $('#cmResN'), localEl = $('#cmLocal');
  var form = $('#cmNew'), ta = $('#cmText'), more = $('#cmMore'), emailIn = $('#cmEmail'), pinBtn = $('#cmPin'), pinN = $('#cmPinN');

  var S = {
    mode: root.classList.contains('lib-on') ? 'lib' : 'screen',
    screen: null,      /* the screen on show */
    threads: [],       /* its threads, oldest first */
    sig: '',           /* the list as last fetched, so an unchanged one is not redrawn */
    loaded: false, err: '',
    on: false,         /* the panel is open (and the pins show) */
    reach: true,       /* the frame's page can be reached (same origin); without it, no pins */
    sel: null,         /* the open thread's id */
    showRes: false,    /* resolved threads shown */
    compose: false,    /* the composer is open */
    pin: { on: false, anchor: null },   /* the composer's Pin toggle and where it was placed */
    editing: null,     /* the comment being edited */
    asking: null,      /* the comment whose Delete asks to be sure */
    drafts: {},        /* what has been typed in the threads, by field (data-k), so a redraw keeps it */
    pending: false     /* a fetched change waiting for someone to leave the field they type in */
  };

  /* ---------- who: an email, remembered in this browser. An older version kept a name: it is not an email, so it
     is dropped and the field starts empty. ---------- */
  var memEmail = '';
  try { localStorage.removeItem('ps-cm-name'); } catch (e) { /* no storage */ }
  var getEmail = function () { try { return (localStorage.getItem(EMAIL_KEY) || '').trim(); } catch (e) { return memEmail; } };
  var setEmail = function (v) { memEmail = v; try { localStorage.setItem(EMAIL_KEY, v); } catch (e) { /* this page load only */ } };
  var okEmail = function (v) { return CommentsStore.isEmail(v); };
  /* shown as the part before the @; the whole address on hover */
  var who = function (a) { var i = String(a).indexOf('@'); return i > 0 ? a.slice(0, i) : a; };
  var whoHtml = function (a) { return '<span class="cm-who" title="' + esc(a) + '">' + esc(who(a)) + '</span>'; };

  /* ---------- small parts ---------- */
  var byId = function (id) { return S.threads.find(function (t) { return t.id === id; }) || null; };
  var shown = function () { return S.threads.filter(function (t) { return S.showRes || !t.resolved; }); };
  var openCount = function () { return S.threads.filter(function (t) { return !t.resolved; }).length; };
  var plural = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); };
  var nextN = function () { return S.threads.reduce(function (m, t) { return t.n > m ? t.n : m; }, 0) + 1; };
  var timeHtml = function (iso) { return '<time datetime="' + esc(iso) + '" title="' + esc(L.exact(iso)) + '">' + esc(L.ago(iso)) + '</time>'; };
  var badge = function (t) { return t.anchor ? '<span class="cm-pn' + (t.resolved ? ' res' : '') + '" aria-hidden="true">' + t.n + '</span>' : '<span class="cm-pn gen' + (t.resolved ? ' res' : '') + '" aria-hidden="true">' + LINES + '</span>'; };
  var typingInList = function () { var a = document.activeElement; return !!a && list.contains(a) && /^(TEXTAREA|INPUT)$/.test(a.tagName); };
  var smooth = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; };
  var presenting = false;
  var capturing = function () { return !presenting && S.on && S.compose && S.pin.on && S.reach; };
  /* spoken, not shown; errors are shown too */
  var sayT = 0;
  var say = function (msg, bad) {
    clearTimeout(sayT); statusEl.textContent = msg || ''; statusEl.classList.toggle('bad', !!bad);
    if (msg && !bad) sayT = setTimeout(function () { statusEl.textContent = ''; }, 4000);
  };
  /* focus the control with this data-k (and put its thread in view, unless stay: a redraw putting focus back) */
  var focusKey = function (k, a, b, stay) {
    var el = panel.querySelector('[data-k="' + k + '"]');
    if (!el || el.disabled) return false;
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    if (a != null && el.setSelectionRange) { try { el.setSelectionRange(a, b); } catch (e) { /* not a text field */ } }
    var li = !stay && el.closest('.cm-t'); if (li) li.scrollIntoView({ block: 'nearest' });
    return true;
  };
  var fill = function (box) { $$('textarea[data-k], input[data-k]', box).forEach(function (el) { var v = S.drafts[el.getAttribute('data-k')]; if (v != null) el.value = v; }); };
  var area = function (k, label, ph, rows) { return '<textarea class="cm-field" data-k="' + k + '" aria-label="' + label + '"' + (ph ? ' placeholder="' + ph + '"' : '') + ' rows="' + rows + '" maxlength="4000"></textarea>'; };
  var emailField = function (k) { return '<input class="cm-field" type="email" data-k="' + k + '" placeholder="Email" aria-label="Email" autocomplete="email" maxlength="254" spellcheck="false">'; };

  /* ---------- the open count on the Comments tab ---------- */
  var renderBar = function () {
    var n = S.loaded ? openCount() : 0;
    btnN.textContent = n ? String(n) : '';
  };

  /* ---------- the threads ---------- */
  var commentHtml = function (t, c, i) {
    var h = '<div class="cm-c" data-c="' + c.id + '">';
    if (i) h += '<div class="cm-m">' + whoHtml(c.author) + timeHtml(c.created) + '</div>';
    if (S.editing === c.id) {
      return h + '<form class="cm-form" data-form="edit" data-t="' + t.id + '" data-c="' + c.id + '" novalidate>' + area('ed:' + c.id, 'Edit your comment', '', 3) +
        '<div class="cm-row"><button type="button" class="sb-tool" data-act="edit-no" data-k="edn:' + c.id + '">Cancel</button><button type="submit" class="sb-tool pri" data-k="edy:' + c.id + '" title="' + MOD + 'Enter">Save</button></div></form></div>';
    }
    h += '<div class="cm-tx">' + L.linkify(c.text) + '</div>';
    if (S.asking === c.id) {
      return h + '<div class="cm-ask" role="group" aria-label="Delete?"><span>' + (i ? 'Delete?' : 'Delete thread?') + '</span>' +
        '<button type="button" class="sb-tool bad" data-act="del-yes" data-k="dy:' + c.id + '">Delete</button><button type="button" class="sb-tool" data-act="del-no" data-k="dn:' + c.id + '">Keep</button></div></div>';
    }
    var bits = (c.edited ? '<span class="cm-ed" title="' + esc(L.exact(c.edited)) + '">edited</span>' : '') +
      (c.mine ? '<button type="button" class="cm-lk" data-act="edit" data-k="ed-go:' + c.id + '" aria-label="Edit your ' + (i ? 'reply' : 'comment') + '">Edit</button>' +
        '<button type="button" class="cm-lk" data-act="del" data-k="del:' + c.id + '" aria-label="Delete your ' + (i ? 'reply' : 'comment') + '">Delete</button>' : '');
    return h + (bits ? '<div class="cm-acts">' + bits + '</div>' : '') + '</div>';
  };
  var threadHtml = function (t) {
    var open = S.sel === t.id, c0 = t.comments[0], more = t.comments.length - 1;
    var h = '<li class="cm-t' + (open ? ' on' : '') + (t.resolved ? ' res' : '') + '" data-t="' + t.id + '">' +
      '<button type="button" class="cm-th" data-act="sel" data-k="th:' + t.id + '" aria-expanded="' + open + '"' + (open ? ' aria-controls="cmb-' + t.id + '"' : '') + '>' +
      '<span class="sr">' + (t.anchor ? 'Pin ' + t.n : 'Comment') + (t.resolved ? ', resolved' : '') + ': </span>' + badge(t) +
      '<span class="cm-m">' + whoHtml(c0.author) + timeHtml(c0.created) + (!open && more ? '<span class="cm-rc">' + BUBBLE + more + '<span class="sr"> ' + (more === 1 ? 'reply' : 'replies') + '</span></span>' : '') + '</span>' +
      (open ? '' : '<span class="cm-sum">' + esc(c0.text) + '</span>') +
      '</button>';
    if (open) {
      var mail = getEmail();
      h += '<div class="cm-tb" id="cmb-' + t.id + '">' + t.comments.map(function (c, i) { return commentHtml(t, c, i); }).join('') +
        '<form class="cm-form cm-reply" data-form="reply" data-t="' + t.id + '" novalidate>' + area('re:' + t.id, 'Reply', 'Reply', 1) + (mail ? '' : emailField('em:' + t.id)) +
        '<div class="cm-row"><button type="button" class="sb-tool" data-act="resolve" data-k="res:' + t.id + '">' + (t.resolved ? 'Reopen' : 'Resolve') + '</button>' +
        '<button type="submit" class="sb-tool pri" data-k="re-go:' + t.id + '" title="' + MOD + 'Enter">Reply</button></div></form></div>';
    }
    return h + '</li>';
  };
  var renderList = function () {
    var ae = document.activeElement, k = ae && list.contains(ae) ? ae.getAttribute('data-k') : null, a = null, b = null;
    if (k && typeof ae.selectionStart === 'number') { a = ae.selectionStart; b = ae.selectionEnd; }
    var res = S.threads.length - openCount();
    if (!res) S.showRes = false;
    var ts = shown(), top = list.scrollTop, h = '';
    if (S.loaded && !S.threads.length) h = '<li class="cm-empty">' + art(false) + '<p>No comments yet</p></li>';
    else if (S.loaded && !ts.length) h = '<li class="cm-empty">' + art(true) + '<p>All resolved</p></li>';
    else h = ts.map(threadHtml).join('');
    list.innerHTML = h; fill(list); list.scrollTop = top;
    if (k) focusKey(k, a, b, true);
    var open = openCount();
    countEl.innerHTML = S.loaded && open ? open + '<span class="sr"> open</span>' : '';
    resBtn.hidden = !res; resN.textContent = res ? String(res) : ''; resBtn.setAttribute('aria-pressed', String(S.showRes));
    localEl.hidden = store.mode !== 'local';
  };

  /* ---------- the composer ---------- */
  var renderComposer = function () {
    var placed = S.pin.on && !!S.pin.anchor;
    form.classList.toggle('open', S.compose);
    more.hidden = !S.compose;
    if (S.compose && !emailIn.value) emailIn.value = getEmail();
    pinBtn.disabled = !S.reach;
    pinBtn.setAttribute('aria-pressed', String(S.pin.on));
    pinBtn.setAttribute('aria-label', placed ? 'Pin ' + nextN() + ', placed' : 'Pin');
    pinBtn.title = !S.reach ? 'Pins need the screens served' : placed ? 'Click the screen to move it' : S.pin.on ? 'Click the screen' : 'Pin to the screen';
    pinN.textContent = placed ? String(nextN()) : '';
    mark(); renderPins();
  };
  var noOpen = false;   /* a focus we cause ourselves (Esc keeping focus in the field) does not reopen it */
  var expand = function () { if (S.compose || noOpen) return; S.compose = true; renderComposer(); };
  var collapse = function (refocus) {
    if (!S.compose) return false;
    S.compose = false; renderComposer();
    if (refocus) { noOpen = true; ta.focus(); noOpen = false; }
    return true;
  };
  ta.addEventListener('focus', expand);
  ta.addEventListener('click', expand);
  ta.addEventListener('input', expand);
  pinBtn.addEventListener('click', function () {
    S.pin.on = !S.pin.on;
    if (!S.pin.on) S.pin.anchor = null;
    renderComposer();
  });
  $('#cmCancel').addEventListener('click', function () { collapse(true); });
  /* leaving an empty composer (not to place a pin) closes it */
  form.addEventListener('focusout', function () {
    setTimeout(function () {
      if (!S.compose || form.contains(document.activeElement) || S.pin.on || ta.value.trim()) return;
      if (frame.contains(document.activeElement) || document.activeElement === frame) return;
      collapse(false);
    }, 0);
  });

  /* ---------- the pins, over the frame ---------- */
  var docOf = function () { try { var d = frame.contentDocument; return d && d.documentElement ? d : null; } catch (e) { return null; } };
  var renderPins = function () {
    var h = '';
    layer.hidden = !S.on || !S.reach;
    if (S.on && S.reach) {
      shown().forEach(function (t) {
        if (!t.anchor) return;
        var c0 = t.comments[0], gist = who(c0.author) + ': ' + (c0.text.length > 90 ? c0.text.slice(0, 90) + '…' : c0.text);
        h += '<button type="button" class="cm-pin' + (t.id === S.sel ? ' on' : '') + (t.resolved ? ' res' : '') + '" data-t="' + t.id + '" aria-label="' + esc('Pin ' + t.n + (t.resolved ? ', resolved' : '') + '. ' + gist) + '" title="' + esc(gist) + '">' + t.n + '</button>';
      });
      if (S.compose && S.pin.on && S.pin.anchor) h += '<span class="cm-pin draft" data-t="" aria-hidden="true">' + nextN() + '</span>';
    }
    var ae = document.activeElement, had = ae && layer.contains(ae) ? ae.getAttribute('data-t') : null;
    layer.innerHTML = h;
    place();
    var back = had && $('.cm-pin[data-t="' + had + '"]', layer);   /* a redraw keeps a focused pin focused */
    if (back) back.focus({ preventScroll: true });
  };
  var raf = 0;
  var place = function () {
    raf = 0;
    if (layer.hidden || !layer.firstChild) return;
    var d = docOf(); if (!d) return;
    var w = d.defaultView;
    $$('.cm-pin', layer).forEach(function (p) {
      var id = p.getAttribute('data-t'), t = id ? byId(id) : null, a = id ? t && t.anchor : S.pin.anchor;
      if (!a) return;
      var at = L.place(a, d, w);
      p.style.transform = 'translate(' + Math.round(at.x) + 'px, ' + Math.round(at.y) + 'px)';
    });
  };
  var schedule = function () { if (!raf) raf = requestAnimationFrame(place); };
  /* how much of the frame shows (the sheet covers its foot at phone width) */
  var seen = function () {
    var fb = frame.getBoundingClientRect(), h = fb.height;
    if (!panel.hidden && getComputedStyle(panel).position === 'fixed') h = Math.min(h, panel.getBoundingClientRect().top - fb.top);
    return Math.max(80, h);
  };
  /* scroll the screen to a thread's pin (when it is out of sight), and mark it */
  var reveal = function (t) {
    var d = docOf(); if (!d || !t || !t.anchor) return;
    var w = d.defaultView, de = d.documentElement, at = L.place(t.anchor, d, w), vh = seen(), vw = de.clientWidth;
    if (at.y < 40 || at.y > vh - 16 || at.x < 0 || at.x > vw) {
      w.scrollTo({ left: w.scrollX + (at.x < 0 || at.x > vw ? at.x - vw / 2 : 0), top: w.scrollY + at.y - vh * 0.4, behavior: smooth() });
    }
    var p = $('.cm-pin[data-t="' + t.id + '"]', layer);
    if (p) { p.classList.remove('pulse'); void p.offsetWidth; p.classList.add('pulse'); }
  };

  /* ---------- the frame's page: listen to it, never change it ---------- */
  var hooked = null;
  /* During placement, clicks over a nested preview must land on its box in the reviewed document. */
  var CURSOR = 'html.ps-cm-on, html.ps-cm-on * { cursor: crosshair !important; } html.ps-cm-on { -webkit-user-select: none; user-select: none; } html.ps-cm-on iframe { pointer-events: none; }';
  var mark = function () { var d = docOf(); if (d) d.documentElement.classList.toggle('ps-cm-on', capturing()); };
  /* placing a pin: a press on the screen does nothing of its own (no focus, no selection, no link) */
  var swallow = function (e) { if (capturing()) { e.preventDefault(); e.stopPropagation(); } };
  var onScreenClick = function (e) {
    if (!capturing()) return;
    e.preventDefault(); e.stopPropagation();
    var el = e.target, d = el.ownerDocument, de = d.documentElement, x = e.clientX, y = e.clientY;
    if (e.button) return;
    if (!e.detail && el.getBoundingClientRect) {   /* Enter on a focused element: pin its middle */
      var r = el.getBoundingClientRect(); x = r.left + Math.min(r.width / 2, 40); y = r.top + Math.min(r.height / 2, 20);
    } else if (x >= de.clientWidth || y >= de.clientHeight) return;   /* the scrollbar */
    S.pin.anchor = L.anchorAt(el, x, y, d.defaultView);
    renderComposer();
    noOpen = true; ta.focus({ preventScroll: true }); noOpen = false;   /* back to typing */
    say('Pin ' + nextN() + ' placed.');
  };
  var hook = function () {
    var d = docOf();
    if (!!d !== S.reach) { S.reach = !!d; if (!S.reach) S.pin = { on: false, anchor: null }; renderComposer(); }   /* another origin (file://) */
    if (!d || d === hooked) { mark(); schedule(); return; }
    hooked = d;
    var w = d.defaultView;
    d.addEventListener('click', onScreenClick, true);
    ['pointerdown', 'mousedown', 'mouseup', 'auxclick', 'dblclick'].forEach(function (t) { d.addEventListener(t, swallow, true); });
    d.addEventListener('scroll', schedule, { capture: true, passive: true });
    /* The embedded workflow handles its own composer and keyboard shortcuts. */
    if (!w.SHELL) d.addEventListener('keydown', onKeys, true);
    d.addEventListener('DOMContentLoaded', schedule);
    w.addEventListener('resize', schedule);
    w.addEventListener('load', schedule);
    try { new w.ResizeObserver(schedule).observe(d.documentElement); } catch (e) { /* scroll and resize still place the pins */ }
    var st = d.createElement('style'); st.setAttribute('data-ps-comments', ''); st.textContent = CURSOR;
    (d.head || d.documentElement).appendChild(st);
    mark(); schedule();
  };
  frame.addEventListener('load', hook);
  /* the screen's head script reports in before the page has loaded: listen from then on */
  addEventListener('message', function (e) { if (e.data && e.data.type === 'ps-screen' && e.source === frame.contentWindow) hook(); });

  /* ---------- the panel ---------- */
  var setOn = function (on) {
    on = !!on && S.mode === 'screen' && !!S.screen;
    if (on === S.on) return;
    S.on = on;
    panel.hidden = !on;
    if (!on && S.mode === 'lib') { S.compose = false; S.sel = null; S.editing = S.asking = null; say(''); }
    hook();
    renderComposer(); renderAll();
    if (on) refresh();
  };
  /* The inspector's tabs show and hide the panel. */
  SHELL.inspector.onChange = setOn;
  /* Suspend pin placement without discarding a draft during presentation. */
  SHELL.onPresentation = function (on) { presenting = on; mark(); };

  var renderAll = function () { S.pending = false; renderBar(); if (S.on) renderList(); renderPins(); };

  /* ---------- talking to the store ---------- */
  var upsert = function (t) {
    var i = S.threads.findIndex(function (x) { return x.id === t.id; });
    if (i < 0) S.threads.push(t); else S.threads[i] = t;
    S.sig = '';   /* the next fetch redraws whatever it brings */
  };
  var drop = function (id) { S.threads = S.threads.filter(function (x) { return x.id !== id; }); S.sig = ''; };
  var neighbour = function (id) { var ts = shown(), i = ts.findIndex(function (x) { return x.id === id; }), n = ts[i + 1] || ts[i - 1]; return n ? n.id : null; };
  var focusAfter = function (id) { if (!(id && focusKey('th:' + id))) { noOpen = true; ta.focus(); noOpen = false; } };
  var busy = function (f, on) { $$('button, textarea, input', f).forEach(function (b) { b.disabled = on; }); f.setAttribute('aria-busy', String(on)); };
  /* the email to post with: the form's field, else the remembered one; a bad one is pointed at */
  var emailFor = function (f) {
    var mi = $('input[type="email"]', f), v = mi ? mi.value.trim() : getEmail();
    if (okEmail(v)) { if (mi) mi.removeAttribute('aria-invalid'); return v.toLowerCase(); }
    if (mi) { mi.setAttribute('aria-invalid', 'true'); mi.focus(); }
    say('Enter a valid email.', true);
    return null;
  };

  var submit = function (f) {
    if (f.getAttribute('aria-busy') === 'true') return;
    var kind = f.getAttribute('data-form'), area_ = $('textarea', f), text = area_.value.trim();
    if (kind === 'new') expand();
    if (!text) { area_.focus(); return; }
    var mail = kind === 'edit' ? '' : emailFor(f);
    if (kind !== 'edit' && !mail) return;
    var s = S.screen, tid = f.getAttribute('data-t'), cid = f.getAttribute('data-c');
    var p = kind === 'new' ? store.start({ screen: s.id, author: mail, text: text, anchor: S.pin.on && S.pin.anchor || null })
      : kind === 'reply' ? store.reply(tid, { author: mail, text: text })
      : store.edit(tid, cid, text);
    busy(f, true);
    p.then(function (t) {
      if (mail) setEmail(mail);
      if (kind === 'new') { busy(f, false); ta.value = ''; S.pin = { on: false, anchor: null }; S.compose = false; }
      if (S.screen !== s) { renderComposer(); return; }
      upsert(t);
      if (kind === 'new') { S.sel = t.id; renderComposer(); }
      else if (kind === 'reply') { delete S.drafts['re:' + tid]; delete S.drafts['em:' + tid]; }
      else { S.editing = null; delete S.drafts['ed:' + cid]; }
      renderAll();
      if (kind === 'new') { focusKey('th:' + t.id); reveal(t); say('Posted.'); }
      else if (kind === 'reply') { focusKey('re:' + tid); say('Replied.'); }
      else { focusKey('ed-go:' + cid); say('Saved.'); }
    }, function (err) {
      if (!f.isConnected) { say(err.message, true); return; }
      busy(f, false); area_.focus(); say(err.message, true);
    });
  };
  var resolve = function (t) {
    var s = S.screen, to = !t.resolved, next = neighbour(t.id);
    store.resolve(t.id, to).then(function (n) {
      if (S.screen !== s) return;
      upsert(n);
      if (to && !S.showRes) { S.sel = null; renderAll(); focusAfter(next); say('Resolved.'); return; }
      renderAll(); focusKey('res:' + t.id); say(to ? 'Resolved.' : 'Reopened.');
    }, function (e) { say(e.message, true); });
  };
  var remove = function (t, cid) {
    var s = S.screen, next = neighbour(t.id);
    store.remove(t.id, cid).then(function (n) {
      if (S.screen !== s) return;
      S.asking = null;
      if (!n) { drop(t.id); if (S.sel === t.id) S.sel = null; renderAll(); focusAfter(next); say('Deleted.'); return; }
      upsert(n); renderAll(); focusKey('re:' + t.id); say('Deleted.');
    }, function (e) { S.asking = null; renderList(); say(e.message, true); });
  };
  var select = function (id, scrollScreen) {
    S.sel = id; S.editing = S.asking = null;
    renderList(); renderPins();
    if (id && scrollScreen) reveal(byId(id));
  };

  /* fetch the open screen's threads; a list that hasn't changed is not redrawn */
  var refresh = function () {
    var s = S.screen; if (!s) return;
    store.list([s.id].concat(s.also || [])).then(function (ts) {
      if (S.screen !== s) return;
      var first = !S.loaded;
      if (S.err) { S.err = ''; say(''); }
      S.loaded = true;
      var sig = JSON.stringify(ts);
      if (sig === S.sig && !first) return;
      S.sig = sig;
      S.threads = ts.filter(function (t) { return t && t.comments && t.comments.length; }).sort(function (a, b) { return a.created < b.created ? -1 : a.created > b.created ? 1 : 0; });
      var has = function (cid) { return S.threads.some(function (t) { return t.comments.some(function (c) { return c.id === cid; }); }); };
      if (S.sel && !byId(S.sel)) S.sel = null;
      if (S.editing && !has(S.editing)) S.editing = null;
      if (S.asking && !has(S.asking)) S.asking = null;
      if (S.compose) renderComposer();   /* the next pin number may have moved on */
      /* someone typing in a thread keeps their field: the list redraws when they leave it */
      if (typingInList() && byId(S.sel)) { S.pending = true; renderBar(); renderPins(); return; }
      renderAll();
    }, function (e) {
      if (S.screen !== s) return;
      S.err = e.message;
      say(S.err, true);
    });
  };

  /* ---------- the panel's controls ---------- */
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b || !panel.contains(b) || b.disabled) return;
    var act = b.getAttribute('data-act'), li = b.closest('.cm-t'), tid = li && li.getAttribute('data-t'), t = tid ? byId(tid) : null;
    var cEl = b.closest('.cm-c'), cid = cEl && cEl.getAttribute('data-c');
    var c = t && cid ? t.comments.find(function (x) { return x.id === cid; }) : null;
    switch (act) {
      case 'showres': S.showRes = !S.showRes; renderAll(); break;
      case 'sel': select(S.sel === tid ? null : tid, true); break;
      case 'resolve': if (t) resolve(t); break;
      case 'edit': if (c) { S.editing = cid; S.asking = null; S.drafts['ed:' + cid] = c.text; renderList(); focusKey('ed:' + cid, c.text.length, c.text.length); } break;
      case 'edit-no': S.editing = null; delete S.drafts['ed:' + cid]; renderList(); focusKey('ed-go:' + cid); break;
      case 'del': S.asking = cid; renderList(); focusKey('dn:' + cid); break;
      case 'del-no': S.asking = null; renderList(); focusKey('del:' + cid); break;
      case 'del-yes': if (t) remove(t, cid); break;
    }
  });
  panel.addEventListener('submit', function (e) { e.preventDefault(); submit(e.target); });
  list.addEventListener('input', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (k) S.drafts[k] = e.target.value; });
  panel.addEventListener('input', function (e) { if (e.target.removeAttribute) e.target.removeAttribute('aria-invalid'); });
  layer.addEventListener('click', function (e) {
    var p = e.target.closest('.cm-pin[data-t]'), id = p && p.getAttribute('data-t');
    if (!id) return;
    select(id, false); focusKey('th:' + id);
  });
  /* a thread and its pin light up together */
  var hl = function (id, on) {
    if (!id) return;
    var p = $('.cm-pin[data-t="' + id + '"]', layer), li = $('.cm-t[data-t="' + id + '"]', list);
    if (p) p.classList.toggle('hl', on); if (li) li.classList.toggle('hl', on);
  };
  var hover = function (box, sel) {
    box.addEventListener('mouseover', function (e) { var x = e.target.closest(sel); if (x) hl(x.getAttribute('data-t'), true); });
    box.addEventListener('mouseout', function (e) { var x = e.target.closest(sel); if (x && !x.contains(e.relatedTarget)) hl(x.getAttribute('data-t'), false); });
  };
  hover(list, '.cm-t'); hover(layer, '.cm-pin');
  list.addEventListener('focusin', function (e) { var x = e.target.closest('.cm-t'); if (x) hl(x.getAttribute('data-t'), true); });
  list.addEventListener('focusout', function (e) {
    var x = e.target.closest('.cm-t'); if (x && !x.contains(e.relatedTarget)) hl(x.getAttribute('data-t'), false);
    setTimeout(function () { if (S.pending && !typingInList()) { S.pending = false; if (S.on) renderList(); } }, 0);
  });

  /* ---------- keys (on the window, before library.js's, and in the frame's page) ---------- */
  var onKeys = function (e) {
    if (S.mode !== 'screen' || presenting) return;
    var t = e.target && e.target.closest ? e.target : null;
    var stop = function () { e.preventDefault(); e.stopPropagation(); };
    if (e.key === 'Escape') {
      if (e.defaultPrevented || !S.on) return;
      var f = t && t.closest('#cm form[data-form]');
      if (S.asking) { var a = S.asking; S.asking = null; renderList(); focusKey('del:' + a); return stop(); }
      if (S.editing) { var ed = S.editing; S.editing = null; delete S.drafts['ed:' + ed]; renderList(); focusKey('ed-go:' + ed); return stop(); }
      if (f && f.getAttribute('data-form') === 'reply') { focusKey('th:' + f.getAttribute('data-t')); return stop(); }
      if (collapse(true)) return stop();
      SHELL.inspector.showComments(false);
      $('#snVariantsTab').focus();
      return stop();
    }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      var fm = t && t.closest('#cm form[data-form]');
      if (fm) { stop(); submit(fm); }
      return;
    }
    if ((e.key === 'c' || e.key === 'C') && !e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat) {
      if (t && (t.isContentEditable || t.closest('input, textarea, select'))) return;
      stop();
      SHELL.inspector.showComments(true);
      if (S.on) { noOpen = true; ta.focus(); noOpen = false; }   /* ready to type; typing opens the composer */
    }
  };
  addEventListener('keydown', onKeys, true);

  /* ---------- the library: open-comment badges on the cards ---------- */
  var badges = function () {
    if (S.mode !== 'lib') return;
    store.list().then(function (ts) {
      if (S.mode !== 'lib') return;
      var n = {};
      /* The overview groups comments on states and versions under their main screen's card. */
      ts.forEach(function (t) { if (t.resolved) return; var s = API.find(t.screen), id = s ? s.main.id : t.screen; n[id] = (n[id] || 0) + 1; });
      $$('#libMain .c[data-id]').forEach(function (c) {
        var k = n[c.getAttribute('data-id')] || 0, b = $('.c-cm', c);
        if (!c.hasAttribute('data-al')) c.setAttribute('data-al', c.getAttribute('aria-label') || '');
        var al = c.getAttribute('data-al'), at = al.lastIndexOf('. Open the screen'), what = plural(k, 'open comment', 'open comments');
        if (!k) { if (b) b.remove(); c.setAttribute('aria-label', al); return; }
        if (!b) { b = document.createElement('span'); b.className = 'c-cm'; b.setAttribute('aria-hidden', 'true'); $('.c-cap', c).appendChild(b); }
        b.innerHTML = BUBBLE + '<span class="num">' + k + '</span>'; b.title = what;
        c.setAttribute('aria-label', at > -1 ? al.slice(0, at) + ', ' + what + al.slice(at) : al + ', ' + what);
      });
    }, function () { /* no counts: the cards stay as they are */ });
  };

  /* ---------- following the shell ---------- */
  var showScreen = function (s) {
    if (S.screen === s) return;
    S.screen = s; S.threads = []; S.sig = ''; S.loaded = false; S.err = '';
    S.sel = null; S.editing = S.asking = null; S.drafts = {};
    S.pin = { on: false, anchor: null };   /* a pin belongs to the page it was placed on; the text stays */
    if (S.on) say('');
    if (!$('#snComments').hidden && !S.on) setOn(true);
    else { renderComposer(); renderAll(); refresh(); }
    poll();
  };
  var prevShow = SHELL.onShow;
  SHELL.onShow = function (s) { if (prevShow) prevShow(s); showScreen(s); };
  SHELL.onMode = function (m) {
    S.mode = m;
    if (m === 'lib') { setOn(false); S.screen = null; badges(); }
    poll();
  };
  SHELL.onCards = badges;

  /* refetch while the page is in view: the open screen's threads often, the library's counts now and then */
  var timer = 0;
  var poll = function () {
    if (SHELL.params.get('preview') === '1') return;   /* a library card's preview of the app: no polling */
    clearTimeout(timer);
    timer = setTimeout(function () { if (!document.hidden) { if (S.mode === 'screen') refresh(); else badges(); } poll(); }, S.mode === 'screen' ? POLL_SCREEN : POLL_LIB);
  };
  var now = function () { if (S.mode === 'screen') refresh(); else badges(); };
  document.addEventListener('visibilitychange', function () { if (!document.hidden) now(); });
  addEventListener('storage', function (e) { if (e.key === 'ps-comments') now(); });   /* another tab, in 'local' */
  setInterval(function () { $$('time[datetime]', panel).forEach(function (t) { t.textContent = L.ago(t.getAttribute('datetime')); }); }, 30000);

  hook(); renderComposer();
  if (S.mode === 'screen' && API.current()) showScreen(API.current()); else badges();
  poll();
})();
