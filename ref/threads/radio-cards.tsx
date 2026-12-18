// The real Threads radio cards as the customizer shows them (SchemaForm drilldown row, open onto RadioImage).
import { Cell, render } from "./_ref";
import { Drill } from "./_schema";
const gate = { feature: "f", label: "Basic" };
const layout = [{ value: "list", label: "List", icon: "list" }, { value: "grid", label: "Grid", icon: "grid" },
  { value: "masonry", label: "Masonry", icon: "columns", gate }, { value: "carousel", label: "Carousel", icon: "layout", gate }];
const style = [{ value: "boxed", label: "Boxed", icon: "grid", description: "Each post sits in its own card." }, { value: "regular", label: "Regular", icon: "list", description: "Posts run on, split by a hairline." }];
const c = { id: "layout", type: "radio-image", label: "Feed Layout", icon: "grid", options: layout };
const P = ({ control = c, v = "list", open = false, tab = "Feed Layout", sec = "Layout" }: any) => (
  <Drill tabs={[{ id: "p", label: tab, sections: [{ id: "s", label: sec, controls: [control] }] }]} values={{ [control.id]: v }} open={tab} row={open ? control.label : undefined} height={open ? 520 : 260} />
);
render(<>
  <Cell state="default"><P /></Cell>
  <Cell state="changed"><P v="grid" /></Cell>
  <Cell state="field"><P open /></Cell>
  <Cell state="open"><P open /></Cell>
  <Cell state="locked"><P control={{ ...c, gate: { feature: "g", label: "Plus" } }} /></Cell>
  <Cell state="open, changed"><P v="grid" open /></Cell>
  <Cell state="with description"><P control={{ id: "st", type: "radio-image", label: "Card Style", options: style }} v="boxed" open tab="Posts" sec="Post Card" /></Cell>
</>, 375);
