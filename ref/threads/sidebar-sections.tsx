// The real drilldown list with the Sections group and eye toggles, in the kit page's states.
import { Cell, render } from "./_ref";
import { Drill, SECTIONS, VALUES } from "./_schema";
render(<>
  <Cell state="default"><Drill tabs={SECTIONS} height={160} /></Cell>
  <Cell state="changed"><Drill tabs={SECTIONS} values={{ ...VALUES, showHeader: false }} height={160} /></Cell>
</>, 375);
