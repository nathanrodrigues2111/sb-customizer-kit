import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { Number } from "../../base/TextField";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Feed Layout");
const n = T ? { label: "Number of Posts", minValue: 1, maxValue: 100, defaultValue: 12 } : { label: "Interval", strong: true, minValue: 1000, maxValue: 20000, defaultValue: 5000, compact: true };

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const noop = () => {};
const N = (p: Partial<Parameters<typeof Number>[0]>) => <Number label="Number of Posts" minValue={1} maxValue={100} defaultValue={12} {...p} />;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell label="Number of Posts" value="12" {...p} />;
if (T) mount("states", <>
  <PCell label="default"><P><N /></P></PCell>
  <PCell label="hover" force="hover"><P open><N /></P></PCell>
  <PCell label="focus" force="focus"><P open><N /></P></PCell>
  <PCell label="changed"><P value="20" /></PCell>
  <PCell label="open"><P open><N /></P></PCell>
  <PCell label="disabled"><P open><N isDisabled /></P></PCell>
  <PCell label="error"><P open value="0"><N defaultValue={0} minValue={undefined} error="Enter a number from 1 to 100." /></P></PCell>
  <PCell label="locked"><P plan="Plus" /></PCell>
  <PCell label="with help"><P open><N help="How many posts load at first." /></P></PCell>
</>);
else mount("states", <>
  <Cell label="default"><Number {...n} /></Cell>
  <Cell label="hover" force="hover"><Number {...n} /></Cell>
  <Cell label="focus" force="focus"><Number {...n} /></Cell>
  <Cell label="changed"><Number {...n} defaultValue={T ? 20 : 3000} /></Cell>
  <Cell label="disabled"><Number {...n} isDisabled /></Cell>
  <Cell label="error"><Number {...n} defaultValue={T ? 0 : 50} minValue={undefined} error={T ? "Enter a number from 1 to 100." : "Enter a number from 1000 to 20000."} /></Cell>
  <Cell label="locked"><Number {...n} locked plan={T ? "Plus" : undefined} /></Cell>
  {!T && <Cell label="full width"><Number label="Mobile" minValue={1} maxValue={6} defaultValue={1} /></Cell>}
  <Cell label="with help"><Number {...n} help={T ? "How many posts load at first." : "Milliseconds between slides."} /></Cell>
</>);
