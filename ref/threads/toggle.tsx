// The real Threads toggle as the customizer shows it (SchemaForm PanelRow switch row), plus the Toggle with help.
import { Cell, render } from "./_ref";
import { Drill } from "./_schema";
// @ts-ignore plain JSX source
import { Toggle } from "./../.src/4eab05e/ui/src/components/Toggle.jsx";
const c = { id: "lb", type: "toggle", label: "Open media in a lightbox" };
const P = ({ control = c, v = false }: any) => (
  <Drill tabs={[{ id: "p", label: "Posts", sections: [{ id: "s", label: "Post Elements", controls: [control] }] }]} values={{ lb: v }} open="Posts" height={240} />
);
render(<>
  <Cell state="default"><P /></Cell>
  <Cell state="changed"><P v /></Cell>
  <Cell state="locked"><P control={{ id: "r", type: "toggle", label: "Show replies", gate: { feature: "f", label: "Basic" } }} /></Cell>
  <Cell state="field, with help"><div style={{ maxWidth: 335 }}><Toggle label="Show replies" description="Visitors can open the replies under each post." checked /></div></Cell>
</>, 375);
