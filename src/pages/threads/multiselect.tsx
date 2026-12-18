import { mount, StateCell } from "../../kit";
import { Locked } from "../../threads/Locked";
import { Multiselect } from "../../threads/Multiselect";

const elements = [
  { id: "avatar", label: "Author avatar" }, { id: "name", label: "Author name" }, { id: "date", label: "Date" },
  { id: "text", label: "Post text" }, { id: "media", label: "Media (image, video, polls, reposts)" },
  { id: "stats", label: "Likes, comments & views" }, { id: "link", label: "'View on Threads' link" },
];
const all = elements.map((e) => e.id);
const accounts = [{ id: "a", label: "sbinsta2026 (threads)" }, { id: "b", label: "smashballoon (threads)" }];

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><Multiselect label="Visible Elements" options={elements} defaultValue={all} /></Cell>
  <Cell label="focus" force="focus"><Multiselect label="Visible Elements" options={elements} defaultValue={all} /></Cell>
  <Cell label="changed"><Multiselect label="Visible Elements" options={elements} defaultValue={["avatar", "name", "text", "media"]} /></Cell>
  <Cell label="disabled"><Multiselect label="Show posts from" options={accounts} defaultValue={["a"]} isDisabled /></Cell>
  <Cell label="error"><Multiselect label="Show posts from" options={accounts} error="Pick at least one account." /></Cell>
  <Cell label="locked"><Locked plan="Plus" label="Show posts from"><Multiselect label="Show posts from" options={accounts} defaultValue={["a"]} isDisabled /></Locked></Cell>
  <Cell label="nothing to choose"><Multiselect label="Show posts from" options={[]} /></Cell>
</>);
