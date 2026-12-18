import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { Multiselect } from "../../base/Multiselect";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Filters", "Settings");
const opts = T
  ? ["Author avatar", "Author name", "Date", "Post text", "Media (image, video, polls, reposts)", "Likes, comments & views", "'View on Threads' link"].map((label, i) => ({ id: String(i), label }))
  : ["Statuses", "Photos", "Videos", "Events", "Albums"].map((label) => ({ id: label.toLowerCase(), label }));
const all = opts.map((o) => o.id);
const m = { label: T ? "Visible Elements" : "Post types", options: opts };
const accounts = [{ id: "a", label: "sbinsta2026 (threads)" }, { id: "b", label: "smashballoon (threads)" }];

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const M = (p: Partial<Parameters<typeof Multiselect>[0]>) => <Multiselect label="Visible Elements" options={opts} defaultValue={all} {...p} />;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell panel="Posts" section="Post Elements" label="Visible Elements" value="7 selected" {...p} />;
if (T) mount("states", <>
  <PCell label="default"><P><M /></P></PCell>
  <PCell label="focus"><P open><M forced={[all[0], "focus"]} /></P></PCell>
  <PCell label="changed"><P value="4 selected" /></PCell>
  <PCell label="open"><P open><M /></P></PCell>
  <PCell label="disabled"><P open><M isDisabled /></P></PCell>
  <PCell label="locked"><P plan="Plus" /></PCell>
  <PCell label="open, changed"><P open value="4 selected"><M defaultValue={["0", "1", "3", "4"]} /></P></PCell>
  <PCell label="none selected"><P value="None" /></PCell>
  <PCell label="nothing to choose"><PanelCell panel="Sources" back="Settings" description="Choose which connected Threads accounts this feed shows posts from." section="Connected sources" label="Show posts from" value="None" open><Multiselect label="Show posts from" options={[]} /></PanelCell></PCell>
</>);
else mount("states", <>
  <Cell label="default"><Multiselect {...m} defaultValue={all} /></Cell>
  {!T && <Cell label="hover" force="hover"><Multiselect {...m} defaultValue={all} /></Cell>}
  <Cell label="focus"><Multiselect {...m} defaultValue={all} forced={[all[0], "focus"]} /></Cell>
  <Cell label="changed"><Multiselect {...m} defaultValue={T ? ["0", "1", "3", "4"] : ["photos", "videos"]} /></Cell>
  <Cell label="disabled">{T ? <Multiselect label="Show posts from" options={accounts} defaultValue={["a"]} isDisabled /> : <Multiselect {...m} defaultValue={all} isDisabled />}</Cell>
  <Cell label="error">{T ? <Multiselect label="Show posts from" options={accounts} error="Pick at least one account." /> : <Multiselect {...m} defaultValue={[]} error="Pick at least one post type." />}</Cell>
  <Cell label="locked"><Multiselect {...m} defaultValue={all} locked plan={T ? "Plus" : undefined} /></Cell>
  {T && <Cell label="nothing to choose"><Multiselect label="Show posts from" options={[]} /></Cell>}
</>);
