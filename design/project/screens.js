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
  { id: 'examples', label: 'Examples', screens: [
    { id: 'feeds-list', label: 'Feeds list', file: 'examples/feeds-list.html', note: 'All Feeds: sidebar, notice, table, pagination.' },
    { id: 'feeds-list-empty', label: 'Empty', file: 'examples/feeds-list.html', hash: '#empty', of: 'feeds-list', note: 'No feeds yet.' },
    { id: 'feeds-list-loading', label: 'Loading', file: 'examples/feeds-list.html', hash: '#loading', of: 'feeds-list', note: 'Skeleton while feeds load.' },
    { id: 'customizer', label: 'Customizer panel', file: 'examples/customizer.html', note: 'Feed customizer: accordion of row fields, preview.' },
    { id: 'customizer-saved', label: 'Saved', file: 'examples/customizer.html', hash: '#saved', of: 'customizer', note: 'After Save: success toast.' },
    { id: 'settings', label: 'Settings and licence', file: 'examples/settings.html', note: 'Tabs, licence card, toggles.' },
    { id: 'settings-expired', label: 'Licence expired', file: 'examples/settings.html', hash: '#expired', of: 'settings', note: 'Expired licence: error badge and notice.' }
  ]},
  { id: 'archive', label: 'Archive', folders: [
    { id: 'button-study', label: 'Button study', screens: [
      { id: 'button-v1', label: 'Button v1', file: 'components/button-v1.html', of: 'button', note: 'First take: default state only, before the all-states grid.' }
    ]}
  ]}
];
