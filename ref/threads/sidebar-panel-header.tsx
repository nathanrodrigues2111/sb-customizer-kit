// The real drilled panel header (and Pro banner), in the kit page's states.
import { Cell, render } from "./_ref";
import { CUSTOMIZE, Drill, SETTINGS } from "./_schema";
render(<>
  <Cell state="default"><Drill tabs={CUSTOMIZE.slice(1)} open="Color Scheme" height={100} /></Cell>
  <Cell state="locked"><Drill tabs={SETTINGS} open="Filters" height={170} /></Cell>
  <Cell state="with description"><Drill tabs={SETTINGS} open="Sources" height={130} /></Cell>
</>, 375);
