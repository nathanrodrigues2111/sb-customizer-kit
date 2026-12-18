import { mount, StateCell } from "../../kit";
import { DevicePair } from "../../base/DevicePair";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin sb-panel">{p.children}</div></StateCell>;
const n = { label: "Number of Posts", strong: true, minValue: 1, maxValue: 100 };
const c = { label: "Columns", strong: true, select: true, minValue: 1, maxValue: 6 };

mount("states", <>
  <Cell label="default"><DevicePair {...n} desktop={{ value: 30 }} mobile={{ value: 30 }} /></Cell>
  <Cell label="hover" force="hover"><DevicePair {...n} desktop={{ value: 30 }} mobile={{ value: 30 }} /></Cell>
  <Cell label="focus"><DevicePair {...n} desktop={{ value: 30 }} mobile={{ value: 30 }} desktopProps={{ "data-force": "focus" } as object} /></Cell>
  <Cell label="changed"><DevicePair {...n} desktop={{ value: 10 }} mobile={{ value: 30 }} /></Cell>
  <Cell label="error"><DevicePair {...n} desktop={{ value: 0, error: "Enter a number from 1 to 100." }} mobile={{ value: 30 }} /></Cell>
  <Cell label="locked"><DevicePair {...n} desktop={{ value: 30 }} mobile={{ value: 30, locked: true }} /></Cell>
  <Cell label="select"><DevicePair {...c} desktop={{ value: 3 }} mobile={{ value: 1 }} /></Cell>
</>);
