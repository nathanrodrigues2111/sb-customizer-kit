import { mount, StateCell } from "../../kit";
import { WordFilter } from "../../base/Filters";
import { FbSidebar } from "../../base/TemplatePicker";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin"><FbSidebar tab="settings">{p.children}</FbSidebar></div></StateCell>;
mount("states", <>
  <Cell label="default"><WordFilter /></Cell>
  <Cell label="focus"><WordFilter forced="focus" /></Cell>
  <Cell label="changed"><WordFilter include="harbour, chowder" exclude="closed" /></Cell>
  <Cell label="disabled"><WordFilter isDisabled /></Cell>
</>);
