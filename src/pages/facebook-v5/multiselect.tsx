import { mount, StateCell } from "../../kit";
import { Multiselect } from "../../facebook-v5/Multiselect";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const types = [{ id: "statuses", label: "Statuses" }, { id: "photos", label: "Photos" }, { id: "videos", label: "Videos" }, { id: "events", label: "Events" }, { id: "albums", label: "Albums" }];
const m = { label: "Post types", options: types };
const all = types.map((t) => t.id);

mount("states", <>
  <Cell label="default"><Multiselect {...m} defaultValue={all} /></Cell>
  <Cell label="hover" force="hover"><Multiselect {...m} defaultValue={all} /></Cell>
  <Cell label="focus"><Multiselect {...m} defaultValue={all} forced={["statuses", "focus"]} /></Cell>
  <Cell label="changed"><Multiselect {...m} defaultValue={["photos", "videos"]} /></Cell>
  <Cell label="disabled"><Multiselect {...m} defaultValue={all} isDisabled /></Cell>
  <Cell label="error"><Multiselect {...m} defaultValue={[]} error="Pick at least one post type." /></Cell>
  <Cell label="locked"><Multiselect {...m} defaultValue={all} locked /></Cell>
</>);
