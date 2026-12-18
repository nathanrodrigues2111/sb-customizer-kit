// Compares a kit page to its reference (ref/build.ts first), headless, at 1440 wide.
//   bun ref/compare.ts <plugin> <page> [outDir]
// Pairs every [data-state] of the reference with the kit cell of the same data-state, and prints each part's
// computed styles that differ (sizes by more than 1px). Hover and focus are done for real on the reference's
// "default" cell and compared with the kit's forced "hover" and "focus" cells. Writes ref.png and kit.png.
import { chromium, type Page } from "playwright";
import { join } from "node:path";
import { existsSync, readFileSync } from "node:fs";

const [plugin, page, outDir = join(import.meta.dir, "out", plugin)] = process.argv.slice(2);
const KIT = process.env.KIT_URL || "http://localhost:4321";
const PARTS: Record<string, string> = {
  label: ":is(label, span[id]):not([data-testid] *)",
  trigger: ":is(button, select)",
  value: "button > span:first-child",
  icon: "button svg",
  text: "p",
  popover: "[data-trigger]",
  option: "[role=option]",
  selected: "[role=option][aria-selected=true]",
};
// Optional per-page parts, ref/<plugin>/<page>.parts.json: extra or replaced selectors. "_trigger" is what hover, focus
// and open act on (default: the trigger part); a part set to "" is dropped.
const extra = join(import.meta.dir, plugin, `${page}.parts.json`);
if (existsSync(extra)) for (const [k, v] of Object.entries(JSON.parse(readFileSync(extra, "utf8")) as Record<string, string>)) {
  if (v) PARTS[k] = v; else delete PARTS[k];
}
// "_cell": the reference cell that hover and focus are done in (default "default"), e.g. an open row.
const TRIGGER = PARTS._trigger ?? PARTS.trigger ?? "button", FOCUS = PARTS._focus ?? TRIGGER, HCELL = PARTS._cell ?? "default";
delete PARTS._trigger; delete PARTS._focus; delete PARTS._cell;
const PROPS = ["width", "height", "font-family", "font-size", "font-weight", "line-height", "color", "background-color",
  "background-image", "padding-top", "padding-right", "padding-bottom", "padding-left", "border-top-width",
  "border-top-style", "border-top-color", "border-radius", "box-shadow", "outline-style", "outline-width", "outline-color", "opacity", "y"];

async function measure(p: Page, state: string) {
  return p.evaluate(([state, parts, props]) => {
    const cell = document.querySelector(`[data-state="${state}"]`);
    if (!cell) return null;
    const top = cell.firstElementChild!.getBoundingClientRect().top; // the kit cell pads its first child
    const probe = document.body.appendChild(document.createElement("i"));
    // One colour format for both (Tailwind emits oklch, the kit hex): sRGB, rounded to 0-255.
    const norm = (v: string) => v.replace(/(oklch|oklab|rgba?|color)\([^()]*\)/g, (c) => {
      probe.style.color = `color-mix(in srgb, ${c} 100%, transparent)`;
      const n = getComputedStyle(probe).color.match(/[\d.]+/g)!.slice(0, 4).map(Number);
      return `rgb(${n.slice(0, 3).map((x) => Math.round(x * 255)).join(" ")}${n[3] !== undefined && n[3] < 1 ? ` / ${n[3].toFixed(2)}` : ""})`;
    });
    const out: Record<string, Record<string, string>> = {};
    for (const [name, sel] of Object.entries(parts)) {
      const el = cell.querySelector(sel);
      if (!el) continue;
      const cs = getComputedStyle(el), r = el.getBoundingClientRect();
      out[name] = Object.fromEntries(props.map((k) =>
        [k, k === "width" ? `${r.width}px` : k === "height" ? `${r.height}px` : k === "y" ? `${Math.round(r.top - top)}px` : norm(cs.getPropertyValue(k))]));
    }
    probe.remove();
    return out;
  }, [state, PARTS, PROPS] as const);
}

