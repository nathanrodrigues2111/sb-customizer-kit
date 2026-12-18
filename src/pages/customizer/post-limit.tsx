import { mount, StateCell } from "../../kit";
import { PostLimit } from "../../base/PostLimit";
import { FbSidebar } from "../../base/TemplatePicker";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin"><FbSidebar tab="settings">{p.children}</FbSidebar></div></StateCell>;
mount("states", <>
  <Cell label="default"><PostLimit /></Cell>
  <Cell label="focus"><PostLimit forced="focus" /></Cell>
  <Cell label="changed"><PostLimit defaultManual defaultValue={25} /></Cell>
  <Cell label="open" flow><PostLimit isOpen /></Cell>
  <Cell label="error"><PostLimit defaultManual defaultValue={100} error="Enter a number from 1 to 100." /></Cell>
  <Cell label="manual, empty"><PostLimit defaultManual /></Cell>
</>);
