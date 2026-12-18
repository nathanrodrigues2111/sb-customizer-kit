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
  { id: 'customizer', label: 'Customizer', folders: [
    { id: 'threads', label: 'Threads', folders: [
      { id: 'threads-controls', label: 'Controls', screens: [
        { id: 'cz-select', label: 'Select', file: 'customizer/select.html' },
        { id: 'cz-toggle', label: 'Toggle', file: 'customizer/toggle.html' },
        { id: 'cz-number', label: 'Number', file: 'customizer/number.html' },
        { id: 'cz-text', label: 'Text', file: 'customizer/text.html' },
        { id: 'cz-color', label: 'Color', file: 'customizer/color.html' },
        { id: 'cz-multiselect', label: 'Multiselect', file: 'customizer/multiselect.html' },
        { id: 'cz-range', label: 'Range', file: 'customizer/range.html' },
        { id: 'cz-radio-cards', label: 'Radio cards', file: 'customizer/radio-cards.html' }
      ]},
      { id: 'threads-sidebar', label: 'Sidebar', screens: [
        { id: 'cz-sidebar-control-row', label: 'Sidebar control row', file: 'customizer/sidebar-control-row.html' },
        { id: 'cz-sidebar-panel-header', label: 'Sidebar panel header', file: 'customizer/sidebar-panel-header.html' },
        { id: 'cz-sidebar-panel-list', label: 'Sidebar panel list', file: 'customizer/sidebar-panel-list.html' },
        { id: 'cz-sidebar-sections', label: 'Sidebar sections', file: 'customizer/sidebar-sections.html' },
        { id: 'cz-tabs', label: 'Tabs', file: 'customizer/tabs.html' }
      ]},
      { id: 'threads-modals', label: 'Modals', screens: [
        { id: 'cz-embed-modal', label: 'Embed modal', file: 'customizer/embed-modal.html' }
      ]},
      { id: 'threads-editor', label: 'Editor chrome', screens: [
        { id: 'cz-topbar', label: 'Topbar', file: 'customizer/topbar.html' },
        { id: 'cz-preview-toolbar', label: 'Preview toolbar', file: 'customizer/preview-toolbar.html' },
        { id: 'cz-toast', label: 'Toast', file: 'customizer/toast.html' },
        { id: 'cz-locked', label: 'Locked', file: 'customizer/locked.html' },
        { id: 'cz-pro-banner', label: 'Pro banner', file: 'customizer/pro-banner.html' },
        { id: 'cz-editor-error', label: 'Editor error', file: 'customizer/editor-error.html' }
      ]}
    ]},
    { id: 'facebook', label: 'Facebook v5', folders: [
      { id: 'facebook-controls', label: 'Controls', screens: [
        { id: 'cz-select-fb5', label: 'Select', file: 'customizer/select-facebook-v5.html' },
        { id: 'cz-toggle-fb5', label: 'Toggle', file: 'customizer/toggle-facebook-v5.html' },
        { id: 'cz-number-fb5', label: 'Number', file: 'customizer/number-facebook-v5.html' },
        { id: 'cz-text-fb5', label: 'Text', file: 'customizer/text-facebook-v5.html' },
        { id: 'cz-color-fb5', label: 'Color', file: 'customizer/color-facebook-v5.html' },
        { id: 'cz-multiselect-fb5', label: 'Multiselect', file: 'customizer/multiselect-facebook-v5.html' },
        { id: 'cz-radio-cards-fb5', label: 'Radio cards', file: 'customizer/radio-cards-facebook-v5.html' },
        { id: 'cz-segmented', label: 'Segmented', file: 'customizer/segmented-facebook-v5.html' },
        { id: 'cz-checklist', label: 'Checklist', file: 'customizer/checklist-facebook-v5.html' },
        { id: 'cz-accent', label: 'Accent', file: 'customizer/accent-facebook-v5.html' },
        { id: 'cz-device-pair', label: 'Device pair', file: 'customizer/device-pair-facebook-v5.html' }
      ]},
      { id: 'facebook-sidebar', label: 'Sidebar', screens: [
        { id: 'cz-sidebar-panel-header-fb5', label: 'Sidebar panel header', file: 'customizer/sidebar-panel-header-facebook-v5.html' },
        { id: 'cz-sidebar-panel-list-fb5', label: 'Sidebar panel list', file: 'customizer/sidebar-panel-list-facebook-v5.html' },
        { id: 'cz-tabs-fb5', label: 'Tabs', file: 'customizer/tabs-facebook-v5.html' }
      ]},
      { id: 'facebook-feed-settings', label: 'Feed settings', screens: [
        { id: 'cz-sources', label: 'Sources', file: 'customizer/sources-facebook-v5.html' },
        { id: 'cz-word-filter', label: 'Word filter', file: 'customizer/word-filter-facebook-v5.html' },
        { id: 'cz-date-range', label: 'Date range', file: 'customizer/date-range-facebook-v5.html' },
        { id: 'cz-post-limit', label: 'Post limit', file: 'customizer/post-limit-facebook-v5.html' }
      ]},
      { id: 'facebook-modals', label: 'Modals', screens: [
        { id: 'cz-embed-modal-fb5', label: 'Embed modal', file: 'customizer/embed-modal-facebook-v5.html' },
        { id: 'cz-template-picker', label: 'Template picker', file: 'customizer/template-picker-facebook-v5.html' },
        { id: 'cz-feed-type-modal', label: 'Feed type modal', file: 'customizer/feed-type-modal-facebook-v5.html' }
      ]},
      { id: 'facebook-editor', label: 'Editor chrome', screens: [
        { id: 'cz-topbar-fb5', label: 'Topbar', file: 'customizer/topbar-facebook-v5.html' },
        { id: 'cz-preview-toolbar-fb5', label: 'Preview toolbar', file: 'customizer/preview-toolbar-facebook-v5.html' },
        { id: 'cz-toast-fb5', label: 'Toast', file: 'customizer/toast-facebook-v5.html' },
        { id: 'cz-locked-fb5', label: 'Locked', file: 'customizer/locked-facebook-v5.html' }
      ]}
    ]}
  ]},
  { id: 'archive', label: 'Archive', folders: [
    { id: 'placeholder', label: 'Placeholder', screens: [
      { id: 'archive-placeholder', label: 'Empty archive', file: 'placeholder/index.html', note: 'Only here because the library needs one Archive entry.' }
    ]}
  ]}
];
