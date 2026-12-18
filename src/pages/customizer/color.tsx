import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { ColorValue } from "../../base/Sidebar";
import { Color, THREADS_PRESETS } from "../../base/Color";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Load More Button");
const c = T ? { label: "Background", presets: THREADS_PRESETS } : { label: "Button color", picker: true };
const set = T ? "#0096cc" : "#0866ff";

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const Cc = (p: Partial<Parameters<typeof Color>[0]>) => <Color label="Background" presets={THREADS_PRESETS} {...p} />;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell panel="Color Scheme" section="Colors" label="Background" value={<ColorValue />} {...p} />;
if (T) mount("states", <>
  <PCell label="default"><P><Cc /></P></PCell>
  <PCell label="hover" force="hover"><P open><Cc /></P></PCell>
  <PCell label="focus" force="focus"><P open><Cc /></P></PCell>
  <PCell label="changed"><P value={<ColorValue hex="#0096cc" />} /></PCell>
  <PCell label="open" flow><P open value={<ColorValue hex="#141b38" />}><Cc defaultValue="#141b38" isOpen /></P></PCell>
  <PCell label="disabled"><P open value={<ColorValue hex="#141b38" />}><Cc defaultValue="#141b38" isDisabled /></P></PCell>
  <PCell label="locked"><P plan="Plus" /></PCell>
  <PCell label="open, set"><P open value={<ColorValue hex="#0096cc" />}><Cc defaultValue="#0096cc" /></P></PCell>
</>);
else mount("states", <>
  <Cell label="default"><Color {...c} /></Cell>
  <Cell label="hover" force="hover"><Color {...c} /></Cell>
  <Cell label="focus" force="focus"><Color {...c} defaultValue={T ? "" : set} /></Cell>
  <Cell label="changed"><Color {...c} defaultValue={set} /></Cell>
  <Cell label="open" flow><Color {...c} defaultValue={T ? "#141b38" : set} isOpen /></Cell>
  <Cell label="disabled"><Color {...c} defaultValue={T ? "#141b38" : set} isDisabled /></Cell>
  {!T && <Cell label="error"><Color {...c} defaultValue={set} error="Enter a 6-digit hex colour." /></Cell>}
  <Cell label="locked"><Color {...c} defaultValue={T ? "" : set} locked plan={T ? "Plus" : undefined} /></Cell>
  {!T && <Cell label="with help"><Color {...c} defaultValue={set} help="Leave empty to use the theme's colour." /></Cell>}
</>);
