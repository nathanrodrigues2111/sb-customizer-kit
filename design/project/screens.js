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
  { id: 'threads', label: 'Threads', screens: [
    { id: 'th-select', label: 'Select', file: 'threads/select.html', note: 'Sort, Media type, Feed Refresh: 40px trigger, open list, plan-locked options.' },
    { id: 'th-number', label: 'Number', file: 'threads/number.html', note: 'Number of Posts: default, hover, focus, error, disabled.' },
    { id: 'th-text', label: 'Text and textarea', file: 'threads/text.html', note: 'Header Text, filters, hidden posts: every state.' },
    { id: 'th-toggle', label: 'Toggle', file: 'threads/toggle.html', note: 'Enable Header, Lightbox, Show replies: switch, panel row, locked row.' },
    { id: 'th-range', label: 'Range', file: 'threads/range.html', note: 'Columns, spacing, corner radius: value chip and accent track.' },
    { id: 'th-color', label: 'Color', file: 'threads/color.html', note: 'Pill with swatch and hex; presets popover; Default.' },
    { id: 'th-radio-image', label: 'Radio cards', file: 'threads/radio-image.html', note: 'Feed Layout, Color Scheme, Card Style, Alignment; Basic-locked options.' },
    { id: 'th-multiselect', label: 'Multiselect', file: 'threads/multiselect.html', note: 'Visible Elements, Show posts from: checkbox rows.' },
    { id: 'th-control-row', label: 'Control row', file: 'threads/control-row.html', note: 'Panel rows like Feed Layout List v: closed, open, switch, locked.' },
    { id: 'th-panel-list', label: 'Panel list', file: 'threads/panel-list.html', note: 'Customize and Settings lists: icon, label, chevron; Clear Feed Cache.' },
    { id: 'th-sections', label: 'Sections', file: 'threads/sections.html', note: 'Header and Load More rows with the eye visibility toggle.' },
    { id: 'th-panel-header', label: 'Panel header', file: 'threads/panel-header.html', note: 'Back breadcrumb, title, section headings, plan-gated banner.' },
    { id: 'th-tabs', label: 'Customize and Settings tabs', file: 'threads/tabs.html', note: 'Underline tabs: active, hover, focus.' },
    { id: 'th-topbar', label: 'Top bar', file: 'threads/topbar.html', note: 'Back to all feeds, feed name edit, Help, Embed, Save: clean, dirty, saving, saved.' },
    { id: 'th-preview-toolbar', label: 'Preview toolbar', file: 'threads/preview-toolbar.html', note: 'PREVIEW and the device switch; frame, skeleton, Updating pill.' },
    { id: 'th-locked', label: 'Plan-locked control', file: 'threads/locked.html', note: 'Basic, Plus, Elite badges; locked overlay, options, rows, banner.' },
    { id: 'th-post-card', label: 'Post card', file: 'threads/post-card.html', note: 'Avatar, handle, date, text, counts, View on Threads, repost, schemes.' },
    { id: 'th-embed-modal', label: 'Embed modal', file: 'threads/embed-modal.html', note: 'Embed Feed: page, widget, shortcode; saved and unsaved.' },
    { id: 'th-upgrade-modal', label: 'Upgrade modal', file: 'threads/upgrade-modal.html', note: 'The plan upgrade popup every lock opens.' }
  ]},
  { id: 'facebook-v5', label: 'Facebook v5', screens: [
    { id: 'cz-toggle', label: 'Toggle', file: 'facebook-v5/toggle.html', note: 'x-control toggle: off, on, focus, strong, help, tip, error, Pro-locked.' },
    { id: 'cz-select', label: 'Select', file: 'facebook-v5/select.html', note: 'x-control select: default, changed, focus, help, error, Pro-locked.' },
    { id: 'cz-number', label: 'Number', file: 'facebook-v5/number.html', note: 'x-control number: default, compact, focus, error, Pro-locked.' },
    { id: 'cz-text', label: 'Text', file: 'facebook-v5/text.html', note: 'x-control text: empty, filled, focus, error, Pro-locked.' },
    { id: 'cz-color', label: 'Color', file: 'facebook-v5/color.html', note: 'x-control color: hex field with swatch, every state.' },
    { id: 'cz-multiselect', label: 'Multiselect', file: 'facebook-v5/multiselect.html', note: 'x-control multiselect: checkbox group, every state.' },
    { id: 'cz-segmented', label: 'Segmented', file: 'facebook-v5/segmented.html', note: 'x-control segmented: stacked radio rows, every state.' },
    { id: 'cz-radio-cards', label: 'Radio cards', file: 'facebook-v5/radio-cards.html', note: 'x-control radio-cards: icon rows (Layout, Post Type, Appearance), Free Pro value.' },
    { id: 'cz-accent', label: 'Accent', file: 'facebook-v5/accent.html', note: 'x-control accent: hue slider, hex and RGB chips, presets, Reset.' },
    { id: 'cz-checklist', label: 'Checklist', file: 'facebook-v5/checklist.html', note: 'x-control checklist: Elements rows, muted, hover, Pro-locked rows.' },
    { id: 'cz-device-pair', label: 'Device pair', file: 'facebook-v5/device-pair.html', note: 'x-control device-pair: Desktop and Mobile numbers or selects.' },
    { id: 'cz-topbar', label: 'Top bar', file: 'facebook-v5/topbar.html', note: 'All Feeds, feed name edit, Help, Embed, Save: saving, blocked, notification.' },
    { id: 'cz-sidebar', label: 'Sidebar', file: 'facebook-v5/sidebar.html', note: 'Tabs, section list, section header, locked group, upsell card.' },
    { id: 'cz-preview-toolbar', label: 'Preview toolbar', file: 'facebook-v5/preview-toolbar.html', note: 'PREVIEW and the desktop, tablet, mobile switch; skeleton.' },
    { id: 'cz-template-picker', label: 'Template picker', file: 'facebook-v5/template-picker.html', note: 'Current template, cards, Select another template modal.' },
    { id: 'cz-embed-modal', label: 'Embed modal', file: 'facebook-v5/embed-modal.html', note: 'Embed Feed: page, widget, shortcode; saved and unsaved.' },
    { id: 'cz-upsell', label: 'Pro upsell', file: 'facebook-v5/upsell.html', note: 'Free: upsell card and the Included in Pro modal.' }
  ]},
  { id: 'archive', label: 'Archive', folders: [
    { id: 'placeholder', label: 'Placeholder', screens: [
      { id: 'archive-placeholder', label: 'Empty archive', file: 'placeholder/index.html', note: 'Only here because the library needs one Archive entry.' }
    ]}
  ]}
];
