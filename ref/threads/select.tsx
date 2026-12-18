// The real Threads select as the customizer shows it (SchemaForm drilldown row, open onto the kit's Select).
import { Cell, render } from "./_ref";
import { InPanel } from "./_schema";
const gate = (label: string) => ({ feature: `f-${label}`, label });
const c = { id: "sortby", type: "select", label: "Display posts by", options: [
  { value: "newest", label: "Newest first" }, { value: "oldest", label: "Oldest first" },
  { value: "likes", label: "Most liked", gate: gate("Plus") }, { value: "random", label: "Random", gate: gate("Plus") }] };
render(<>
  <Cell state="default"><InPanel control={c} values={{ sortby: "newest" }} /></Cell>
  <Cell state="changed"><InPanel control={c} values={{ sortby: "oldest" }} /></Cell>
  <Cell state="field"><InPanel control={c} values={{ sortby: "newest" }} open height={330} /></Cell>
  <Cell state="open"><InPanel control={c} values={{ sortby: "newest" }} open height={480} /></Cell>
  <Cell state="locked"><InPanel control={{ ...c, gate: gate("Plus") }} values={{ sortby: "newest" }} /></Cell>
  <Cell state="with help"><InPanel control={{ ...c, help: "Most liked and Random need the Plus plan." }} values={{ sortby: "newest" }} open height={330} /></Cell>
</>, 375);
