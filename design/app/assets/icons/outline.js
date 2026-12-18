/* The 16px symbols for a screen's kind (main, version, state, archived) in the viewer's Variants list. */
var variantIcon = (function () {
  var shapes = {
    main: '<rect x="1.5" y="2.5" width="13" height="11" rx="2.4"/><path d="M2 6h12"/>',
    version: '<rect x="4.5" y="5" width="10" height="9" rx="2"/><path d="M2 10a2 2 0 0 1-.5-1.4V4A2 2 0 0 1 3.5 2H9a2 2 0 0 1 1.5.6"/>',
    state: '<rect x="1.5" y="4" width="13" height="8" rx="4"/><circle cx="10.5" cy="8" r="2.2" fill="currentColor" stroke="none"/>',
    archived: '<path d="M1.5 2.5V6H5M1.9 5.8a6.3 6.3 0 1 1 .3 5.1M8 4.6v3.7l2.4 1.5"/>'
  };
  return function (kind) {
    return '<svg class="vr-i" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shapes[kind] + '</svg>';
  };
})();
