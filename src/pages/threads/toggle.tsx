import { mount, StateCell } from "../../kit";
import { Locked } from "../../threads/Locked";
import { Toggle } from "../../threads/Toggle";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><Toggle label="Show replies" /></Cell>
  <Cell label="focus" force="focus"><Toggle label="Show replies" /></Cell>
  <Cell label="changed"><Toggle label="Show replies" defaultSelected /></Cell>
  <Cell label="disabled"><Toggle label="Show replies" isDisabled /></Cell>
  <Cell label="locked"><Locked plan="Basic" label="Show replies"><Toggle label="Show replies" isDisabled /></Locked></Cell>
  <Cell label="with help"><Toggle label="Show replies" description="Visitors can open the replies under each post." defaultSelected /></Cell>
  <Cell label="no label"><Toggle aria-label="Open media in a lightbox" defaultSelected /></Cell>
</>);
