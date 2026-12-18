import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { icons } from "../../base/icons";
import { SchemaIcon } from "../../base/lucide";
import { RadioCards, type RadioCard } from "../../base/RadioCards";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Feed Layout");
const ti = (n: string) => <SchemaIcon name={n} size={18} />;
const layouts: RadioCard[] = T
  ? [{ id: "list", label: "List", icon: ti("list") }, { id: "grid", label: "Grid", icon: ti("grid") },
    { id: "masonry", label: "Masonry", icon: ti("columns"), plan: "Basic" }, { id: "carousel", label: "Carousel", icon: ti("layout"), plan: "Basic" }]
  : [{ id: "list", label: "List", icon: icons.list }, { id: "grid", label: "Grid", icon: icons.grid },
    { id: "masonry", label: "Masonry", icon: icons.masonry }, { id: "carousel", label: "Carousel", icon: icons.carousel }];
const style: RadioCard[] = T
  ? [{ id: "boxed", label: "Boxed", icon: ti("grid"), description: "Each post sits in its own card." }, { id: "regular", label: "Regular", icon: ti("list"), description: "Posts run on, split by a hairline." }]
  : [{ id: "boxed", label: "Boxed", icon: icons.boxed }, { id: "regular", label: "Regular", icon: icons.thumbnail }];
const l = T ? { label: "Feed Layout", options: layouts } : { label: "Layout", strong: true, options: layouts };
const noop = () => {};

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const RC = (p: Partial<Parameters<typeof RadioCards>[0]>) => <RadioCards label="Feed Layout" options={layouts} defaultValue="list" onLockedPick={noop} {...p} />;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell label="Feed Layout" icon="grid" value="List" {...p} />;
if (T) mount("states", <>
  <PCell label="default"><P><RC /></P></PCell>
  <PCell label="hover"><P open><RC forced={["grid", "hover"]} /></P></PCell>
  <PCell label="focus"><P open><RC forced={["list", "focus"]} /></P></PCell>
  <PCell label="changed"><P value="Grid" /></PCell>
  <PCell label="open"><P open><RC /></P></PCell>
  <PCell label="disabled"><P open><RC isDisabled /></P></PCell>
  <PCell label="locked"><P plan="Plus" /></PCell>
  <PCell label="open, changed"><P open value="Grid"><RC defaultValue="grid" /></P></PCell>
  <PCell label="with description"><PanelCell panel="Posts" section="Post Card" label="Card Style" value="Boxed" open><RadioCards label="Card Style" options={style} defaultValue="boxed" /></PanelCell></PCell>
</>);
else mount("states", <>
  <Cell label="default"><RadioCards {...l} defaultValue="list" onLockedPick={noop} /></Cell>
  <Cell label="hover"><RadioCards {...l} defaultValue="list" forced={["grid", "hover"]} /></Cell>
  <Cell label="focus"><RadioCards {...l} defaultValue="list" forced={[T ? "list" : "grid", "focus"]} /></Cell>
  <Cell label="changed"><RadioCards {...l} defaultValue={T ? "grid" : "masonry"} /></Cell>
  <Cell label="disabled">{T ? <RadioCards label="Card Style" options={style} defaultValue="boxed" isDisabled /> : <RadioCards {...l} defaultValue="list" isDisabled />}</Cell>
  {!T && <Cell label="error"><RadioCards {...l} defaultValue="list" error="Could not save this setting." /></Cell>}
  <Cell label="locked">{T ? <RadioCards label="Card Style" options={style} defaultValue="boxed" locked plan="Plus" /> : <RadioCards {...l} defaultValue="list" locked />}</Cell>
  {T ? <Cell label="with description"><RadioCards label="Card Style" options={style} defaultValue="boxed" /></Cell> : <>
    <Cell label="locked option"><RadioCards {...l} options={layouts.map((o) => o.id === "carousel" ? { ...o, plan: "PRO" } : o)} defaultValue="list" onLockedPick={noop} /></Cell>
    <Cell label="appearance"><RadioCards label="Appearance" strong defaultValue="light" options={[
      { id: "light", label: "Light", icon: icons.sun }, { id: "dark", label: "Dark", icon: icons.moon }, { id: "inherit", label: "Auto", icon: icons.auto }]} /></Cell>
    <Cell label="post type"><RadioCards label="Post Type" strong defaultValue="boxed" options={style} /></Cell>
  </>}
</>);
