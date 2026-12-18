/* The screen map: the one list of every screen of this project, live and archived, in folders. A plain script (no
   modules): the app (app/index.html) loads it as ../<project>/screens.js before its own scripts and reads FOLDERS.
   tools/check.ts reads it the same way.

   Folders. { id, label, folders?: [...], screens?: [...] }. A folder holds folders, screens, or both, and never
   nothing. The library's sidebar is the folder tree (screens are never in it). A folder's page shows up to four
   previews per subfolder with a Show all option, then its own screens (under "Uncategorized" when it holds both).
   The top folders show in this order, then the Archive: the one top folder with id: 'archive'. Everything inside the
   Archive is archived. Folder ids are unique among folders (#library/<folder id> opens one); 'all' is not one.

   Files. A live screen's file is screens/ + file, an archived one's archive/ + file ('home/index.html'), both in this
   project's folder, wherever its folder sits in the tree.

   Screens. { id, label, file, note?, of?, ver?, hash?, q?, also?, section?, navigatorOnly? }
     id     unique across the whole map (with also: ids); #<id> opens the screen under the bar.
     label  what the screen is ('Home', 'Empty'). Version numbers only in archive labels ('Home v1').
     file   its path under screens/ (or archive/).
     note   one line about it (the card's tooltip; search reads it).
     of     on a live screen: '<main id>' makes it a state of that main screen (the same page in another condition),
            in the same folder. It counts on the main card and appears with the screen's variants.
            On an archived screen: the live screen it is an earlier version of; that screen's Archive lists it.
     ver    on a live screen: '<screen or state id>' makes it a version of that screen: another take still being
            decided, in the same folder. It counts on the main card and appears with the screen's variants.
     hash   '#filtered': added to the file whenever the screen is opened (a state that is the same file).
     q      'sort=name' (no ?): a query added the same way, before the hash.
     also   ['old-id']: ids it used to have, so old #links still open it.
     section  In the viewer's Variants list, group this item under this heading instead of the default for its kind.
     navigatorOnly  Shown in the Variants list only: left out of the library's card counts and search. */

/* Optional: the Variants list's default headings for versions and states. */
var NAVIGATOR_SECTIONS = { version: 'Design variations', state: 'States' };

