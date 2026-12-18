import { mount, StateCell } from "../../kit";
import { Locked } from "../../threads/Locked";
import { TextField } from "../../threads/TextField";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const N = (p: Partial<Parameters<typeof TextField>[0]>) => <TextField label="Number of Posts" type="number" min={1} max={100} defaultValue="12" {...p} />;

mount("states", <>
  <Cell label="default"><N /></Cell>
  <Cell label="hover" force="hover"><N /></Cell>
  <Cell label="focus" force="focus"><N /></Cell>
  <Cell label="changed"><N defaultValue="20" /></Cell>
  <Cell label="disabled"><N isDisabled /></Cell>
  <Cell label="error"><N defaultValue="0" error="Enter a number from 1 to 100." /></Cell>
  <Cell label="locked"><Locked plan="Plus" label="Number of Posts"><N isDisabled /></Locked></Cell>
  <Cell label="with help"><N hint="How many posts load at first." /></Cell>
</>);
