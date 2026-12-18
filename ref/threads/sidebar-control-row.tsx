// The real drilled panel rows (AccordionItem, PanelRow), in the kit page's states.
import { Cell, render } from "./_ref";
import { CUSTOMIZE, Drill, TOGGLES } from "./_schema";
render(<>
  <Cell state="default"><Drill tabs={CUSTOMIZE} open="Feed Layout" /></Cell>
  <Cell state="open"><Drill tabs={CUSTOMIZE} open="Feed Layout" row="Feed Layout" height={900} /></Cell>
  <Cell state="locked"><Drill tabs={TOGGLES} open="Rows" /></Cell>
  <Cell state="open, range"><Drill tabs={CUSTOMIZE} open="Feed Layout" row="Corner Radius" /></Cell>
  <Cell state="open, color"><Drill tabs={CUSTOMIZE} open="Feed Layout" row="Background" /></Cell>
  <Cell state="open, multiselect"><Drill tabs={CUSTOMIZE} open="Feed Layout" row="Visible Elements" height={900} /></Cell>
</>, 375);
