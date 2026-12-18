// A tiny static server for the app and its projects, plus the comments API. Run from anywhere: bun tools/serve.ts
// (PORT=5000 bun tools/serve.ts for another port; COMMENTS_FILE=/some/file.json to keep comments elsewhere).
// It serves the root folder's index.html at / (it forwards to app/, keeping the query and #hash), app/, and every
// project folder: a top folder whose name is [a-z0-9-]+ and that holds a screens.js (project/, starter/). Nothing
// else is served (not tools/, data/, dist/, .git or the docs). A folder answers with its index.html; nothing is
// cached, so a reload always shows the files as they are.
//
// Comments (app/comments/store.js is the client): JSON under /api/comments, kept in data/comments.json at the root
// (never served as a file). The file is made on the first write and replaced atomically
// (written beside it, then renamed); a missing or empty file reads as no comments. Writes are queued one at a time.
//   GET    /api/comments                    { threads }   every thread
//   GET    /api/comments?screen=<id>[&...]  { threads }   the threads on those screen ids
//   GET    /api/comments/<thread>           { thread }
//   POST   /api/comments                    { screen, author, text, anchor? }  -> 201 { thread }   a new thread
//   POST   /api/comments/<thread>           { author, text }                   -> 201 { thread }   a reply
//   PATCH  /api/comments/<thread>           { resolved }                       -> { thread }       resolve / reopen
//   PATCH  /api/comments/<thread>/<comment> { text }                           -> { thread }       edit (author only)
//   DELETE /api/comments/<thread>                                              -> { thread: null } (author only)
//   DELETE /api/comments/<thread>/<comment>                                    -> { thread }, or { thread: null } for
//                                                                                 the first comment (the whole thread)
// author is the commenter's email (lower-cased); text keeps its newlines.
// Every write sends X-PS-Key (the browser's random key; only its hash is stored) and, with a body, Content-Type
// application/json (so another site's page cannot post here without a CORS preflight, which this server never grants).
// Errors are { error } with 400 (bad input), 403 (not yours), 404, 405, 409 (too many), 413 (too big), 415, 500.
import { mkdir, rename, unlink } from "node:fs/promises";
import { dirname, join, normalize, relative, resolve, sep } from "node:path";

const ROOT = normalize(join(import.meta.dir, ".."));
const PORT = Number(process.env.PORT) || 4321;
const DATA = resolve(process.env.COMMENTS_FILE || join(import.meta.dir, "..", "data", "comments.json"));
const DATA_NAME = ((r) => (r && !r.startsWith("..") ? r : DATA))(relative(process.cwd(), DATA));

// ---------- comments ----------
const LIMIT = { body: 16_384, text: 4000, author: 254, threads: 5000, comments: 200, pts: 4, selector: 600 };
const SCREEN_RE = /^[A-Za-z0-9][A-Za-z0-9._~:-]{0,119}$/;
const KEY_RE = /^[A-Za-z0-9_-]{16,128}$/;
const ID_RE = /^[tc][a-z0-9]{12}$/;
// an email, lightly: something@something.something, no spaces or brackets; kept lower-case
const EMAIL_RE = /^[^\s@<>()\[\],;:"]+@[^\s@<>()\[\],;:"]+\.[^\s@<>()\[\],;:".]+$/;
const CONTROL = /[\u0000-\u0008\u000B-\u001F\u007F]/g;   // keeps \t and \n

type Pt = { s: string; x: number; y: number };
type Anchor = { pts: Pt[]; x: number; y: number; w: number };
type Comment = { id: string; author: string; owner: string; text: string; created: string; edited?: string };
type Thread = { id: string; screen: string; anchor: Anchor | null; n: number | null; resolved: boolean; created: string; updated: string; comments: Comment[] };
type Db = { version: 1; threads: Thread[] };

class Fail extends Error { constructor(public status: number, message: string) { super(message); } }
const bad = (msg: string) => new Fail(400, msg);

const ALPH = "abcdefghijklmnopqrstuvwxyz0123456789";
const rid = (p: "t" | "c") => p + Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => ALPH[b % 36]).join("");
const hash = (key: string) => new Bun.CryptoHasher("sha256").update("ps-comments:" + key).digest("hex").slice(0, 32);
const now = () => new Date().toISOString();

