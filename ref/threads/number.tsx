// The real Threads number as the customizer shows it (SchemaForm drilldown row, open onto TextInput type number).
import { Cell, render } from "./_ref";
import { InPanel } from "./_schema";
const c = { id: "num", type: "number", label: "Number of Posts", min: 1, max: 100 };
render(<>
  <Cell state="default"><InPanel control={c} values={{ num: 12 }} /></Cell>
  <Cell state="changed"><InPanel control={c} values={{ num: 20 }} /></Cell>
  <Cell state="field"><InPanel control={c} values={{ num: 12 }} open /></Cell>
  <Cell state="open"><InPanel control={c} values={{ num: 12 }} open /></Cell>
  <Cell state="locked"><InPanel control={{ ...c, gate: { feature: "f", label: "Plus" } }} values={{ num: 12 }} /></Cell>
  <Cell state="with help"><InPanel control={{ ...c, help: "How many posts load at first." }} values={{ num: 12 }} open /></Cell>
</>, 375);
