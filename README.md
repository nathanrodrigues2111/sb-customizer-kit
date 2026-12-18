# SB HTML Kit

Plain HTML and CSS components for Smash Balloon plugin admin screens. No JavaScript, no build step, no dependencies.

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