const text = (v: unknown, max: number, what: string, lines = false) => {
  if (typeof v !== "string") throw bad(`${what} must be text.`);
  let s = v.replace(/\r\n?/g, "\n").replace(CONTROL, "");
  if (!lines) s = s.replace(/\s+/g, " ");
  s = s.trim();
  if (!s) throw bad(`${what} is empty.`);
  if (s.length > max) throw bad(`${what} is longer than ${max} characters.`);
  return s;
};
const email = (v: unknown) => {
  const s = typeof v === "string" ? v.replace(CONTROL, "").trim().toLowerCase() : "";
  if (!s || s.length > LIMIT.author || !EMAIL_RE.test(s)) throw bad(`author must be an email address (at most ${LIMIT.author} characters).`);
  return s;
};
const num = (v: unknown, lo: number, hi: number, what: string) => {
  if (typeof v !== "number" || !Number.isFinite(v)) throw bad(`anchor.${what} must be a number.`);
  return Math.min(hi, Math.max(lo, Math.round(v * 10000) / 10000));
};
const anchorOf = (a: unknown): Anchor | null => {
  if (a === undefined || a === null) return null;
  if (typeof a !== "object" || Array.isArray(a)) throw bad("anchor must be an object or null.");
  const o = a as Record<string, unknown>;
  const pts = o.pts ?? [];
  if (!Array.isArray(pts) || pts.length > LIMIT.pts) throw bad(`anchor.pts must be a list of at most ${LIMIT.pts} points.`);
  return {
    pts: pts.map((p, i) => {
      if (!p || typeof p !== "object") throw bad(`anchor.pts[${i}] must be an object.`);
      const s = (p as Pt).s;
      if (typeof s !== "string" || !s || s.length > LIMIT.selector || /[\u0000-\u001F\u007F]/.test(s)) throw bad(`anchor.pts[${i}].s must be a selector of at most ${LIMIT.selector} characters.`);
      return { s, x: num((p as Pt).x, 0, 1, `pts[${i}].x`), y: num((p as Pt).y, 0, 1, `pts[${i}].y`) };
    }),
    x: num(o.x, 0, 100_000, "x"), y: num(o.y, 0, 1_000_000, "y"), w: num(o.w, 1, 20_000, "w"),
  };
};
// what a browser sees: no owner hashes, and mine for the one holding the key
const view = (t: Thread, owner: string | null) => ({ ...t, comments: t.comments.map(({ owner: o, ...c }) => ({ ...c, mine: !!owner && o === owner })) });

const load = async (): Promise<Db> => {
  let raw = "";
  try { raw = await Bun.file(DATA).text(); } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return { version: 1, threads: [] };
    throw e;
  }
  if (!raw.trim()) return { version: 1, threads: [] };
  let db: Db;
  try { db = JSON.parse(raw); } catch { throw new Fail(500, `${DATA_NAME} is not valid JSON. Fix it or move it aside; comments are not saved until then.`); }
  if (!db || typeof db !== "object" || !Array.isArray(db.threads)) throw new Fail(500, `${DATA_NAME} has no "threads" list. Fix it or move it aside.`);
  return db;
};
const save = async (db: Db) => {
  await mkdir(dirname(DATA), { recursive: true });
  const tmp = `${DATA}.${process.pid}.${rid("t").slice(1, 7)}.tmp`;
  await Bun.write(tmp, JSON.stringify(db, null, 2) + "\n");
  try { await rename(tmp, DATA); } catch (e) { await unlink(tmp).catch(() => {}); throw e; }
};
// one write at a time: read, change, write, then the next
let queue: Promise<unknown> = Promise.resolve();
const locked = <T>(fn: () => Promise<T>): Promise<T> => { const run = queue.then(fn, fn); queue = run.catch(() => {}); return run; };

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra } });

const readBody = async (req: Request): Promise<Record<string, unknown>> => {
  if (!/^application\/json\b/i.test(req.headers.get("content-type") ?? "")) throw new Fail(415, "Send JSON (Content-Type: application/json).");
  if (Number(req.headers.get("content-length") ?? 0) > LIMIT.body) throw new Fail(413, `The request is larger than ${LIMIT.body} bytes.`);
  const raw = await req.text();
  if (new TextEncoder().encode(raw).length > LIMIT.body) throw new Fail(413, `The request is larger than ${LIMIT.body} bytes.`);
  let b: unknown;
  try { b = JSON.parse(raw); } catch { throw bad("The request is not valid JSON."); }
  if (!b || typeof b !== "object" || Array.isArray(b)) throw bad("Send a JSON object.");
  return b as Record<string, unknown>;
};

