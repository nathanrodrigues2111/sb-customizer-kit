import { mount, StateCell } from "../../kit";
import { Checklist, type ChecklistRow } from "../../base/Checklist";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin sb-panel">{p.children}</div></StateCell>;
const header: ChecklistRow[] = [{ id: "headerCover", label: "Cover Photo" }, { id: "headerNameAvatar", label: "Name and Avatar" }, { id: "headerAbout", label: "About (Bio and Likes)" }];
const POSTS = [["showAuthor","Post Author"],["showText","Post Text"],["showDate","Date"],["showMedia","Photos/Videos"],["showStats","Likes, Shares and Comments"],["showEventTitle","Event Title"],["showEventDetails","Event Details"],["showActions","Post Action Links"],["showSharedLink","Shared Link Box"]];
const h = { heading: "Elements", label: "Elements", rows: header };
const all = header.map((r) => r.id);

mount("states", <>
  <Cell label="default"><Checklist {...h} defaultValue={all} /></Cell>
  <Cell label="hover"><Checklist {...h} defaultValue={all} forced={["headerNameAvatar", "hover"]} /></Cell>
  <Cell label="focus"><Checklist {...h} defaultValue={all} forced={["headerCover", "focus"]} /></Cell>
  <Cell label="changed"><Checklist {...h} defaultValue={["headerCover", "headerAbout"]} /></Cell>
  <Cell label="disabled"><Checklist {...h} defaultValue={all} isDisabled /></Cell>
  <Cell label="locked"><Checklist {...h} rows={[header[0], { ...header[1], locked: true }, { ...header[2], locked: true }]} defaultValue={all} /></Cell>
  <Cell label="muted"><Checklist heading="Elements" label="Elements" muted rows={POSTS.map(([id, label]) => ({ id, label }))} defaultValue={POSTS.map(([id]) => id)} /></Cell>
</>);
