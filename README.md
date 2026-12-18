# SB HTML Kit

Plain HTML and CSS components for Smash Balloon plugin admin screens. No JavaScript, no build step, no dependencies.

## Files

- `design/project/screens/styles/tokens.css`: design tokens (`--sb-*`), from `@smashballoons/tokens`.
- `design/project/screens/styles/components.css`: every component (`.sb-*` classes).
- `design/project/screens/styles/customizer.css`: the feed customizer (`.sb-cz-*`: the framework's 11 x-control kinds, top bar, sidebar, preview, template picker, embed and upsell modals; `.sb-fb-*` Facebook sample preview). Only for customizer screens; load it after components.css.
- `design/project/screens/styles/kit.css`: only for the style guide pages. Do not ship it.

## Browse the library

    bun design/tools/serve.ts

Open http://localhost:4321 (`PORT=4399` for another port). Every component screen shows all its variants and states at
once, then the HTML to copy. Hover and focus looks are forced there with `.is-hover` and `.is-focus`; real pages never
need those classes.

## Use it in a plugin

1. Copy `tokens.css` and `components.css` into the plugin, for example `assets/css/`.
2. Enqueue them on your admin page only:

       wp_enqueue_style( 'sb-tokens', plugins_url( 'assets/css/tokens.css', __FILE__ ), array(), '1.0.0' );
       wp_enqueue_style( 'sb-components', plugins_url( 'assets/css/components.css', __FILE__ ), array( 'sb-tokens' ), '1.0.0' );

3. Wrap the screen in `<div class="sb-root">` (font, colour, box sizing, focus rings), then paste snippets from the library.

Interactive parts use the platform: `popover` + `popovertarget` for modals and toasts, `<details>` for dropdown menus
and accordions, radios + `:has()` for tabs, `<input type="checkbox" role="switch">` for toggles, native `<select>`.
Forms post to PHP as usual.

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
