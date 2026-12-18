// The real Threads multiselect as the customizer shows it (SchemaForm drilldown row, open onto MultiSelect).
import { Cell, render } from "./_ref";
import { Drill } from "./_schema";
const opts = ["Author avatar", "Author name", "Date", "Post text", "Media (image, video, polls, reposts)", "Likes, comments & views", "'View on Threads' link"].map((label, i) => ({ value: String(i), label }));
const all = opts.map((o) => o.value);
const c = { id: "el", type: "multiselect", label: "Visible Elements", options: opts };
const P = ({ control = c, v = all, open = false, tab = "Posts", sec = "Post Elements" }: any) => (
  <Drill tabs={[{ id: "p", label: tab, sections: [{ id: "s", label: sec, controls: [control] }] }]} values={{ el: v }} open={tab} row={open ? control.label : undefined} height={open ? 560 : 260} />
);
render(<>
  <Cell state="default"><P /></Cell>
  <Cell state="changed"><P v={["0", "1", "3", "4"]} /></Cell>
  <Cell state="field"><P open /></Cell>
  <Cell state="open"><P open /></Cell>
  <Cell state="locked"><P control={{ ...c, gate: { feature: "f", label: "Plus" } }} /></Cell>
  <Cell state="open, changed"><P v={["0", "1", "3", "4"]} open /></Cell>
  <Cell state="none selected"><P v={[]} /></Cell>
  <Cell state="nothing to choose"><P control={{ id: "el", type: "multiselect", label: "Show posts from", options: [] }} v={[]} open tab="Sources" sec="Accounts" /></Cell>
</>, 375);
