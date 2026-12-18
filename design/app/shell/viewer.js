/* The viewer around an open screen: the inspector on the right (Variants and Comments tabs), the browser-style
   toolbar over the screen (Desktop or Phone width, the address, Reload, View in Full Screen) and full screen itself.
   shell/navigator.js owns the Variants list (its links, selection and disclosure buttons) and calls this first. */
SHELL.setupViewer = function (nav) {
  'use strict';
  nav.classList.add('sn-variant', 'sn-outline');

  /* Browse the visible links and disclosures without opening a screen.
     Left and right still compare screens via the viewer's own shortcuts. */
  nav.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
    var rows = Array.from(nav.querySelectorAll('button, a')).filter(function (el) {
      return !el.closest('[inert], [hidden]');
    });
    var index = rows.indexOf(e.target);
    if (index < 0) return;
    e.preventDefault();
    if (e.key === 'Home') index = 0;
    else if (e.key === 'End') index = rows.length - 1;
    else index += e.key === 'ArrowUp' ? -1 : 1;
    if (rows[index]) rows[index].focus();
  });

  SHELL.inspector = setupInspector();
  setupToolbar();

  function setupToolbar() {
    /* Keep the pin layer and iframe together, below the browser chrome. */
    var stage = document.getElementById('stage'), box = document.getElementById('frameBox');
    var browser = document.createElement('div'), tools = document.createElement('div');
    stage.classList.add('sn-canvas');
    browser.className = 'sn-browser';
    tools.className = 'sn-browser-tools';
    tools.innerHTML = '<div class="sn-browser-start"><span class="sn-lights" aria-hidden="true"></span>' +
      '<div class="seg sn-devices" role="group" aria-label="Preview width">' +
      '<button type="button" data-width="desktop" title="Desktop" aria-label="Desktop">' +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.25" y="2" width="13.5" height="9.25" rx="1.5"/><path d="M8 11.25V14m-3 0h6"/></svg></button>' +
      '<button type="button" data-width="phone" title="Phone (390px)" aria-label="Phone">' +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="1" width="8" height="14" rx="2"/><path d="M7 12.5h2"/></svg></button>' +
      '</div></div>' +
      '<div class="sn-address"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><ellipse cx="8" cy="8" rx="2.75" ry="6.25"/><path d="M2 8h12"/></svg><span></span></div>' +
      '<div class="sn-actions"><button class="sn-reload" type="button" title="Reload preview" aria-label="Reload preview">' +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.25 2.5v4h-4M13 6a5.5 5.5 0 1 0 .2 3.75"/></svg></button>' +
      '<button class="sn-expand" type="button" title="View in Full Screen (F)" aria-label="View in Full Screen" aria-keyshortcuts="F">' +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4"/></svg>' +
      '<span>View in Full Screen</span><kbd aria-hidden="true">F</kbd></button></div>';
    var devices = tools.querySelectorAll('[data-width]');
    function setWidth(width) {
      SHELL.api.setPhone(width === 'phone');
      devices.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.width === width)); });
    }
    setWidth(stage.classList.contains('phone') ? 'phone' : 'desktop');
    devices.forEach(function (b) {
      b.addEventListener('click', function () { setWidth(b.dataset.width); });
    });
    tools.querySelector('.sn-reload').addEventListener('click', function () {
      SHELL.api.open(SHELL.api.current().id);
    });
    stage.appendChild(browser);
    browser.append(tools, box);
    setupPresentation(box, tools.querySelector('.sn-expand'));
    var address = tools.querySelector('.sn-address span'), show = SHELL.onShow;
    SHELL.onShow = function (screen) {
      show(screen);
      address.textContent = address.title = SHELL.api.url(screen).slice(SHELL.base.length);   /* project-relative, as the map writes it */
    };
  }

  /* Keep the tabs and comment form mounted when the navigator changes screen families. */
  function setupInspector() {
    var inspector = document.createElement('div');
    inspector.className = 'sn-inspector';
    inspector.innerHTML = '<div class="sn-tabs"><div class="seg" role="tablist" aria-label="Screen inspector">' +
      '<button type="button" role="tab" id="snVariantsTab" aria-controls="snVariants">Variants</button>' +
      '<button type="button" role="tab" id="snCommentsTab" aria-controls="snComments">Comments<span class="num" id="cmTabN"></span></button></div></div>' +
      '<div role="tabpanel" id="snVariants" aria-labelledby="snVariantsTab"></div>' +
      '<div role="tabpanel" id="snComments" aria-labelledby="snCommentsTab"></div>';
    var tabs = inspector.querySelector('[role="tablist"]');
    var variants = inspector.querySelector('#snVariants'), comments = inspector.querySelector('#snComments');
    var control = { showComments: showComments, onChange: null };
    variants.appendChild(nav);
    comments.appendChild(document.getElementById('cm'));
    document.getElementById('work').appendChild(inspector);
    nav.hidden = false;

    function showComments(on) {
      variants.hidden = on;
      comments.hidden = !on;
      Array.from(tabs.children).forEach(function (tab) {
        var active = tab.getAttribute('aria-controls') === (on ? comments.id : variants.id);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      if (control.onChange) control.onChange(on);
    }
    tabs.addEventListener('click', function (e) {
      var tab = e.target.closest('button');
      if (tab) showComments(tab === tabs.lastElementChild);
    });
    tabs.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'ArrowDown') {
        var first = comments.hidden ? nav.querySelector('.sn-page:not([inert]) :is(a, button)') :
          comments.querySelector('.cm-th, #cmText');
        if (first) first.focus();
        return;
      }
      showComments(e.key === 'End' || (e.key !== 'Home' && comments.hidden));
      tabs.querySelector('[aria-selected="true"]').focus();
    });
    showComments(SHELL.params.get('comments') === '1');
    return control;
  }

  function setupPresentation(box, enter) {
    var frame = SHELL.api.frame(), host = window.frameElement;
    var exit = document.createElement('button');
    exit.type = 'button';
    exit.className = 'sn-exit';
    exit.innerHTML = '<span>Press <kbd>Esc</kbd> to exit</span><span>Exit preview</span>';
    exit.setAttribute('aria-keyshortcuts', 'F Escape');
    box.appendChild(exit);

    /* Measure each window in its own coordinates. The review iframe expands too,
       so its toolbar and any open comments are included in the same move. */
    var layers = host ? [host, box] : [box];
    var motion = matchMedia('(prefers-reduced-motion: no-preference)');
    var zooms = [];
    function display(on) {
      var before = layers.map(function (el) { return el.getBoundingClientRect(); });
      zooms.forEach(function (zoom) { zoom.cancel(); });
      zooms = [];
      layers.forEach(function (el) { el.classList.remove('sn-zooming'); });
      document.body.classList.toggle('sn-presenting', on);
      if (host) host.classList.toggle('sn-full-host', on);
      if (SHELL.onPresentation) SHELL.onPresentation(on);
      (on ? frame : enter).focus({ preventScroll: true });
      if (!motion.matches) return;

      layers.forEach(function (el, i) {
        var from = before[i], to = el.getBoundingClientRect();
        if (!from.width || !from.height || !to.width || !to.height) return;
        var x = from.left - to.left, y = from.top - to.top;
        var w = from.width / to.width, h = from.height / to.height;
        /* For a phone-to-desktop change, reveal the extra width rather than
           stretching a narrow page across the whole window. */
        var scale = Math.min(Math.max(w, h), 1.4);
        var cropX = Math.max(0, 1 - w / scale) * 50, cropY = Math.max(0, 1 - h / scale) * 50;
        x += (from.width - to.width * scale) / 2;
        y += (from.height - to.height * scale) / 2;
        el.classList.add('sn-zooming');
        var zoom = el.animate([
          { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')',
            clipPath: 'inset(' + cropY + '% ' + cropX + '% round ' + (on ? 10 : 0) + 'px)' },
          { transform: 'none', clipPath: 'inset(0% 0% round ' + (on ? 0 : 10) + 'px)' }
        ], { duration: on ? 300 : 250, easing: 'cubic-bezier(.22,.8,.2,1)' });
        zoom.onfinish = function () { el.classList.remove('sn-zooming'); };
        zooms.push(zoom);
      });
    }
    enter.addEventListener('click', function () { display(true); });
    exit.addEventListener('click', function () { display(false); });
    /* F enters and leaves, Esc leaves. F typed into a field stays a letter. */
    function onKey(e) {
      var on = document.body.classList.contains('sn-presenting'), t = e.target && e.target.closest ? e.target : null;
      /* No screen is open in the library. A mock inside a full-screen viewer leaves the key to that viewer. */
      if (document.documentElement.classList.contains('lib-on')) return;
      if (!on && host && parent.document.body.classList.contains('sn-presenting')) return;
      var f = (e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat &&
        !(t && (t.isContentEditable || t.closest('input, textarea, select')));
      if (!f && !(on && e.key === 'Escape')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      display(!on);
    }
    addEventListener('keydown', onKey, true);
    /* Going back to the library ends full screen, so the next screen opens with its chrome. */
    SHELL.endPresentation = function () { if (document.body.classList.contains('sn-presenting')) display(false); };
    frame.addEventListener('load', function () {
      if (frame.contentDocument) frame.contentWindow.addEventListener('keydown', onKey, true);
    });
    addEventListener('pagehide', function () {
      document.body.classList.remove('sn-presenting');
      if (host) host.classList.remove('sn-full-host', 'sn-zooming');
    });
  }
};