var FOLDERS = [
  { id: 'customizer', label: 'Customizer', screens: [
    { id: 'cz-select', label: 'Select', file: 'customizer/select.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-select-fb5', label: 'Facebook v5', file: 'customizer/select-facebook-v5.html', ver: 'cz-select' },
    { id: 'cz-toggle', label: 'Toggle', file: 'customizer/toggle.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-toggle-fb5', label: 'Facebook v5', file: 'customizer/toggle-facebook-v5.html', ver: 'cz-toggle' },
    { id: 'cz-number', label: 'Number', file: 'customizer/number.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-number-fb5', label: 'Facebook v5', file: 'customizer/number-facebook-v5.html', ver: 'cz-number' },
    { id: 'cz-text', label: 'Text', file: 'customizer/text.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-text-fb5', label: 'Facebook v5', file: 'customizer/text-facebook-v5.html', ver: 'cz-text' },
    { id: 'cz-color', label: 'Color', file: 'customizer/color.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-color-fb5', label: 'Facebook v5', file: 'customizer/color-facebook-v5.html', ver: 'cz-color' },
    { id: 'cz-multiselect', label: 'Multiselect', file: 'customizer/multiselect.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-multiselect-fb5', label: 'Facebook v5', file: 'customizer/multiselect-facebook-v5.html', ver: 'cz-multiselect' },
    { id: 'cz-range', label: 'Range (Threads only)', file: 'customizer/range.html' },
    { id: 'cz-radio-cards', label: 'Radio cards', file: 'customizer/radio-cards.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-radio-cards-fb5', label: 'Facebook v5', file: 'customizer/radio-cards-facebook-v5.html', ver: 'cz-radio-cards' },
    { id: 'cz-segmented', label: 'Segmented (Facebook v5 only)', file: 'customizer/segmented-facebook-v5.html' },
    { id: 'cz-checklist', label: 'Checklist (Facebook v5 only)', file: 'customizer/checklist-facebook-v5.html' },
    { id: 'cz-accent', label: 'Accent (Facebook v5 only)', file: 'customizer/accent-facebook-v5.html' },
    { id: 'cz-device-pair', label: 'Device pair (Facebook v5 only)', file: 'customizer/device-pair-facebook-v5.html' },
    { id: 'cz-sidebar-control-row', label: 'Sidebar control row (Threads only)', file: 'customizer/sidebar-control-row.html' },
    { id: 'cz-sidebar-panel-header', label: 'Sidebar panel header', file: 'customizer/sidebar-panel-header.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-sidebar-panel-header-fb5', label: 'Facebook v5', file: 'customizer/sidebar-panel-header-facebook-v5.html', ver: 'cz-sidebar-panel-header' },
    { id: 'cz-sidebar-panel-list', label: 'Sidebar panel list', file: 'customizer/sidebar-panel-list.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-sidebar-panel-list-fb5', label: 'Facebook v5', file: 'customizer/sidebar-panel-list-facebook-v5.html', ver: 'cz-sidebar-panel-list' },
    { id: 'cz-sidebar-sections', label: 'Sidebar sections (Threads only)', file: 'customizer/sidebar-sections.html' },
    { id: 'cz-tabs', label: 'Tabs', file: 'customizer/tabs.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-tabs-fb5', label: 'Facebook v5', file: 'customizer/tabs-facebook-v5.html', ver: 'cz-tabs' },
    { id: 'cz-topbar', label: 'Topbar', file: 'customizer/topbar.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-topbar-fb5', label: 'Facebook v5', file: 'customizer/topbar-facebook-v5.html', ver: 'cz-topbar' },
    { id: 'cz-toast', label: 'Toast', file: 'customizer/toast.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-toast-fb5', label: 'Facebook v5', file: 'customizer/toast-facebook-v5.html', ver: 'cz-toast' },
    { id: 'cz-preview-toolbar', label: 'Preview toolbar', file: 'customizer/preview-toolbar.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-preview-toolbar-fb5', label: 'Facebook v5', file: 'customizer/preview-toolbar-facebook-v5.html', ver: 'cz-preview-toolbar' },
    { id: 'cz-locked', label: 'Locked', file: 'customizer/locked.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-locked-fb5', label: 'Facebook v5', file: 'customizer/locked-facebook-v5.html', ver: 'cz-locked' },
    { id: 'cz-pro-banner', label: 'Pro banner (Threads only)', file: 'customizer/pro-banner.html' },
    { id: 'cz-embed-modal', label: 'Embed modal', file: 'customizer/embed-modal.html', note: 'Threads version; Facebook v5 is the version.' },
    { id: 'cz-embed-modal-fb5', label: 'Facebook v5', file: 'customizer/embed-modal-facebook-v5.html', ver: 'cz-embed-modal' },
    { id: 'cz-template-picker', label: 'Template picker (Facebook v5 only)', file: 'customizer/template-picker-facebook-v5.html' },
    { id: 'cz-feed-type-modal', label: 'Feed type modal (Facebook v5 only)', file: 'customizer/feed-type-modal-facebook-v5.html' },
    { id: 'cz-sources', label: 'Sources (Facebook v5 only)', file: 'customizer/sources-facebook-v5.html' },
    { id: 'cz-word-filter', label: 'Word filter (Facebook v5 only)', file: 'customizer/word-filter-facebook-v5.html' },
    { id: 'cz-date-range', label: 'Date range (Facebook v5 only)', file: 'customizer/date-range-facebook-v5.html' },
    { id: 'cz-post-limit', label: 'Post limit (Facebook v5 only)', file: 'customizer/post-limit-facebook-v5.html' },
    { id: 'cz-editor-error', label: 'Editor error (Threads only)', file: 'customizer/editor-error.html' }
  ]},
  { id: 'archive', label: 'Archive', folders: [
    { id: 'placeholder', label: 'Placeholder', screens: [
      { id: 'archive-placeholder', label: 'Empty archive', file: 'placeholder/index.html', note: 'Only here because the library needs one Archive entry.' }
    ]}
  ]}
];
