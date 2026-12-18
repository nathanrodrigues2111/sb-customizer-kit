// The real Threads colour as the customizer shows it (SchemaForm drilldown row, open onto ColorInput).
import { Cell, render } from "./_ref";
import { Drill } from "./_schema";
const c = { id: "bg", type: "color", label: "Background" };
const P = ({ control = c, v = "", open = false, height = 260 }: any) => (
  <Drill tabs={[{ id: "p", label: "Color Scheme", sections: [{ id: "s", label: "Colors", controls: [control] }] }]} values={{ bg: v }} open="Color Scheme" row={open ? control.label : undefined} height={height} />
);
render(<>
  <Cell state="default"><P /></Cell>
  <Cell state="changed"><P v="#0096cc" /></Cell>
  <Cell state="field"><P open /></Cell>
  <Cell state="open"><P v="#141b38" open height={520} /></Cell>
  <Cell state="locked"><P control={{ ...c, gate: { feature: "f", label: "Plus" } }} /></Cell>
  <Cell state="open, set"><P v="#0096cc" open /></Cell>
</>, 375);
