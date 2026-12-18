// Reference harness: renders the REAL source component in isolation, so a kit page can be matched to it.
//   bun ref/build.ts <plugin> <page>     e.g. bun ref/build.ts threads select
// Extracts the source at its pinned commit (git archive, the clone's working tree is never touched) into
// ref/.src/<commit>/, bundles ref/<plugin>/<page>.tsx against it, and writes ref/out/<plugin>/<page>.html.
// Then: bun ref/compare.ts <plugin> <page>
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { $ } from "bun";

export const SOURCES = {
  // Threads: @smashballoon/feed-framework-ui on sb-framework main (Tailwind, prefix sbf).
  threads: { repo: join(homedir(), "sb-framework"), commit: "4eab05e", tailwind: true, tokens: false },
  // Facebook v5: the fw-v1 TS kernel controls (plain CSS imported by the components; the sb tokens it reads, as in sb-common).
  "facebook-v5": { repo: join(homedir(), "sb-framework"), commit: "f0e5cc4", tailwind: false, tokens: true },
} as const;

const [plugin, page] = process.argv.slice(2) as [keyof typeof SOURCES, string];
const src = SOURCES[plugin];
if (!src || !page) throw new Error("usage: bun ref/build.ts <threads|facebook-v5> <page>");

const dir = import.meta.dir;
const tree = join(dir, ".src", src.commit);
if (!existsSync(tree)) {
  mkdirSync(tree, { recursive: true });
  await $`git -C ${src.repo} archive ${src.commit} ui/src | tar -x -C ${tree}`;
}
const out = join(dir, "out", plugin);
mkdirSync(out, { recursive: true });

const res = await Bun.build({
  entrypoints: [join(dir, plugin, `${page}.tsx`)],
  outdir: out,
  format: "iife", // file:// pages cannot load modules
  minify: false,
  define: { "process.env.NODE_ENV": '"production"', "import.meta.env": "{}" },
});
if (!res.success) throw new AggregateError(res.logs, "ref bundle failed");

if (src.tailwind) {
  const css = join(out, `${page}.tw.css`);
  writeFileSync(css, `@import "${tree}/ui/src/styles/admin.css";\n@source "${tree}/ui/src";\n`);
  await $`${join(dir, "..", "node_modules", ".bin", "tailwindcss")} -i ${css} -o ${join(out, `${page}.css`)}`.quiet();
}

const font = join(dir, "..", "design", "app", "assets", "fonts", "InterVariable.woff2");
writeFileSync(join(out, `${page}.html`), `<!doctype html><html><head><meta charset="utf-8">
<style>@font-face{font-family:InterVariable;src:url("file://${font}") format("woff2");font-weight:100 900}
body{margin:0;padding:24px;font:14px/1.5 InterVariable,sans-serif;-webkit-font-smoothing:antialiased;background:#fff}
#ref{display:grid;grid-template-columns:repeat(3,335px);gap:40px 24px;align-items:start}
[data-state]>span.ref-label{display:block;margin-top:8px;font:11px monospace;color:#888}</style>
${src.tokens ? `<link rel="stylesheet" href="file://${join(dir, "..", "design", "project", "screens", "styles", "tokens.css")}">` : ""}
${existsSync(join(out, `${page}.css`)) ? `<link rel="stylesheet" href="${page}.css">` : ""}
</head><body><div id="ref"></div><script src="${page}.js"></script></body></html>`);
console.log(`ref/out/${plugin}/${page}.html`);
