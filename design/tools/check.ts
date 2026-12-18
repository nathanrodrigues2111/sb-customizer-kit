// Checks that the app and its projects hang together. A project is a top folder ([a-z0-9-]+) holding a screens.js:
// project/ and starter/ here, project/ in a template made by tools/release.ts. For each project:
//   1. every map entry's file exists, and every .html under <project>/screens/ and <project>/archive/ is in the map
//   2. a file is under archive/ exactly when its entry is inside the Archive folder
//   3. ids (and also: ids) are unique; of: and ver: name real ids of the right kind, in the same folder
//   4. folders: exactly one top folder with id 'archive'; folder ids unique (and never 'all'); none empty
// and for app/, every project and the root index.html:
//   5. every relative href / src / url() / @import in HTML and CSS points at a file that exists, inside app/ or a
//      project folder (what tools/serve.ts serves)
// Run from anywhere: bun tools/check.ts. Another root (a built template, a test): bun tools/check.ts <dir>.
import { Glob } from "bun";
import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize, relative, resolve, sep } from "node:path";

const ROOT = resolve(process.argv[2] ?? process.env.ROOT ?? join(import.meta.dir, ".."));
const APP = join(ROOT, "app");
const problems: string[] = [];
const fail = (msg: string): never => { console.log(msg); process.exit(1); };
const rel = (p: string) => relative(ROOT, p) || ".";

if (!existsSync(join(APP, "index.html"))) fail(`No app at ${join(APP, "index.html")}. Copy app/ from the template (see README.md).`);
const PROJECTS = readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^[a-z0-9-]+$/.test(d.name) && d.name !== "app" && existsSync(join(ROOT, d.name, "screens.js")))
  .map((d) => d.name).sort();
if (!PROJECTS.includes("project")) fail(`No project at ${join(ROOT, "project", "screens.js")}. The app opens project/ by default: create project/screens.js with \`var FOLDERS = [ ... ]\` (see CLAUDE.md).`);

type Screen = { id: string; label: string; file: string; note?: string; of?: string; ver?: string; hash?: string; q?: string; also?: string[] };
type Folder = { id: string; label: string; folders?: Folder[]; screens?: Screen[] };

