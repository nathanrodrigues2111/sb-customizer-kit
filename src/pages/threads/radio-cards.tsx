import { mount, StateCell } from "../../kit";
import { Locked } from "../../threads/Locked";
import { RadioCards, type RadioCard } from "../../threads/RadioCards";

const layout: RadioCard[] = [
  { id: "list", label: "List", icon: "list" },
  { id: "grid", label: "Grid", icon: "grid" },
  { id: "masonry", label: "Masonry", icon: "columns", plan: "Basic" },
  { id: "carousel", label: "Carousel", icon: "layout", plan: "Basic" },
];
const style: RadioCard[] = [
  { id: "boxed", label: "Boxed", icon: "grid", description: "Each post sits in its own card." },
  { id: "regular", label: "Regular", icon: "list", description: "Posts run on, split by a hairline." },
];

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><RadioCards label="Feed Layout" options={layout} defaultValue="list" /></Cell>
  <Cell label="hover"><RadioCards label="Feed Layout" options={layout} defaultValue="list" forceHoverId="grid" /></Cell>
  <Cell label="focus" force="focus"><RadioCards label="Feed Layout" options={layout} defaultValue="list" /></Cell>
  <Cell label="changed"><RadioCards label="Feed Layout" options={layout} defaultValue="grid" /></Cell>
  <Cell label="disabled"><RadioCards label="Card Style" options={style} defaultValue="boxed" isDisabled /></Cell>
  <Cell label="locked"><Locked plan="Plus" label="Card Style"><RadioCards label="Card Style" options={style} defaultValue="boxed" isDisabled /></Locked></Cell>
  <Cell label="with description"><RadioCards label="Card Style" options={style} defaultValue="boxed" /></Cell>
</>);
