import { mount, StateCell } from "../../kit";
import { Checklist, type ChecklistRow } from "../../facebook-v5/Checklist";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const header: ChecklistRow[] = [{ id: "headerNameAvatar", label: "Name and Avatar" }, { id: "headerCover", label: "Cover Photo" }, { id: "headerAbout", label: "About (Bio and Likes)" }];
const h = { heading: "Elements", label: "Elements", rows: header };
const all = ["headerNameAvatar", "headerCover", "headerAbout"];

mount("states", <>
  <Cell label="default"><Checklist {...h} defaultValue={all} /></Cell>
  <Cell label="hover"><Checklist {...h} defaultValue={all} forced={["headerCover", "hover"]} /></Cell>
  <Cell label="focus"><Checklist {...h} defaultValue={all} forced={["headerNameAvatar", "focus"]} /></Cell>
  <Cell label="changed"><Checklist {...h} defaultValue={["headerNameAvatar"]} /></Cell>
  <Cell label="disabled"><Checklist {...h} defaultValue={all} isDisabled /></Cell>
  <Cell label="locked"><Checklist {...h} rows={[header[0], { ...header[1], locked: true }, { ...header[2], locked: true }]} defaultValue={all} /></Cell>
  <Cell label="muted"><Checklist heading="Display posts with" label="Display posts with" muted rows={[{ id: "showAuthor", label: "Post Author" }, { id: "showText", label: "Post Text" }, { id: "showDate", label: "Date" }]} defaultValue={["showAuthor", "showText"]} /></Cell>
</>);
