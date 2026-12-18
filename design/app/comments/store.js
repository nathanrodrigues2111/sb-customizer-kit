/* Where comments are kept: the one adapter comments/comments.js talks to. A plain script (no modules), loaded before it.
   Swap this file's server half for a hosted backend later; keep the interface.

     var store = CommentsStore.open({ base?, fetch?, storage? })
       base     the API's URL (default '/api/comments', which tools/serve.ts answers; absolute, so any page depth works)
       fetch    the fetch to use (default: the browser's)
       storage  localStorage or a stand-in (default: localStorage when the browser allows it)

     store.ready()                                 -> Promise<'server' | 'local'>. Every call waits for it. The first
                                                      one asks the API; no API there (a 404, not JSON, unreachable:
                                                      a plain static host or file://) means 'local' for this page load.
     store.mode                                    'server' | 'local', or null until ready
     store.list(screenIds?)                        -> Promise<Thread[]>  every thread, or those on these screen ids
     store.start({ screen, author, text, anchor }) -> Promise<Thread>    a new thread; anchor null: no pin
     store.reply(threadId, { author, text })       -> Promise<Thread>
     store.edit(threadId, commentId, text)         -> Promise<Thread>    your own comments only
     store.resolve(threadId, resolved)             -> Promise<Thread>    anyone may resolve or reopen
     store.remove(threadId, commentId?)            -> Promise<Thread | null>  your own only. Without commentId, or with
                                                      the thread's first comment: the whole thread (then null)

     Thread  { id, screen, anchor, n, resolved, created, updated, comments: Comment[] }
               anchor: where its pin sits (see comments/lib.js), or null. n: its pin's number on that screen (1, 2, ...),
               or null for a general comment. Times are ISO strings.
     Comment { id, author, text, created, edited?, mine }   author: the commenter's email, lower-cased
   CommentsStore.isEmail(s) is the email rule both halves check (the UI checks it before posting).
   Errors reject with an Error whose .status is the HTTP status (0: the server is unreachable or the browser could not
   save). Its message is a sentence for the panel.

   Whose comment it is: there are no accounts. Each browser makes a random key once (localStorage 'ps-cm-key') and
   sends it as the X-PS-Key header. The server keeps only a hash of it beside each comment and answers mine: true to the
   browser that holds the key. 'local' keeps everything in localStorage 'ps-comments' (the same shape as the server's
   data/comments.json), so it is this browser's alone. */
