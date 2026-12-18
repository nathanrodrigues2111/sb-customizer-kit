import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { Text } from "../../base/TextField";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Load More Button");
const t = T ? { label: "Show posts containing", placeholder: "summer, sale" } : { label: "Button Text", placeholder: "Load more" };
const filled = T ? "summer, sale" : "Show more posts";

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const noop = () => {};
const X = (p: Partial<Parameters<typeof Text>[0]>) => <Text label="Show posts containing" placeholder="summer, sale" {...p} />;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell panel="Filters" back="Settings" section="Filter Posts" label="Show posts containing" value="Not set" {...p} />;
if (T) mount("states", <>
  <PCell label="default"><P><X /></P></PCell>
  <PCell label="hover" force="hover"><P open><X /></P></PCell>
  <PCell label="focus" force="focus"><P open><X /></P></PCell>
  <PCell label="changed"><P value="summer, sale" /></PCell>
  <PCell label="open"><P open><X /></P></PCell>
  <PCell label="disabled"><P open value="spoiler"><X defaultValue="spoiler" isDisabled /></P></PCell>
  <PCell label="error"><P open value="summer sale"><X defaultValue="summer sale" error="Separate words with commas." /></P></PCell>
  <PCell label="locked"><P plan="Plus" /></PCell>
  <PCell label="with help"><P open><X help="Separate words with commas." /></P></PCell>
  <PCell label="textarea"><PanelCell panel="Filters" back="Settings" section="Moderation" label="Hidden posts" open><Text label="Hidden posts" rows={4} placeholder="One post ID or link per line" help="These posts never show in this feed." /></PanelCell></PCell>
</>);
else mount("states", <>
  <Cell label="default"><Text {...t} /></Cell>
  <Cell label="hover" force="hover"><Text {...t} /></Cell>
  <Cell label="focus" force="focus"><Text {...t} defaultValue={T ? "summer" : "Load more"} /></Cell>
  <Cell label="changed"><Text {...t} defaultValue={filled} /></Cell>
  <Cell label="disabled"><Text {...t} label={T ? "Hide posts containing" : t.label} defaultValue={T ? "spoiler" : "Load more"} isDisabled /></Cell>
  <Cell label="error"><Text {...t} defaultValue={T ? "summer sale" : ""} error={T ? "Separate words with commas." : "Enter the button text."} /></Cell>
  <Cell label="locked"><Text {...t} defaultValue={T ? "" : "Load more"} locked plan={T ? "Plus" : undefined} /></Cell>
  {!T && <Cell label="placeholder"><Text {...t} /></Cell>}
  <Cell label="with help"><Text {...t} help={T ? "Separate words with commas." : "Shown on the button under the feed."} /></Cell>
  {T && <>
    <Cell label="textarea"><Text label="Hidden posts" rows={4} placeholder="One post ID or link per line" help="These posts never show in this feed." /></Cell>
    <Cell label="textarea focus" force="focus"><Text label="Hand-picked posts" rows={4} defaultValue={"3712345678901234567\n3712345678901234568"} /></Cell>
  </>}
</>);
