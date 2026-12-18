// The real ProPanelBanner (drilled into a gated panel), in the kit page's states.
import { Cell, render } from "./_ref";
import { Drill, SETTINGS } from "./_schema";
render(<>
  <Cell state="default"><Drill tabs={SETTINGS} open="Filters" height={170} /></Cell>
  <Cell state="Elite"><Drill tabs={[{ ...SETTINGS[2], label: "Moderation", gate: { feature: "m", label: "Elite" } }]} open="Moderation" height={170} /></Cell>
</>, 375);