var CommentsStore = (function () {
  'use strict';
  var KEY_KEY = 'ps-cm-key', LOCAL_KEY = 'ps-comments';
  var LIMIT = { text: 4000, author: 254, screen: 120, comments: 200 };
  var ALPH = 'abcdefghijklmnopqrstuvwxyz0123456789';
  var rid = function (p, n) {
    var b = new Uint8Array(n || 12), s = p;
    try { crypto.getRandomValues(b); } catch (e) { for (var i = 0; i < b.length; i++) b[i] = Math.floor(Math.random() * 256); }
    for (var j = 0; j < b.length; j++) s += ALPH[b[j] % 36];
    return s;
  };
  var fail = function (status, msg) { var e = new Error(msg); e.status = status; return e; };
  var browserStorage = function () { try { var s = window.localStorage, k = '__ps'; s.setItem(k, k); s.removeItem(k); return s; } catch (e) { return null; } };

  var open = function (opt) {
    opt = opt || {};
    var base = opt.base || '/api/comments';
    var f = opt.fetch || (typeof fetch === 'function' ? function (u, i) { return fetch(u, i); } : null);
    var ls = 'storage' in opt ? opt.storage : browserStorage();
    var mem = {};   /* when storage is blocked: this page load only */
    var get = function (k) { try { return ls ? ls.getItem(k) : (k in mem ? mem[k] : null); } catch (e) { return null; } };
    var set = function (k, v) { if (ls) ls.setItem(k, v); else mem[k] = v; };
    var key = get(KEY_KEY);
    if (!key || !/^[A-Za-z0-9_-]{16,128}$/.test(key)) { key = rid('k', 24); try { set(KEY_KEY, key); } catch (e) { /* this page load only */ } }

    var store = { mode: null };
    var probing = null;

    /* ---------- the server ---------- */
    var call = function (method, path, body) {
      var init = { method: method, headers: { 'X-PS-Key': key, Accept: 'application/json' }, cache: 'no-store' };
      if (body !== undefined) { init.headers['Content-Type'] = 'application/json'; init.body = JSON.stringify(body); }
      return f(base + path, init).then(function (r) {
        return r.text().then(function (t) {
          var j = null;
          try { j = t ? JSON.parse(t) : null; } catch (e) { /* not JSON */ }
          if (!r.ok) throw fail(r.status, (j && j.error) || 'The comments server answered ' + r.status + '.');
          return j;
        });
      }, function () { throw fail(0, 'Can’t reach the comments server.'); });
    };
    var qs = function (ids) { return ids && ids.length ? '?' + ids.map(function (id) { return 'screen=' + encodeURIComponent(id); }).join('&') : ''; };
    var server = {
      list: function (ids) { return call('GET', qs(ids)).then(function (j) { return j.threads; }); },
      start: function (x) { return call('POST', '', { screen: x.screen, author: x.author, text: x.text, anchor: x.anchor || null }).then(function (j) { return j.thread; }); },
      reply: function (tid, x) { return call('POST', '/' + encodeURIComponent(tid), { author: x.author, text: x.text }).then(function (j) { return j.thread; }); },
      edit: function (tid, cid, text) { return call('PATCH', '/' + encodeURIComponent(tid) + '/' + encodeURIComponent(cid), { text: text }).then(function (j) { return j.thread; }); },
      resolve: function (tid, on) { return call('PATCH', '/' + encodeURIComponent(tid), { resolved: !!on }).then(function (j) { return j.thread; }); },
      remove: function (tid, cid) { return call('DELETE', '/' + encodeURIComponent(tid) + (cid ? '/' + encodeURIComponent(cid) : '')).then(function (j) { return j.thread; }); }
    };

    /* ---------- this browser (the same rules as the server, lighter) ---------- */
    var read = function () {
      try { var j = JSON.parse(get(LOCAL_KEY) || 'null'); if (j && Array.isArray(j.threads)) return j; } catch (e) { /* unreadable: start again */ }
      return { version: 1, threads: [] };
    };
    var write = function (db) {
      try { set(LOCAL_KEY, JSON.stringify(db)); } catch (e) { throw fail(0, 'This browser could not save the comment (its storage is full or blocked).'); }
    };
    var email = function (v) {
      var s = typeof v === 'string' ? v.replace(/[\u0000-\u001F\u007F]/g, '').trim().toLowerCase() : '';
      if (!s || s.length > LIMIT.author || !isEmail(s)) throw fail(400, 'Enter a valid email.');
      return s;
    };
    var clean = function (v, max, what, lines) {
      var s = typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '') : '';
      if (!lines) s = s.replace(/\s+/g, ' ');
      s = s.trim();
      if (!s) throw fail(400, what + ' is empty.');
      if (s.length > max) throw fail(400, what + ' is longer than ' + max + ' characters.');
      return s;
    };
    var view = function (t) {
      return { id: t.id, screen: t.screen, anchor: t.anchor, n: t.n, resolved: t.resolved, created: t.created, updated: t.updated,
        comments: t.comments.map(function (c) { var o = { id: c.id, author: c.author, text: c.text, created: c.created, mine: c.owner === key }; if (c.edited) o.edited = c.edited; return o; }) };
    };
    var change = function (tid, fn) {
      var db = read(), t = db.threads.find(function (x) { return x.id === tid; });
      if (!t) throw fail(404, 'That thread is gone.');
      var out = fn(t, db);
      write(db);
      return out === null ? null : view(t);
    };
    var own = function (c) { if (c.owner !== key) throw fail(403, 'Only its author can change this comment.'); };
    var local = {
      list: function (ids) {
        return read().threads.filter(function (t) { return !ids || !ids.length || ids.indexOf(t.screen) > -1; }).map(view);
      },
      start: function (x) {
        var screen = clean(x.screen, LIMIT.screen, 'The screen id'), now = new Date().toISOString(), db = read();
        var c = { id: rid('c'), author: email(x.author), owner: key, text: clean(x.text, LIMIT.text, 'The comment', true), created: now };
        var n = x.anchor ? db.threads.reduce(function (m, t) { return t.screen === screen && t.n > m ? t.n : m; }, 0) + 1 : null;
        var t = { id: rid('t'), screen: screen, anchor: x.anchor || null, n: n, resolved: false, created: now, updated: now, comments: [c] };
        db.threads.push(t); write(db);
        return view(t);
      },
      reply: function (tid, x) {
        return change(tid, function (t) {
          if (t.comments.length >= LIMIT.comments) throw fail(409, 'This thread is full.');
          var now = new Date().toISOString();
          t.comments.push({ id: rid('c'), author: email(x.author), owner: key, text: clean(x.text, LIMIT.text, 'The comment', true), created: now });
          t.updated = now;
        });
      },
      edit: function (tid, cid, text) {
        return change(tid, function (t) {
          var c = t.comments.find(function (x) { return x.id === cid; });
          if (!c) throw fail(404, 'That comment is gone.');
          own(c); c.text = clean(text, LIMIT.text, 'The comment', true); c.edited = t.updated = new Date().toISOString();
        });
      },
      resolve: function (tid, on) { return change(tid, function (t) { t.resolved = !!on; t.updated = new Date().toISOString(); }); },
      remove: function (tid, cid) {
        return change(tid, function (t, db) {
          var i = cid ? t.comments.findIndex(function (x) { return x.id === cid; }) : 0;
          if (i < 0) throw fail(404, 'That comment is gone.');
          own(t.comments[i]);
          if (i === 0) { db.threads.splice(db.threads.indexOf(t), 1); return null; }
          t.comments.splice(i, 1); t.updated = new Date().toISOString();
        });
      }
    };

    /* ---------- which one ---------- */
    store.ready = function () {
      if (store.mode) return Promise.resolve(store.mode);
      if (!probing) {
        var pick = function (m) { store.mode = m; return m; };
        probing = !f ? Promise.resolve(pick('local')) : f(base + '?screen=probe', { headers: { 'X-PS-Key': key, Accept: 'application/json' }, cache: 'no-store' }).then(function (r) {
          return r.text().then(function (t) {
            var j = null;
            try { j = JSON.parse(t); } catch (e) { /* not the API */ }
            /* the API answers JSON: { threads } when well, { error } when its file is broken (still the server) */
            return pick(j && (Array.isArray(j.threads) || (!r.ok && r.status >= 500 && typeof j.error === 'string')) ? 'server' : 'local');
          });
        }, function () { return pick('local'); });
      }
      return probing;
    };
    ['list', 'start', 'reply', 'edit', 'resolve', 'remove'].forEach(function (name) {
      store[name] = function () {
        var args = arguments;
        return store.ready().then(function (m) { return (m === 'server' ? server : local)[name].apply(null, args); });
      };
    });
    return store;
  };

  /* the email rule the server uses too (tools/serve.ts): name@host.tld, no spaces or brackets */
  var isEmail = function (s) { return typeof s === 'string' && s.length <= LIMIT.author && /^[^\s@<>()\[\],;:"]+@[^\s@<>()\[\],;:"]+\.[^\s@<>()\[\],;:".]+$/.test(s.trim()); };
  return { open: open, isEmail: isEmail };
})();
