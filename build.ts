// Builds every page entry src/pages/<folder>/<page>.tsx to design/project/screens/lib/<folder>/<page>.js (ESM,
// minified). React and react-aria land once in a shared chunk under lib/chunks/. Run: bun run build
import { Glob } from "bun";
import { readdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const out = join(import.meta.dir, "design/project/screens/lib");
const entrypoints = [...new Glob("src/pages/*/*.tsx").scanSync(import.meta.dir)].map((f) => join(import.meta.dir, f));
const res = await Bun.build({
  entrypoints, outdir: out, root: join(import.meta.dir, "src/pages"), format: "esm", splitting: true, minify: true,
  naming: { chunk: "chunks/[name]-[hash].[ext]" },
  define: { "process.env.NODE_ENV": '"production"' },
});
if (!res.success) { console.error(...res.logs); process.exit(1); }
// Drop chunks this build no longer writes (generated files only), so lib/ holds exactly one build.
const live = new Set(res.outputs.map((o) => o.path));
for (const f of readdirSync(join(out, "chunks"))) if (!live.has(join(out, "chunks", f))) unlinkSync(join(out, "chunks", f));
for (const o of res.outputs) console.log(`${(o.size / 1024).toFixed(1).padStart(7)} KB  ${o.path.slice(out.length + 1)}`);
