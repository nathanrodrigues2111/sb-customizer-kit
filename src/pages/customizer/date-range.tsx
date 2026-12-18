import { mount, StateCell } from "../../kit";
import { DateRange } from "../../base/Filters";
import { FbSidebar } from "../../base/TemplatePicker";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin"><FbSidebar tab="settings">{p.children}</FbSidebar></div></StateCell>;
mount("states", <>
  <Cell label="default"><DateRange /></Cell>
  <Cell label="changed"><DateRange defaultOn /></Cell>
  <Cell label="open"><div style={{ minHeight: 420 }}><DateRange defaultOn tipOpen /></div></Cell>
</>);