const comments = async (req: Request, url: URL): Promise<Response> => {
  const rest = url.pathname.replace(/^\/api\/comments\/?/, "").split("/").filter(Boolean);
  if (rest.length > 2 || rest.some((p, i) => !ID_RE.test(p) || p[0] !== (i ? "c" : "t"))) throw new Fail(404, "No such thread or comment.");
  const [tid, cid] = rest;
  const k = req.headers.get("x-ps-key");
  const owner = k && KEY_RE.test(k) ? hash(k) : null;
  const m = req.method;

  if (m === "GET" || m === "HEAD") {
    if (cid) throw new Fail(405, "Use GET on a thread or on the list.");
    const db = await load();
    if (tid) {
      const t = db.threads.find((x) => x.id === tid);
      if (!t) throw new Fail(404, "No such thread.");
      return json({ thread: view(t, owner) });
    }
    const ids = url.searchParams.getAll("screen").flatMap((s) => s.split(",")).map((s) => s.trim()).filter(Boolean);
    const threads = ids.length ? db.threads.filter((t) => ids.includes(t.screen)) : db.threads;
    return json({ threads: threads.map((t) => view(t, owner)) });
  }
  if (m !== "POST" && m !== "PATCH" && m !== "DELETE") throw new Fail(405, `${m} is not allowed here.`);
  if (!owner) throw bad("Send X-PS-Key: the browser's comment key (16 to 128 letters, digits, - or _).");
  if (m === "POST" && cid) throw new Fail(405, "POST to the list (a new thread) or to a thread (a reply).");
  if (m !== "POST" && !tid) throw new Fail(405, `${m} a thread or a comment, not the list.`);
  const body = m === "DELETE" ? {} : await readBody(req);

  return locked(async () => {
    const db = await load();
    const find = () => {
      const t = db.threads.find((x) => x.id === tid);
      if (!t) throw new Fail(404, "No such thread.");
      return t;
    };
    const mine = (c: Comment) => { if (c.owner !== owner) throw new Fail(403, "Only its author can change this comment."); };

    if (m === "POST" && !tid) {   // a new thread
      const screen = typeof body.screen === "string" ? body.screen.trim() : "";
      if (!SCREEN_RE.test(screen)) throw bad("screen must be a screen id (letters, digits, . _ ~ : -, at most 120).");
      const anchor = anchorOf(body.anchor);
      const c: Comment = { id: rid("c"), author: email(body.author), owner, text: text(body.text, LIMIT.text, "The comment", true), created: now() };
      if (db.threads.length >= LIMIT.threads) throw new Fail(409, `There are already ${LIMIT.threads} threads; delete some first.`);
      const n = anchor ? db.threads.reduce((top, t) => (t.screen === screen && (t.n ?? 0) > top ? t.n! : top), 0) + 1 : null;
      const t: Thread = { id: rid("t"), screen, anchor, n, resolved: false, created: c.created, updated: c.created, comments: [c] };
      db.threads.push(t);
      await save(db);
      return json({ thread: view(t, owner) }, 201);
    }
    const t = find();
    if (m === "POST") {   // a reply
      if (t.comments.length >= LIMIT.comments) throw new Fail(409, `This thread already has ${LIMIT.comments} comments.`);
      const c: Comment = { id: rid("c"), author: email(body.author), owner, text: text(body.text, LIMIT.text, "The comment", true), created: now() };
      t.comments.push(c); t.updated = c.created;
      await save(db);
      return json({ thread: view(t, owner) }, 201);
    }
    if (m === "PATCH" && !cid) {   // resolve or reopen
      if (typeof body.resolved !== "boolean") throw bad("Send { resolved: true } or { resolved: false }.");
      t.resolved = body.resolved; t.updated = now();
      await save(db);
      return json({ thread: view(t, owner) });
    }
    const i = cid ? t.comments.findIndex((c) => c.id === cid) : 0;
    if (i < 0) throw new Fail(404, "No such comment.");
    mine(t.comments[i]);
    if (m === "PATCH") {   // edit
      const c = t.comments[i];
      c.text = text(body.text, LIMIT.text, "The comment", true); c.edited = t.updated = now();
      await save(db);
      return json({ thread: view(t, owner) });
    }
    // DELETE: the first comment takes its thread with it
    if (i === 0) { db.threads.splice(db.threads.indexOf(t), 1); await save(db); return json({ thread: null }); }
    t.comments.splice(i, 1); t.updated = now();
    await save(db);
    return json({ thread: view(t, owner) });
  });
};

// ---------- the server ----------
const server = Bun.serve({
  port: PORT,
  maxRequestBodySize: 64 * 1024,
  async fetch(req) {
    let rel: string, url: URL;
    try { url = new URL(req.url); rel = decodeURIComponent(url.pathname); } catch { return new Response("Bad request", { status: 400 }); }
    if (url.pathname === "/api/comments" || url.pathname.startsWith("/api/comments/")) {
      try { return await comments(req, url); } catch (e) {
        if (e instanceof Fail) return json({ error: e.message }, e.status, e.status === 405 ? { Allow: "GET, POST, PATCH, DELETE" } : {});
        console.error(e);
        return json({ error: "The comments server failed: " + (e as Error).message }, 500);
      }
    }
    if (url.pathname.startsWith("/api/")) return json({ error: "No such API." }, 404);
    // only the root's index.html, app/ and the project folders
    const top = rel.split("/")[1] ?? "";
    const served = rel === "/" || rel === "/index.html" || top === "app" ||
      (/^[a-z0-9-]+$/.test(top) && await Bun.file(join(ROOT, top, "screens.js")).exists());
    if (!served) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
    const path = normalize(join(ROOT, rel));
    if (path !== ROOT && !path.startsWith(ROOT + sep)) return new Response("Not found", { status: 404 });
    const headers = { "Cache-Control": "no-store" };
    const file = Bun.file(path);
    if (!rel.endsWith("/") && (await file.exists())) return new Response(file, { headers });
    // a folder: send /folder to /folder/ (so relative links resolve), then serve its index.html
    const index = Bun.file(join(path, "index.html"));
    if (await index.exists()) {
      if (!rel.endsWith("/")) return new Response(null, { status: 301, headers: { ...headers, Location: url.pathname + "/" + url.search } });
      return new Response(index, { headers });
    }
    return new Response("Not found", { status: 404, headers });
  },
});

console.log(`Prototype scaffold: http://localhost:${server.port}/  (comments: ${DATA_NAME})`);
