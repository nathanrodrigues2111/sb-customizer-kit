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
  { id: 'components', label: 'Components', screens: [
    { id: 'button', label: 'Button', file: 'components/button.html', note: 'Primary, secondary, ghost, danger x every state and size.' },
    { id: 'input', label: 'Text input', file: 'components/input.html', note: 'Empty, filled, hover, focus, error, disabled.' },
    { id: 'textarea', label: 'Textarea', file: 'components/textarea.html', note: 'Empty, filled, focus, error, disabled.' },
    { id: 'select', label: 'Select', file: 'components/select.html', note: 'Native select, every state.' },
    { id: 'checkbox', label: 'Checkbox', file: 'components/checkbox.html', note: 'Unchecked, checked, focus, disabled, error, group.' },
    { id: 'radio', label: 'Radio', file: 'components/radio.html', note: 'Radio group states.' },
    { id: 'toggle', label: 'Toggle', file: 'components/toggle.html', note: 'role=switch on and off states.' },
    { id: 'field', label: 'Field', file: 'components/field.html', note: 'Label, help, error; stacked and row.' },
    { id: 'tabs', label: 'Tabs', file: 'components/tabs.html', note: 'Radio + :has() tabs, underline and pill.' },
    { id: 'card', label: 'Card', file: 'components/card.html', note: 'Header, body, footer.' },
    { id: 'modal', label: 'Modal', file: 'components/modal.html', note: 'dialog + popover, confirm, form, info.' },
    { id: 'toast', label: 'Toast and notice', file: 'components/toast.html', note: 'Success, warning, error, info.' },
    { id: 'badge', label: 'Badge', file: 'components/badge.html', note: 'Status and Pro labels.' },
    { id: 'table', label: 'Table', file: 'components/table.html', note: 'Feeds table.' },
    { id: 'table-empty', label: 'Empty', file: 'components/table.html', hash: '#empty', of: 'table', note: 'No rows: the empty state inside the table.' },
    { id: 'sidebar-nav', label: 'Sidebar nav', file: 'components/sidebar-nav.html', note: 'Grouped links, current and hover.' },
    { id: 'empty-state', label: 'Empty state', file: 'components/empty-state.html', note: 'First use, no results, error.' },
    { id: 'dropdown-menu', label: 'Dropdown menu', file: 'components/dropdown-menu.html', note: 'details menu, closed and open.' },
    { id: 'accordion', label: 'Accordion', file: 'components/accordion.html', note: 'details group, exclusive with name.' },
    { id: 'tooltip', label: 'Tooltip', file: 'components/tooltip.html', note: 'CSS only, hover and focus.' },
    { id: 'pagination', label: 'Pagination', file: 'components/pagination.html', note: 'First, middle, last.' },
    { id: 'skeleton', label: 'Skeleton', file: 'components/skeleton.html', note: 'Loading shapes.' }
  ]},
  { id: 'customizer', label: 'Customizer', screens: [
    { id: 'cz-toggle', label: 'Toggle', file: 'customizer/toggle.html', note: 'x-control toggle: off, on, focus, strong, help, tip, error, Pro-locked.' },
    { id: 'cz-select', label: 'Select', file: 'customizer/select.html', note: 'x-control select: default, changed, focus, help, error, Pro-locked.' },
    { id: 'cz-number', label: 'Number', file: 'customizer/number.html', note: 'x-control number: default, compact, focus, error, Pro-locked.' },
    { id: 'cz-text', label: 'Text', file: 'customizer/text.html', note: 'x-control text: empty, filled, focus, error, Pro-locked.' },
    { id: 'cz-color', label: 'Color', file: 'customizer/color.html', note: 'x-control color: hex field with swatch, every state.' },
    { id: 'cz-multiselect', label: 'Multiselect', file: 'customizer/multiselect.html', note: 'x-control multiselect: checkbox group, every state.' },
    { id: 'cz-segmented', label: 'Segmented', file: 'customizer/segmented.html', note: 'x-control segmented: stacked radio rows, every state.' },
    { id: 'cz-radio-cards', label: 'Radio cards', file: 'customizer/radio-cards.html', note: 'x-control radio-cards: icon rows (Layout, Post Type, Appearance), Free Pro value.' },
    { id: 'cz-accent', label: 'Accent', file: 'customizer/accent.html', note: 'x-control accent: hue slider, hex and RGB chips, presets, Reset.' },
    { id: 'cz-checklist', label: 'Checklist', file: 'customizer/checklist.html', note: 'x-control checklist: Elements rows, muted, hover, Pro-locked rows.' },
    { id: 'cz-device-pair', label: 'Device pair', file: 'customizer/device-pair.html', note: 'x-control device-pair: Desktop and Mobile numbers or selects.' },
    { id: 'cz-topbar', label: 'Top bar', file: 'customizer/topbar.html', note: 'All Feeds, feed name edit, Help, Embed, Save: saving, blocked, notification.' },
    { id: 'cz-sidebar', label: 'Sidebar', file: 'customizer/sidebar.html', note: 'Tabs, section list, section header, locked group, upsell card.' },
    { id: 'cz-preview-toolbar', label: 'Preview toolbar', file: 'customizer/preview-toolbar.html', note: 'PREVIEW and the desktop, tablet, mobile switch; skeleton.' },
    { id: 'cz-template-picker', label: 'Template picker', file: 'customizer/template-picker.html', note: 'Current template, cards, Select another template modal.' },
    { id: 'cz-embed-modal', label: 'Embed modal', file: 'customizer/embed-modal.html', note: 'Embed Feed: page, widget, shortcode; saved and unsaved.' },
    { id: 'cz-upsell', label: 'Pro upsell', file: 'customizer/upsell.html', note: 'Free: upsell card and the Included in Pro modal.' }
  ]},
  { id: 'threads', label: 'Threads', screens: [
    { id: 'feeds-list', label: 'Feeds list', file: 'threads/feeds-list.html', note: 'Threads All Feeds: shell bar, bulk actions, search, Name / Shortcode / Instances table.' },
    { id: 'feeds-list-empty', label: 'Empty', file: 'threads/feeds-list.html', hash: '#empty', of: 'feeds-list', note: 'No feeds yet.' },
    { id: 'feeds-list-loading', label: 'Loading', file: 'threads/feeds-list.html', hash: '#loading', of: 'feeds-list', note: 'Spinner while feeds load.' },
    { id: 'customizer', label: 'Feed editor', file: 'threads/customizer.html', note: 'Threads feed editor: Customize / Settings panels, Sections with eye toggles, post card preview.' },
    { id: 'customizer-layout', label: 'Feed Layout panel', file: 'threads/customizer.html', hash: '#layout', of: 'customizer', note: 'Drilled into Feed Layout: layout choice, columns, number of posts, spacing.' },
    { id: 'customizer-loading', label: 'Loading preview', file: 'threads/customizer.html', hash: '#loading', of: 'customizer', note: 'Skeleton cards while the preview first loads.' },
    { id: 'customizer-updating', label: 'Updating preview', file: 'threads/customizer.html', hash: '#updating', of: 'customizer', note: 'Previous render stays, Updating pill on top.' },
    { id: 'customizer-saved', label: 'Saved', file: 'threads/customizer.html', hash: '#saved', of: 'customizer', note: 'After Save: Feed saved toast.' },
    { id: 'settings', label: 'Settings', file: 'threads/settings.html', note: 'Unified settings: five tabs, License Key, AI Agents, Sources, Import / export.' },
    { id: 'settings-saved', label: 'Saved', file: 'threads/settings.html', hash: '#saved', of: 'settings', note: 'Settings saved line under Save changes.' },
    { id: 'settings-expired', label: 'Licence expired', file: 'threads/settings.html', hash: '#expired', of: 'settings', note: 'Expired licence: error badge, notice, Renew.' }
  ]},
  { id: 'facebook', label: 'Facebook', screens: [
    { id: 'fb-customizer', label: 'Customizer', file: 'facebook/customizer.html', note: 'Feed editor home: Customize tab, preview with sample posts.' },
    { id: 'fb-template', label: 'Template', file: 'facebook/customizer.html', hash: '#template', of: 'fb-customizer', section: 'Panels', note: 'Template panel open.' },
    { id: 'fb-feedtype', label: 'Feed Type', file: 'facebook/customizer.html', hash: '#feedType', of: 'fb-customizer', section: 'Panels', note: 'Feed Type panel open.' },
    { id: 'fb-layout', label: 'Feed Layout', file: 'facebook/customizer.html', hash: '#layout', of: 'fb-customizer', section: 'Panels', note: 'Feed Layout panel open.' },
    { id: 'fb-colorscheme', label: 'Color Scheme', file: 'facebook/customizer.html', hash: '#colorScheme', of: 'fb-customizer', section: 'Panels', note: 'Color Scheme panel open.' },
    { id: 'fb-header', label: 'Header', file: 'facebook/customizer.html', hash: '#header', of: 'fb-customizer', section: 'Panels', note: 'Header panel open.' },
    { id: 'fb-posts', label: 'Posts', file: 'facebook/customizer.html', hash: '#posts', of: 'fb-customizer', section: 'Panels', note: 'Posts panel open.' },
    { id: 'fb-likebox', label: 'Like Box', file: 'facebook/customizer.html', hash: '#likeBox', of: 'fb-customizer', section: 'Panels', note: 'Like Box panel open.' },
    { id: 'fb-loadmore', label: 'Load More Button', file: 'facebook/customizer.html', hash: '#loadMore', of: 'fb-customizer', section: 'Panels', note: 'Load More Button panel open.' },
    { id: 'fb-lightbox', label: 'Lightbox', file: 'facebook/customizer.html', hash: '#lightbox', of: 'fb-customizer', section: 'Panels', note: 'Lightbox panel open.' },
    { id: 'fb-settings', label: 'Settings tab', file: 'facebook/customizer.html', hash: '#settings', of: 'fb-customizer', section: 'Panels', note: 'Settings tab panel open.' },
    { id: 'fb-sources', label: 'Sources', file: 'facebook/customizer.html', hash: '#sources', of: 'fb-customizer', section: 'Panels', note: 'Sources panel open.' },
    { id: 'fb-filters', label: 'Filters', file: 'facebook/customizer.html', hash: '#filters', of: 'fb-customizer', section: 'Panels', note: 'Filters panel open.' },
    { id: 'fb-advanced', label: 'Advanced', file: 'facebook/customizer.html', hash: '#advanced', of: 'fb-customizer', section: 'Panels', note: 'Advanced panel open.' },
    { id: 'fb-templates', label: 'Template modal', file: 'facebook/customizer.html', hash: '#templates', of: 'fb-customizer', note: 'Select another template.' },
    { id: 'fb-unsaved', label: 'Unsaved changes', file: 'facebook/customizer.html', hash: '#unsaved', of: 'fb-customizer', note: 'Leave without saving? after a change.' },
    { id: 'fb-saving', label: 'Saving', file: 'facebook/customizer.html', hash: '#saving', of: 'fb-customizer', note: 'Loading bar under the top bar, Save busy.' },
    { id: 'fb-saved', label: 'Saved', file: 'facebook/customizer.html', hash: '#saved', of: 'fb-customizer', note: 'Feed saved notification.' },
    { id: 'fb-embed', label: 'Embed modal', file: 'facebook/customizer.html', hash: '#embed', of: 'fb-customizer', note: 'Embed Feed over the editor.' },
    { id: 'fb-free-lightbox', label: 'Pro-locked section', file: 'facebook/customizer.html', hash: '#free-lightbox', of: 'fb-customizer', note: 'Free: Lightbox shows the upsell card.' },
    { id: 'fb-free-posts', label: 'Pro-locked controls', file: 'facebook/customizer.html', hash: '#free-posts', of: 'fb-customizer', note: 'Free: Posts with the Advanced PRO group.' },
    { id: 'fb-upsell', label: 'Upsell modal', file: 'facebook/customizer.html', hash: '#upsell', of: 'fb-customizer', note: 'Free: Learn more on a Pro section.' },
    { id: 'fb-empty', label: 'Empty preview', file: 'facebook/customizer.html', hash: '#empty', of: 'fb-customizer', note: 'No posts to show.' },
    { id: 'fb-loading', label: 'Loading preview', file: 'facebook/customizer.html', hash: '#loading', of: 'fb-customizer', note: 'Skeleton while the preview loads.' }
  ]},
  { id: 'archive', label: 'Archive', folders: [
    { id: 'button-study', label: 'Button study', screens: [
      { id: 'button-v1', label: 'Button v1', file: 'components/button-v1.html', of: 'button', note: 'First take: default state only, before the all-states grid.' }
    ]}
  ]}
];
