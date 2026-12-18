# Screen library

A static screen library for one project: live iframe previews of every screen in nested folders, and a viewer over an
open screen with its states, versions, earlier versions and comments. There is no build step, no dependencies and
no deploy. Use bun, never npm or pnpm.

## Layout

```
index.html            forwards to app/ (keeps the query and #hash)
app/                  the app: the library, the viewer and comments. Never edit it (see "Updating the app")
project/              your project
  screens.js          the ONE screen map: `var FOLDERS = [ ... ]`, a plain script (no modules, no export)
  screens/            live screens: screens/<dir>/<file>.html
    styles/tokens.css   design tokens the screens share (the font comes from app/assets/fonts/)
    styles/placeholder.css  the placeholder look of the sample screens
  archive/            archived screens: archive/<dir>/<file>.html
tools/serve.ts        tiny Bun static server, plus the comments API (PORT env, default 4321)
tools/check.ts        checks that the map, the folders and every relative ref agree
data/comments.json    the comments: local data, made by the first comment, never served, ignored by git
```

The app opens `project/` by default. `?project=<name>` opens another project folder beside it (`[a-z0-9-]+`, holding its
own `screens.js`, `screens/` and `archive/`).

## The map (`project/screens.js`)

- A **folder** is `{ id, label, folders?: [...], screens?: [...] }`. It holds folders, screens or both.
  The sidebar shows folders only. Each subfolder previews up to four main screens with a Show all option.
  When a folder holds both, its own screens show under "Uncategorized".
- There is exactly one **Archive**: the top folder with `id: 'archive'`. Everything inside it, at any depth, is archived.
  Its first-level folders (like "Home study") are the Archive's sections in the library.
- Folder ids are unique among folders and never `all`. `#library/<folder id>` opens a folder's page. Screen ids live
  apart from folder ids, so a folder and a screen may share one (`home`).
- A **screen** is `{ id, label, file, note?, of?, ver?, hash?, q?, also?, section?, navigatorOnly? }`. Its file is
  `project/screens/` + `file` for a live screen and `project/archive/` + `file` for an archived one, wherever its folder
  sits. (The disk doesn't mirror the tree, so moving a screen between folders never changes its file.)
- `note`: one line about the screen. `q: 'empty=1'` (no `?`) and `hash: '#panel'` open the same file in another condition.
- `of:` on a live screen makes it a **state** of that main screen (same folder; the main has no `of:`).
- `ver:` on a live screen makes it a **version** of that screen or state (same folder): another take still being decided.
- `of:` on an archived screen names the live screen it is an earlier version of. The viewer lists it in that screen's
  Archive (in the inspector's Variants tab).
- `also: ['old-id']` lists old ids a merged or renamed screen replaces, so old `#links` still open it. They count as ids.
  Ids (with `also:` ids) are unique.
- `section: 'Dropdown variations'` on a state or version groups it under that heading in the viewer's Variants list
  (items with the same heading appear together, in map order). `NAVIGATOR_SECTIONS` in the map renames the default
  headings. `navigatorOnly: true` keeps a state or version out of the library's card counts and search.

## The rule

The map and the files always agree. **A file is in `archive/` exactly when the map lists it inside the Archive.**
Every `.html` under `project/screens/` and `project/archive/` is in the map, and every map entry's file exists.
Live entries are labelled by what they are ("Home", "Empty"), never with a version number. Version numbers
only appear in archive labels ("Home v1"), where they tell the past apart.

## Add a folder

Add `{ id, label, screens: [...] }` (or `folders:`) where it belongs in the tree in `project/screens.js`. It needs at
least one screen or folder in it. Top folders show in map order, the Archive last.

## Add a screen

1. Create `project/screens/<dir>/<file>.html` from an existing placeholder (it links `../styles/tokens.css` and `../styles/placeholder.css`).
2. Add `{ id, label, file: '<dir>/<file>.html' }` to the folder it belongs in, in `project/screens.js`.

A screen that links to another screen with a plain `<a href>` is followed by the viewer when it posts
`{ type: 'ps-screen', path: location.pathname }` to its parent (the placeholders show how).

## Add a state

1. If the state is the same page in another condition, reuse the main screen's file with `q:` or `hash:`. Otherwise create its own file.
2. Add an entry with `of: '<main id>'` right after the main screen, in the same folder.

## Add a version

1. Create `project/screens/<dir>/<file>-<what is different>.html` (named by what it is, not a number).
2. Add an entry with `ver: '<screen or state id>'` right after that screen, in the same folder. Label it by what it tries.

## Pick a version

1. Move the screen's current file to `project/archive/<dir>/<file>-v<n>.html` and fix its relative paths.
2. Move the chosen version's file into the screen's file name (`<file>.html`). Keep the screen's id and label.
3. Move every other version's file to `project/archive/<dir>/` and fix its relative paths.
4. In the map, add an archive entry for the old file (id `<id>-v<n>`) and move the other versions' entries into a folder
   in the Archive. Each gets `of: '<screen id>'`, a version number in its label and no `ver:`.
5. Delete the chosen version's entry and add its id to the screen's `also:`, so its `#link` still works.

## Archive a screen

1. Move the file from `project/screens/<dir>/` to `project/archive/<dir>/`.
2. Fix its relative paths: `../styles/` becomes `../../screens/styles/`, and so on for every relative `href`, `src` and `url()`.
3. Move its entry into a folder in the Archive. Drop `ver:`; set `of:` to the live screen it was an earlier version of, if any.
4. Fix every link to it, and any `of:` or `ver:` that named it.

## Rename an id

1. Change `id:` and add the old id to `also:`.
2. Update every `of:` and `ver:` that used the old id.

## Comments

Comments (or C) on an open screen shows its threads (reply, resolve, edit or delete your own) and its numbered pins.
With Pin on, a click on the screen places the comment's pin; without one the comment is unpinned. There are no
accounts: the email is the author (remembered in this browser); who may edit or delete is decided by a random
per-browser key.

- **Per screen id.** A thread belongs to the id that was open, so each state and version has its own. Renaming an id
  keeps its comments only if the old id goes in `also:`.
- **Screens stay untouched.** No screen page needs comment code. A pin's anchor is the element under the click plus
  where in its box, so reworking a screen's markup can move its pins.
- **Where they are kept.** `bun tools/serve.ts` serves a JSON API at `/api/comments` (the routes are listed at the top
  of `tools/serve.ts`) and keeps everything in `data/comments.json`. Delete it to start over. `COMMENTS_FILE=<path>`
  keeps it elsewhere. On a plain static host (no API) comments fall back to this browser's localStorage.

## Updating the app

Never edit anything in `app/`: your project's look belongs in `project/screens/styles/`. To take a newer version of the
app, replace the whole `app/` folder (and `tools/serve.ts`, `tools/check.ts`) with the ones from a newer template.

Always finish by running `bun tools/check.ts`. Preview with `bun tools/serve.ts`.