const files = (cwd: string, pattern: string) =>
  existsSync(cwd) ? [...new Glob(pattern).scanSync({ cwd, dot: false })].filter((f) => !/(^|\/)node_modules\//.test(f)).sort() : [];
const under = (p: string, dir: string) => p === dir || p.startsWith(dir + "/");

const counts: string[] = [];
for (const NAME of PROJECTS) {
  const SITE = join(ROOT, NAME);
  const MAP = join(SITE, "screens.js");
  const before = problems.length;
  // Load the map the way the app does: a plain script that defines FOLDERS
  let loaded: unknown;
  try {
    loaded = new Function((await Bun.file(MAP).text()) + "\n;return typeof FOLDERS === 'undefined' ? undefined : FOLDERS;")();
  } catch (e) {
    problems.push(`${NAME}/screens.js does not run as a plain script: ${(e as Error).message}`);
    continue;
  }
  if (!Array.isArray(loaded)) { problems.push(`${NAME}/screens.js must define \`var FOLDERS = [ ... ]\` (an array of folders).`); continue; }
  const TOP = loaded as Folder[];
  const say = (msg: string) => problems.push(`${NAME}: ${msg}`);

  // ---- 4. folders, and collect the screens in them
  type Entry = { s: Screen; folder: Folder; archived: boolean; path: string };
  const entries: Entry[] = [];
  const folderIds = new Map<string, string>();
  let folderCount = 0;
  if (TOP.filter((f) => f?.id === "archive").length !== 1) say(`map: there must be exactly one top folder with id 'archive' (found ${TOP.filter((f) => f?.id === "archive").length})`);
  const walk = (f: Folder, where: string, depth: number, archived: boolean) => {
    if (!f || typeof f !== "object") { say(`map: ${where} holds something that is not a folder`); return; }
    folderCount++;
    const name = typeof f.id === "string" && f.id ? `folder ${f.id}` : `a folder in ${where}`;
    if (typeof f.id !== "string" || !f.id) say(`map: ${name} has no id`);
    else {
      if (folderIds.has(f.id)) say(`duplicate id   folder ${f.id} is used twice: in ${folderIds.get(f.id)} and in ${where}`);
      folderIds.set(f.id, where);
      if (f.id === "all") say(`map: folder id 'all' is taken (#library is every top folder); rename the folder`);
      if (f.id === "archive" && depth > 0) say(`map: folder id 'archive' is only for the top Archive folder (one sits in ${where})`);
    }
    if (typeof f.label !== "string" || !f.label) say(`map: ${name} has no label`);
    if (f.folders !== undefined && !Array.isArray(f.folders)) say(`map: ${name} has folders: that is not an array`);
    if (f.screens !== undefined && !Array.isArray(f.screens)) say(`map: ${name} has screens: that is not an array`);
    const kids = Array.isArray(f.folders) ? f.folders : [], screens = Array.isArray(f.screens) ? f.screens : [];
    if (!kids.length && !screens.length) say(`map: ${name} is empty; a folder holds folders, screens or both`);
    for (const s of screens) {
      if (!s || typeof s.id !== "string" || !s.id) { say(`map: ${name}: a screen has no id`); continue; }
      if (typeof s.label !== "string") say(`map: ${s.id} has no label`);
      if (typeof s.file !== "string" || !s.file) { say(`map: ${s.id} has no file`); continue; }
      if (/[?#]/.test(s.file)) say(`map: ${s.id} has file: '${s.file}'; put a query in q: and a hash in hash:, not in file:`);
      const path = normalize(join(archived ? "archive" : "screens", s.file.replace(/[?#].*$/, "")));
      entries.push({ s, folder: f, archived, path });
    }
    for (const k of kids) walk(k, name, depth + 1, archived);
  };
  for (const f of TOP) walk(f, "the top", 0, f?.id === "archive");

  // ---- 1 and 2. files on disk
  const listed = new Map<string, Entry[]>();
  for (const e of entries) listed.set(e.path, [...(listed.get(e.path) ?? []), e]);
  for (const e of entries) {
    if (!e.path.endsWith(".html")) say(`map: ${e.s.id} has file: '${e.s.file}', which is not an .html page`);
    if (!existsSync(join(SITE, e.path))) say(`missing file   ${e.s.id} -> ${e.path}`);
    if (e.archived && !under(e.path, "archive")) say(`not archived   ${e.s.id} is in the Archive but its file ${e.path} is outside archive/`);
    if (!e.archived && !under(e.path, "screens")) say(`misplaced      ${e.s.id} is a live screen but its file ${e.path} is outside screens/ (a file: may not climb out with ..)`);
  }
  for (const [path, es] of listed) {
    const kinds = new Set(es.map((e) => e.archived));
    if (kinds.size > 1) say(`map: ${path} is listed both live (${es.filter((e) => !e.archived).map((e) => e.s.id).join(", ")}) and archived (${es.filter((e) => e.archived).map((e) => e.s.id).join(", ")})`);
  }
  for (const f of [...files(SITE, "screens/**/*.html"), ...files(SITE, "archive/**/*.html")]) {
    if (!listed.has(f)) say(`not in map     ${f} (list it in ${NAME}/screens.js${f.startsWith("archive/") ? " inside the Archive folder" : ""}, or delete it)`);
  }

  // ---- 3. ids, of:, ver:
  const byId = new Map<string, Entry>();
  for (const e of entries) {
    for (const id of [e.s.id, ...(Array.isArray(e.s.also) ? e.s.also : [])]) {
      const prev = byId.get(id);
      const who = (x: Entry) => (x.s.id === id ? `screen ${id} in folder ${x.folder.id}` : `also: of screen ${x.s.id}`);
      if (prev) say(`duplicate id   ${id} is used twice: ${who(prev)} and ${who(e)}`);
      else byId.set(id, e);
    }
    if (e.s.also !== undefined && !Array.isArray(e.s.also)) say(`map: ${e.s.id} has also: that is not an array`);
  }
  for (const e of entries) {
    const { s } = e;
    for (const field of ["of", "ver"] as const) {
      const ref = s[field];
      if (ref === undefined) continue;
      const tag = `bad ${field}:`.padEnd(15);
      const t = byId.get(ref);
      if (!t) { say(`${tag}${s.id} has ${field}: '${ref}', which is no id in the map`); continue; }
      if (t.s.id === s.id) { say(`${tag}${s.id} has ${field}: pointing at itself`); continue; }
      if (t.archived) say(`${tag}${s.id} has ${field}: '${ref}', which is an archived screen (it must name a live one)`);
      if (e.archived && field === "ver") say(`${tag}${s.id} is archived and has ver:; only live screens have versions (use of: to name the live screen)`);
      if (e.archived || t.archived) continue;
      if (field === "of" && t.folder !== e.folder) say(`${tag}${s.id} (folder ${e.folder.id}) is a state of '${ref}' in another folder (${t.folder.id}); a state stays in its main screen's folder`);
      if (field === "ver" && t.folder !== e.folder) say(`${tag}${s.id} (folder ${e.folder.id}) is a version of '${ref}' in another folder (${t.folder.id}); a version stays in its screen's folder`);
      if (field === "of" && t.s.of !== undefined) say(`${tag}${s.id} is a state of '${ref}', which is itself a state; name the main screen`);
      if (field === "ver" && t.s.ver !== undefined) say(`${tag}${s.id} is a version of '${ref}', which is itself a version; name the screen or state`);
    }
  }

  const live = entries.filter((e) => !e.archived).length;
  if (problems.length === before) counts.push(`${NAME}/: ${folderCount} folders, ${live} live and ${entries.length - live} archived entries`);
}

// ---- 5. relative refs in markup and styles (paths built in JS are not checked)
const ATTR = /\s(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi;
const URL_ = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]*))\s*\)/gi;
const IMPORT = /@import\s+(?:"([^"]*)"|'([^']*)')/gi;
let refCount = 0;
const SERVED = ["app", ...PROJECTS];
const pages = [
  ...(existsSync(join(ROOT, "index.html")) ? ["index.html"] : []),
  ...SERVED.flatMap((d) => files(join(ROOT, d), "**/*.{html,css}").map((f) => d + "/" + f)),
];
for (const f of pages) {
  let text = await Bun.file(join(ROOT, f)).text();
  if (f.endsWith(".html")) {
    text = text.replace(/<!--[\s\S]*?-->/g, "").replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1</script>");
  } else {
    text = text.replace(/\/\*[\s\S]*?\*\//g, "");
  }
  const refs = new Set<string>();
  for (const re of f.endsWith(".html") ? [ATTR, URL_] : [URL_, IMPORT]) for (const m of text.matchAll(re)) refs.add((m[1] ?? m[2] ?? m[3] ?? "").trim());
  for (const raw of refs) {
    // skip absolute URLs and other schemes (http:, https:, data:, mailto:, …), protocol-relative //, #-only and template bits
    if (!raw || raw.startsWith("#") || raw.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(raw) || /\$\{|\{\{|['"+]/.test(raw)) continue;
    const bare = raw.replace(/[?#].*$/, "");
    if (!bare) continue;
    refCount++;
    let target: string;
    try { target = decodeURI(bare); } catch { target = bare; }
    // root-relative refs resolve against the root, which tools/serve.ts serves at /
    let p = target.startsWith("/") ? join(ROOT, target) : join(ROOT, dirname(f), target);
    if (bare.endsWith("/") || (existsSync(p) && statSync(p).isDirectory())) p = join(p, "index.html");
    const r = relative(ROOT, p);
    if (r !== "index.html" && !SERVED.some((d) => r.startsWith(d + sep))) problems.push(`broken ref     ${f} -> ${raw} (points outside app/ and the project folders, which is not served)`);
    else if (!existsSync(p)) problems.push(`broken ref     ${f} -> ${raw}`);
  }
}

if (problems.length) {
  console.log(problems.join("\n"));
  console.log(`\n${problems.length} problem(s) in ${ROOT}`);
  process.exit(1);
}
console.log(`${rel(ROOT) === "." ? "The root" : rel(ROOT)} is consistent: ${counts.join("; ")} match the folders; ${refCount} refs in app/ and the projects resolve`);