// Tailwind stacks transparent placeholder shadows (ring, inset ring): drop them, order the rest.
const shadows = (v: string) => v.split(/,(?![^(]*\))/).map((s) => s.trim()).filter((s) => !/\/ 0.00\) 0px 0px 0px 0px/.test(s)).sort().join(", ") || "none";

function diff(state: string, a: any, b: any) {
  if (!b) return console.log(`${state}: no kit cell`);
  for (const part of Object.keys({ ...a, ...b })) {
    if (!a[part] || !b[part]) { console.log(`${state} ${part}: only in ${a[part] ? "ref" : "kit"}`); continue; }
    const none = (o: any, side: string) => o[`${side}-style`] === "none" || o[`${side}-width`] === "0px";
    for (const k of PROPS) {
      let x = a[part][k], y = b[part][k];
      if (/^outline-(style|width|color)/.test(k) && none(a[part], "outline") && none(b[part], "outline")) continue;
      if (/^border-top-(style|color)/.test(k) && none(a[part], "border-top") && none(b[part], "border-top")) continue;
      if (k === "box-shadow") [x, y] = [x, y].map(shadows);
      if (x === y) continue;
      const nx = parseFloat(x), ny = parseFloat(y);
      if (/px$/.test(x) && /px$/.test(y) && !/ /.test(x + y) && Math.abs(nx - ny) <= Math.max(1, Math.abs(nx) * 0.01)) continue;
      if (k === "font-family" && x.split(",")[0] === y.split(",")[0]) continue;
      if (k === "border-radius" && nx >= 9999 && ny >= 9999) continue; // fully round: Tailwind's calc(infinity) vs 9999px
      console.log(`${state} ${part} ${k}: ref ${x} | kit ${y}`);
    }
  }
}

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const ref = await ctx.newPage(), kit = await ctx.newPage();
await ref.goto(`file://${join(import.meta.dir, "out", plugin, `${page}.html`)}`);
// KIT_PAGE: the kit page under screens/, when it is not <plugin>/<page> (customizer/<comp>-facebook-v5).
await kit.goto(`${KIT}/project/screens/${process.env.KIT_PAGE ?? `${plugin}/${page}`}.html`);
await Promise.all([ref.waitForSelector("[data-state]"), kit.waitForSelector("[data-state]")]);
await ref.waitForTimeout(300); await kit.waitForTimeout(300);
await ref.screenshot({ path: join(outDir, "ref.png"), fullPage: true });
await kit.screenshot({ path: join(outDir, "kit.png"), fullPage: true });

const states = await ref.$$eval("[data-state]", (els) => els.map((e) => e.getAttribute("data-state")!));
for (const s of states) if (s !== "open" && s !== HCELL) diff(s, await measure(ref, s), await measure(kit, s));
const trig = `[data-state="${HCELL}"] ${TRIGGER}`;
await ref.hover(trig); await ref.waitForTimeout(250);
diff("hover", await measure(ref, HCELL), await measure(kit, "hover"));
await ref.mouse.move(0, 0); await ref.keyboard.press("Tab"); await ref.focus(`[data-state="${HCELL}"] ${FOCUS}`); await ref.waitForTimeout(250);
diff("focus", await measure(ref, HCELL), await measure(kit, "focus"));
// Open last: the reference opens for real (a modal popover would block the hovers above).
if (states.includes("open")) {
  await ref.mouse.move(0, 0); await ref.click(`[data-state="open"] ${TRIGGER}`); await ref.waitForTimeout(400);
  await ref.mouse.move(0, 0);
  diff("open", await measure(ref, "open"), await measure(kit, "open"));
  await ref.screenshot({ path: join(outDir, "ref-open.png"), fullPage: true });
}
await browser.close();
console.log(`compared ${states.length + 2} states; shots in ${outDir}`);
