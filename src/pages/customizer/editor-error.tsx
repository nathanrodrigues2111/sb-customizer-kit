import { mount, StateCell } from "../../kit";
import { EditorError, EditorLoading } from "../../base/EditorError";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;

mount("states", <>
  <Cell label="error"><EditorError message="Feed not found. It may have been deleted." /></Cell>
  <Cell label="loading"><EditorLoading /></Cell>
</>);
