# SB HTML Kit

**Scope: the customizer UI only.** Top bar, sidebar panels and controls, customizer modals, and the preview pane
chrome (device switch, skeleton, frame). Out of scope: frontend feed output (post cards, poll, carousel, lightbox,
frontend load-more, header, credit, error card), connect flows and Settings pages. The posts inside the preview are
not part of the kit. The trimmed list of what is still missing: `docs/missing-components.md`.

Smash Balloon customizer components: the CSS, and React components on `react-aria-components` (RAC) that use it.
Pages being ported still show plain HTML (see "React components" below).

## What is in it

Only feed customizer components, in two sets. Every page shows each state in one labelled grid (hover and focus are
forced with `.is-hover` and `.is-focus`; real pages never need those classes), then the HTML to copy.

- **Threads** (`design/project/screens/threads/`, `threads.css`, classes `.sb-th-*`): the Threads Feed customizer,
  ported from sb-threads-feed master 563b196 and the JSX kit it imports (`@smashballoon/feed-framework-ui`,
  sb-framework main 4eab05e). Select, number, text and textarea, toggle, range, color, radio cards, multiselect,
  control rows ("Feed Layout  List v"), the panel list, Sections rows with the eye toggle, panel header, Customize and
  Settings tabs, top bar with Save states and toasts, preview toolbar with the device switch, plan-locked controls
  (Basic, Plus, Elite), the post card, the embed modal and the upgrade modal. Needs `threads.css` only, inside an
  element with `class="sb-th"`.
- **Facebook v5** (`design/project/screens/facebook-v5/`, `customizer.css`, classes `.sb-cz-*`): the Facebook Feed v5
  customizer, ported from custom-facebook-feed-pro feature/SMASH-3097-cff-v5-lab-5.0.0-beta.13 (7c63c53d5) and
  sb-framework feature/SMASH-2340-fw-v1 (f0e5cc4). The eleven x-control kinds (toggle, select, number, text, color,
  multiselect, segmented, radio cards, accent, checklist, device pair), plus top bar, sidebar, preview toolbar,
  template picker, embed modal and Pro upsell. Needs `tokens.css`, `components.css`, then `customizer.css`.

`kit.css` is only for the library pages. Do not ship it.

## Browse the library

    bun design/tools/serve.ts

Open http://localhost:4321 (`PORT=4399` for another port).

## Use it in a plugin

- Threads: copy `threads.css` into the plugin and enqueue it on the admin page
  (`wp_enqueue_style( 'sb-th', plugins_url( 'assets/css/threads.css', __FILE__ ), array(), '1.0.0' );`), wrap the screen
  in `<div class="sb-th">`, then paste snippets.
- Facebook v5: copy and enqueue `tokens.css`, `components.css` and `customizer.css` in that order, wrap the screen in
  `<div class="sb-root">`, then paste snippets.

Interactive parts use the platform: `<details>` for control rows, `<input type="checkbox" role="switch">` for toggles,
radios + `:has()` for radio cards. Open lists, popovers and modals are shown as static open states. Forms post to PHP
as usual.

## React components (react-aria-components)

Every component is being rebuilt as a React component on RAC, styled by the same CSS. Done so far: Select in both
sets (`threads/select.html`, `facebook-v5/select.html`): copy that pattern.

    bun install
    bun run build       # src/pages/*/*.tsx -> design/project/screens/lib/<folder>/<page>.js (+ lib/chunks/, React once)
    bun run typecheck   # tsc --noEmit, strict
    bun design/tools/check.ts

The built files are committed, so the library needs no build to view. Rebuild and commit `lib/` with every change.

### Files, per component

- `src/threads/<Component>.tsx` (`sb-th-` classes, `threads.css`) and `src/facebook-v5/<Component>.tsx`
  (`sb-cz-` classes, `customizer.css`). One file per component, shared icons in `src/threads/icons.tsx`.
- `src/pages/<folder>/<page>.tsx`: the page's states board, `mount("states", <>...<StateCell label="default">...)`.
  `src/kit/` holds `mount` and `StateCell` (library only, never shipped).
- `design/project/screens/<folder>/<page>.html`: header, twin line, `<div class="kit-grid" id="states">`, then the TSX
  snippet. Loads `<script type="module" src="../lib/<folder>/<page>.js">`. Copy `threads/select.html`.

### One template for both sets, so they compare side by side

- Same file name for the same component in both folders: `select`, `toggle`, `number`, `text`, `color`, `multiselect`,
  `topbar`, `preview-toolbar`, `embed-modal`, and so on. Where a counterpart exists, the header carries
  `<p class="kit-twin">Same as in Facebook v5: <a href="../facebook-v5/select.html">select.html</a></p>` (and the
  reverse). Rename a page to match its twin when they differ (with `also:` in the map).
