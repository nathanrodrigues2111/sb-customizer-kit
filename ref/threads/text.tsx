// The real Threads text as the customizer shows it (SchemaForm drilldown row, open onto TextInput).
import { Cell, render } from "./_ref";
import { Drill } from "./_schema";
const c = { id: "w", type: "text", label: "Show posts containing", placeholder: "summer, sale" };
const P = ({ control = c, v = "", open = false, label = "Filter Posts", height = 260 }: any) => (
  <Drill tabs={[{ id: "p", label: "Filters", sections: [{ id: "s", label, controls: [control] }] }]} values={{ w: v, h: "" }} open="Filters" row={open ? control.label : undefined} height={height} />
);
render(<>
  <Cell state="default"><P /></Cell>
  <Cell state="changed"><P v="summer, sale" /></Cell>
  <Cell state="field"><P open /></Cell>
  <Cell state="open"><P open /></Cell>
  <Cell state="locked"><P control={{ ...c, gate: { feature: "f", label: "Plus" } }} /></Cell>
  <Cell state="with help"><P control={{ ...c, help: "Separate words with commas." }} open /></Cell>
  <Cell state="textarea"><P control={{ id: "h", type: "textarea", label: "Hidden posts", placeholder: "One post ID or link per line", help: "These posts never show in this feed." }} label="Moderation" open height={360} /></Cell>
</>, 375);
