import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { Toggle } from "../../base/Toggle";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Lightbox");
const l = T ? "Show replies" : "Show Comments";

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell panel="Posts" section="Post Elements" label="Open media in a lightbox" {...p} />;
if (T) mount("states", <>
  <PCell label="default"><P toggle={<Toggle aria-label="Open media in a lightbox" />} /></PCell>
  <PCell label="focus" force="focus"><P toggle={<Toggle aria-label="Open media in a lightbox" />} /></PCell>
  <PCell label="changed"><P toggle={<Toggle aria-label="Open media in a lightbox" defaultSelected />} /></PCell>
  <PCell label="disabled"><P toggle={<Toggle aria-label="Open media in a lightbox" isDisabled />} /></PCell>
  <PCell label="locked"><P label="Show replies" plan="Basic" /></PCell>
  <PCell label="field, with help"><div style={{ maxWidth: 335 }}><Toggle label="Show replies" help="Visitors can open the replies under each post." defaultSelected /></div></PCell>
</>);
else mount("states", <>
  <Cell label="default"><Toggle label={l} /></Cell>
  {!T && <Cell label="hover" force="hover"><Toggle label={l} /></Cell>}
  <Cell label="focus" force="focus"><Toggle label={l} /></Cell>
  <Cell label="changed"><Toggle label={l} defaultSelected /></Cell>
  <Cell label="disabled"><Toggle label={l} defaultSelected={!T} isDisabled /></Cell>
  {!T && <Cell label="error"><Toggle label={l} defaultSelected error="Could not save this setting." /></Cell>}
  <Cell label="locked">{T ? <Toggle label={l} locked plan="Basic" /> : <Toggle label="Enable" strong defaultSelected locked />}</Cell>
  {T ? <>
    <Cell label="with help"><Toggle label={l} help="Visitors can open the replies under each post." defaultSelected /></Cell>
    <Cell label="no label"><Toggle aria-label="Open media in a lightbox" defaultSelected /></Cell>
  </> : <>
    <Cell label="strong label"><Toggle label="Enable" strong defaultSelected /></Cell>
    <Cell label="with help"><Toggle label="Swipe View for Reels" defaultSelected help="Swipe up and down between reels in the lightbox." /></Cell>
    <Cell label="pagination dots"><Toggle label="Pagination dots" strong defaultSelected /></Cell>
    <Cell label="info tip open"><div style={{ minHeight: 76 }}><Toggle label="Autoplay" tip="Moves to the next slide on its own." tipOpen /></div></Cell>
  </>}
</>);