- Same sections: `00 States`, then `01 TSX`.
- Same state order and words, skipping the ones a component does not have: `default`, `hover`, `focus`, `changed`,
  `open`, `disabled`, `error`, `locked`, `loading`. Page-specific extras come after, in plain words
  (`placeholder`, `with help`, `strong label`, `open, hover row`).

### States: RAC data attributes, forced looks

The CSS keys each look off RAC's data attributes, next to the old static class:
`[data-hovered]`, `[data-focus-visible]` (or `[data-focused]` where the source styles `:focus`), `[data-pressed]`,
`[data-disabled]`, `[data-selected]` / `[aria-selected=true]`, `[data-invalid]`, `[data-open]` / `[aria-expanded=true]`,
`[data-dragging]`. States RAC props can set are set by props (`isDisabled`, `isInvalid`, `isOpen`, `selectedKey`).
Hover and focus cannot be, so the cell gets `<StateCell force="hover">` / `force="focus"`, which puts
`data-force="hover"` on a wrapper; the CSS treats `[data-force=hover] .x` like `.x[data-hovered]` (and
`[data-force=focus] .x` like `.x[data-focus-visible]`). An item inside a collection takes `data-force` itself
(`.sb-th-option[data-force=hover]`). Real pages never set `data-force`.

### Scroll safety

- No `autoFocus`. A pinned-open overlay (`isOpen` on a states board) is `isNonModal` and its list gets
  `autoFocus={false}`, so nothing steals focus or locks scroll on load (see `src/threads/Select.tsx`).
- Overlays portal into their own cell (`StateCell` wraps children in react-aria's `UNSAFE_PortalProvider`), never
  `<body>`. Use `<StateCell flow>` for a pinned-open overlay: it sits in the cell's flow and the cell grows.
- `.kit-board` stays `overflow: clip`. Check: opening and picking must leave `scrollY` and the board's `scrollTop` as
  they were.

### Pixel fidelity: the reference harness (`ref/`)

Each port is matched to the REAL source component rendered in isolation, not to the old static page.

    bun ref/build.ts threads select        # writes ref/out/threads/select.html (gitignored)
    bun ref/compare.ts threads select      # needs the server on :4321; headless, 1440 wide

- `ref/build.ts` extracts the pinned source with `git archive` (never touches the clone's working tree) into
  `ref/.src/<commit>/`: Threads from `~/sb-framework` main `4eab05e` (`ui/src`, Tailwind `prefix(sbf)` compiled
  with its `admin.css`), Facebook v5 from `~/sb-framework` fw-v1 `f0e5cc4` (the TS kernel controls and their CSS,
  with the kit's `tokens.css` for the sb tokens). It bundles `ref/<folder>/<page>.tsx`, which renders the source
  component in the same states, each wrapped in `<div data-state="<kit label word>">`.
- `ref/compare.ts` pairs every reference `data-state` with the kit cell of the same label (`StateCell` sets
  `data-state`), and prints each part's computed styles that differ: label, trigger, value, icon, help or error
  text, popover, options (size, font, colours, padding, border, radius, shadow, outline, offset in the cell).
  Hover and focus are done for real on the reference's `default` cell and compared with the kit's forced cells; `open`
  is opened for real, last. It writes `ref.png`, `ref-open.png` and `kit.png` next to the reference.
- Done when only known, written-down differences remain (list them on the page's report). For a new component add
  `ref/<folder>/<page>.tsx`, and extend `PARTS` in `ref/compare.ts` if it has other parts.

## Rename the prefix

Two plugins on one admin screen can load different versions. To avoid clashes, give each a prefix by plain text
replace in both CSS files and your markup:

    sed -i 's/--sb-/--sbi-/g; s/\.sb-/.sbi-/g' tokens.css components.css
    # and in your templates: class="sb-  becomes  class="sbi-

Replace `--sb-` before `sb-` so the two never overlap. Keyframes (`sb-spin`, `sb-pop`, `sb-shimmer`) are renamed by
the same `sb-` replace if you run `s/sb-/sbi-/g` instead.

## Browser support

Current Chrome, Edge, Firefox and Safari (2024 and later). Needs `:has()`, the `popover` attribute, `popovertarget` and
`<details name>` (exclusive accordions). Older browsers: tabs show no panel and popovers stay hidden, so keep these
screens for WordPress admin users on evergreen browsers. Motion is reduced under `prefers-reduced-motion`.

## Licence

See `LICENSE`.
