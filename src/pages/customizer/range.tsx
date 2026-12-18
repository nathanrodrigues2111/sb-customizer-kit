import { mount, StateCell } from "../../kit";
import { Range } from "../../base/Range";

import { PanelCell } from "../../board/ThreadsPanel";
/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const R = (p: Partial<Parameters<typeof Range>[0]>) => <Range aria-label="Vertical" maxValue={64} suffix="px" defaultValue={16} {...p} />;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell section="Spacing" label="Vertical" value="16px" {...p} />;
mount("states", <>
  <PCell label="default"><P><R /></P></PCell>
  <PCell label="focus" force="focus"><P open><R /></P></PCell>
  <PCell label="changed"><P value="32px" /></PCell>
  <PCell label="open"><P open><R /></P></PCell>
  <PCell label="disabled"><P open><R isDisabled /></P></PCell>
  <PCell label="locked"><P plan="Plus" /></PCell>
  <PCell label="min"><P open value="0px"><R defaultValue={0} /></P></PCell>
  <PCell label="max"><P open value="64px"><R defaultValue={64} /></P></PCell>
</>);
