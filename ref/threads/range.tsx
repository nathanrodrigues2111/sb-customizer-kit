// The real Threads range as the customizer shows it (SchemaForm drilldown row, open onto RangeSlider).
import { Cell, render } from "./_ref";
import { Drill } from "./_schema";
const c = { id: "v", type: "range", label: "Vertical", max: 64, suffix: "px" };
const P = ({ control = c, v = 16, open = false }: any) => (
  <Drill tabs={[{ id: "p", label: "Feed Layout", sections: [{ id: "s", label: "Spacing", controls: [control] }] }]} values={{ v }} open="Feed Layout" row={open ? control.label : undefined} height={260} />
);
render(<>
  <Cell state="default"><P /></Cell>
  <Cell state="changed"><P v={32} /></Cell>
  <Cell state="field"><P open /></Cell>
  <Cell state="open"><P open /></Cell>
  <Cell state="locked"><P control={{ ...c, gate: { feature: "f", label: "Plus" } }} /></Cell>
  <Cell state="min"><P v={0} open /></Cell>
  <Cell state="max"><P v={64} open /></Cell>
</>, 375);
