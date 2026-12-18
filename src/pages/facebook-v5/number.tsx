import { mount, StateCell } from "../../kit";
import { Number } from "../../facebook-v5/Number";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const n = { label: "Interval", strong: true, minValue: 1000, maxValue: 20000, step: 1 };

mount("states", <>
  <Cell label="default"><Number {...n} defaultValue={5000} /></Cell>
  <Cell label="hover" force="hover"><Number {...n} defaultValue={5000} /></Cell>
  <Cell label="focus" force="focus"><Number {...n} defaultValue={5000} /></Cell>
  <Cell label="changed"><Number {...n} defaultValue={3000} /></Cell>
  <Cell label="disabled"><Number {...n} defaultValue={5000} isDisabled /></Cell>
  <Cell label="error"><Number {...n} defaultValue={50} minValue={undefined} error="Enter a number from 1000 to 20000." /></Cell>
  <Cell label="locked"><Number {...n} defaultValue={5000} locked /></Cell>
  <Cell label="compact"><Number label="Mobile" minValue={1} maxValue={6} defaultValue={2} compact /></Cell>
  <Cell label="with help"><Number {...n} defaultValue={5000} help="Milliseconds between slides." /></Cell>
</>);
