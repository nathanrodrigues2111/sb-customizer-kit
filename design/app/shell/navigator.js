/* The Variants list in the viewer's inspector: the open screen, its states and versions (in sections), and the
   Archive (a second page that slides in). The shell owns the selected screen, URL and comments. Keep the rows mounted
   when the selection changes within a screen family, so focus, scroll and open sections survive.
   shell/viewer.js builds the inspector (it moves #sn into its Variants tab) and the toolbar over the screen. */
SHELL.createNavigator = function (icons, esc, select) {
  'use strict';
  /* default headings per kind; a project's map may set NAVIGATOR_SECTIONS to rename them */
  var SECTIONS = Object.assign({ version: 'Design variations', state: 'States' }, typeof NAVIGATOR_SECTIONS === 'object' && NAVIGATOR_SECTIONS || {});
  var nav = document.getElementById('sn');
  var work = document.getElementById('work'), bar = document.getElementById('sb');
  var owner, links = new Map(), view = { show: show, items: [] };
  SHELL.setupViewer(nav);
  bar.classList.add('sn-bar');
  work.classList.add('sn-fixed');
  work.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !nav.classList.contains('sn-in-archive') || nav.closest('[hidden]')) return;
    e.preventDefault();
    e.stopPropagation();
    showArchive(false, true);
  });

  function row(s, label) {
    view.items.push(s);
    return '<div class="xr"><a class="xa" href="#' + esc(s.id) + '" title="' + esc(s.note || label) + '">' +
      icons.screen(s.kind) + '<span>' + esc(label) + '</span></a></div>';
  }
  function section(label, items) {
    var id = 'sn-group-' + view.items.length;
    return '<div class="xf open">' +
      '<button class="xr" type="button" id="' + id + '-label" aria-expanded="true" aria-controls="' + id + '">' +
      '<span class="xa">' + icons.folder + '<span>' + esc(label) + '</span></span>' +
      '<span class="num">' + items.length + '</span>' + icons.chevron + '</button>' +
      '<div class="xk" id="' + id + '" role="group" aria-labelledby="' + id + '-label"><div class="xk-in">' +
      items.map(function (s) { return row(s, s.label); }).join('') +
      '</div></div></div>';
  }
  function build(main, archive) {
    var groups = new Map();
    if (main) main.row.screens.forEach(function (s) {
      if (s === main || s.main !== main) return;
      var label = s.section || SECTIONS[s.kind];
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(s);
    });
    view.items = [];
    var top = main ? row(main, 'Current') : '';
    var sections = '';
    groups.forEach(function (items, label) { sections += section(label, items); });
    var variants = '<div class="lx sn-head">' + top + '</div><div class="lx sn-list">' + sections + '</div>';
    var earlier = archive.map(function (s) { return row(s, s.label); }).join('');
    nav.innerHTML = '<div class="sn-page" id="snLive">' +
      (main ? variants : '<div class="lx sn-list"><p>No live variants for this screen.</p></div>') +
      '<div class="lx sn-foot"><button type="button" class="xr sn-archive" aria-controls="snArchived">' +
      '<span class="xa">' + icons.archive + '<span>Archive</span></span><span class="num">' + archive.length +
      '</span>' + icons.chevron + '</button></div></div>' +
      '<div class="sn-page" id="snArchived" aria-label="Archived" role="group" inert>' +
      '<div class="sn-back-row"><button type="button" class="sn-back" aria-label="Back to Variants">' +
      icons.chevron + '<strong>Archived</strong></button></div>' +
      '<div class="lx sn-list">' + (earlier || '<p>No archived screens yet.</p>') + '</div></div>';
    links.clear();
    nav.querySelectorAll('a').forEach(function (a, i) { links.set(view.items[i], a); });
  }
  function showArchive(on, focus) {
    nav.classList.toggle('sn-in-archive', on);
    nav.querySelector('#snLive').inert = on;
    nav.querySelector('#snArchived').inert = !on;
    if (focus) nav.querySelector(on ? '.sn-back' : '.sn-archive').focus({ preventScroll: true });
  }
  function expand(button, on) {
    button.setAttribute('aria-expanded', String(on));
    button.parentNode.classList.toggle('open', on);
    button.nextElementSibling.inert = !on;
  }
  function reveal(focus) {
    var active = nav.querySelector('[aria-current]');
    if (!active) return;
    var archived = !!active.closest('#snArchived');
    nav.querySelector('.sn-archive').classList.toggle('on', archived);
    showArchive(archived, false);
    var folder = active.closest('.xf');
    if (folder) expand(folder.querySelector('button'), true);
    if (focus) active.focus({ preventScroll: true });
    if (!nav.closest('[hidden]')) active.scrollIntoView({ block: 'nearest', container: 'nearest' });
  }
  function show(main, selected, archive) {
    var focus = nav.contains(document.activeElement);
    if (owner !== (main || selected)) {
      owner = main || selected;
      build(main, archive);
    }
    links.forEach(function (a, s) {
      a.parentNode.classList.toggle('on', s === selected);
      if (s === selected) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    reveal(focus);
  }
  nav.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b && b.matches('.sn-archive, .sn-back')) { showArchive(b.matches('.sn-archive'), true); return; }
    if (b) { expand(b, b.getAttribute('aria-expanded') !== 'true'); return; }
    var a = e.target.closest('a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    select(a.hash.slice(1));
  });
  return view;
};
