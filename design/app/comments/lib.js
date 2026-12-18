/* The pure parts of the comments (comments/comments.js uses them). Nothing here touches the shell or keeps state, so
   a test can load this file with a fake document. Two jobs: where a pin sits, and how a comment's text and time read.

   A pin's anchor, made when someone clicks the screen (anchorAt), stored with its thread:
     { pts: [{ s, x, y }, ...], x, y, w }
     pts   the element under the click and up to two of its ancestors (each a box of another size), deepest first.
           s: a CSS selector for it (an #id when it has a unique one, else tag:nth-of-type() steps from body).
           x, y: where the click fell inside its box, as fractions (0..1) of the box's width and height.
     x, y  the click in document coordinates (px), and w the document's width at the time: the fallback.
   place() puts the pin on the first of pts that is in the page and has a box (a hidden element has none), at the
   same fractions of that box, so the pin moves with the element as the screen scrolls or reflows at another width.
   Failing all of them, it uses the document coordinates (x scaled to the document's width now). The result is in
   the screen's viewport coordinates, which are the overlay's (the overlay sits exactly over the frame). */
var CommentLib = (function () {
  'use strict';
  var MAX_PTS = 3;
  var SAFE_ID = /^[A-Za-z_][\w-]*$/;
  var clamp01 = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var r4 = function (v) { return Math.round(v * 10000) / 10000; };

  /* a selector that finds el again: '#id' when its id is unique, else tag:nth-of-type(k) steps down from body
     (or from the nearest ancestor with a unique id) */
  var selectorOf = function (el) {
    var steps = [], doc = el.ownerDocument;
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var tag = n.localName;
      if (tag === 'html') break;
      if (tag === 'body') { steps.unshift('body'); break; }
      if (n.id && SAFE_ID.test(n.id) && doc.querySelectorAll('#' + n.id).length === 1) { steps.unshift('#' + n.id); break; }
      var k = 1;
      for (var p = n.previousElementSibling; p; p = p.previousElementSibling) if (p.localName === tag) k++;
      steps.unshift(tag + ':nth-of-type(' + k + ')');
    }
    return steps.join(' > ');
  };

  /* the anchor for a click at (cx, cy) in the screen's viewport on target */
  var anchorAt = function (target, cx, cy, win) {
    var doc = win.document, de = doc.documentElement, pts = [], last = null;
    for (var el = target; el && el.nodeType === 1 && el !== doc.body && el !== de && pts.length < MAX_PTS; el = el.parentElement) {
      var r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      /* an ancestor with the same box as the one below adds nothing */
      if (last && Math.abs(r.width - last.width) < 1 && Math.abs(r.height - last.height) < 1 && Math.abs(r.left - last.left) < 1 && Math.abs(r.top - last.top) < 1) continue;
      var s = selectorOf(el);
      if (!s) continue;
      pts.push({ s: s, x: r4(clamp01((cx - r.left) / r.width)), y: r4(clamp01((cy - r.top) / r.height)) });
      last = r;
    }
    return { pts: pts, x: Math.max(0, Math.round(cx + (win.scrollX || 0))), y: Math.max(0, Math.round(cy + (win.scrollY || 0))), w: Math.max(1, de.clientWidth || win.innerWidth || 1) };
  };

  /* where the anchor is now, in the screen's viewport: { x, y, via } (via: the index of the point used, -1 the
     document fallback) */
  var place = function (a, doc, win) {
    var pts = (a && a.pts) || [];
    for (var i = 0; i < pts.length; i++) {
      var el = null;
      try { el = doc.querySelector(pts[i].s); } catch (e) { /* not a selector here */ }
      if (!el) continue;
      var r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      return { x: r.left + pts[i].x * r.width, y: r.top + pts[i].y * r.height, via: i };
    }
    var cw = doc.documentElement.clientWidth || win.innerWidth || 0, w = (a && a.w) || cw || 1;
    return { x: (a ? a.x : 0) * (cw ? cw / w : 1) - (win.scrollX || 0), y: (a ? a.y : 0) - (win.scrollY || 0), via: -1 };
  };

  /* ---------- text ---------- */
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var count = function (s, ch) { return s.split(ch).length - 1; };
  /* plain text, escaped, with http(s) URLs as links (a new tab). Newlines stay in the text: the CSS keeps them
     (white-space: pre-wrap). Trailing punctuation is left out of a link, and a closing bracket unless it has a match
     inside the URL, as in https://en.wikipedia.org/wiki/Foo_(bar). */
  var linkify = function (text) {
    var s = String(text == null ? '' : text), re = /\bhttps?:\/\/[^\s<>"'`]+/gi, out = '', last = 0, m;
    while ((m = re.exec(s))) {
      var url = m[0], trail = '';
      while (url.length) {
        var ch = url.charAt(url.length - 1);
        if (ch === ')' ? count(url, '(') >= count(url, ')') : ch === ']' ? count(url, '[') >= count(url, ']') : '.,;:!?*}'.indexOf(ch) < 0) break;
        trail = ch + trail; url = url.slice(0, -1);
      }
      if (!/^https?:\/\/[^/?#]/i.test(url)) continue;
      out += esc(s.slice(last, m.index)) + '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer nofollow">' + esc(url) + '</a>';
      last = m.index + url.length;
    }
    return out + esc(s.slice(last));
  };

  /* ---------- time ---------- */
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  /* how long ago, short: 'just now', '5 min ago', '3 h ago', 'yesterday', '4 days ago', then '12 Nov' ('12 Nov 2025'
     in another year) */
  var ago = function (iso, now) {
    var t = Date.parse(iso);
    if (!isFinite(t)) return '';
    now = now == null ? Date.now() : now;
    var s = (now - t) / 1000;
    if (s < 45) return 'just now';
    if (s < 3600) return Math.max(1, Math.round(s / 60)) + ' min ago';
    if (s < 86400) return Math.round(s / 3600) + ' h ago';
    var d = new Date(t), n = new Date(now);
    var days = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
    if (days <= 1) return 'yesterday';
    if (days < 7) return days + ' days ago';
    return d.getDate() + ' ' + MON[d.getMonth()] + (d.getFullYear() !== n.getFullYear() ? ' ' + d.getFullYear() : '');
  };
  /* the exact time, for the hover */
  var exact = function (iso) {
    var d = new Date(iso);
    if (!isFinite(d.getTime())) return '';
    try { return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return d.toString(); }
  };

  return { selectorOf: selectorOf, anchorAt: anchorAt, place: place, esc: esc, linkify: linkify, ago: ago, exact: exact };
})();
