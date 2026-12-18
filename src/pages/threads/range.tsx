import { mount, StateCell } from "../../kit";
import { Locked } from "../../threads/Locked";
import { Range } from "../../threads/Range";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const R = (p: Partial<Parameters<typeof Range>[0]>) => <Range label="Corner Radius" maxValue={40} suffix="px" defaultValue={12} {...p} />;

mount("states", <>
  <Cell label="default"><R /></Cell>
  <Cell label="focus" force="focus"><R /></Cell>
  <Cell label="changed"><R defaultValue={24} /></Cell>
  <Cell label="disabled"><R isDisabled /></Cell>
  <Cell label="locked"><Locked plan="Plus" label="Corner Radius"><R isDisabled /></Locked></Cell>
  <Cell label="min"><R defaultValue={0} /></Cell>
  <Cell label="max"><R defaultValue={40} /></Cell>
</>);
