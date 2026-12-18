// The real Facebook v5 device pair (sb-framework f0e5cc4 kernel/controls/DevicePairControl.tsx), in the customizer sidebar.
import { Cell, render } from "./_sidebar";
import { DevicePairControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/DevicePairControl";

const noop = () => {};
const m = (key: string, title: string, value: number, extra: object = {}, locked = false) => ({ key, schema: { type: "integer", title, minimum: 1, maximum: 100, ...extra }, value, locked });
const p = (d: any, mo: any, schema: object = {}, error?: string) => ({ name: d.key, schema: { type: "integer", title: "Number of Posts", "x-labelStrong": true, minimum: 1, maximum: 100, ...schema }, value: d.value, members: [d, mo], error, onChange: noop, onChangeKey: noop }) as any;
const sel = { "x-selectMinimum": 1, "x-selectMaximum": 6, minimum: 1, maximum: 10 };
render(<>
  <Cell state="default"><DevicePairControl {...p(m("num", "Desktop", 5), m("mobileNum", "Mobile", 2))} /></Cell>
  <Cell state="changed"><DevicePairControl {...p(m("num", "Desktop", 10), m("mobileNum", "Mobile", 4))} /></Cell>
  <Cell state="locked"><DevicePairControl {...p(m("num", "Desktop", 5), m("mobileNum", "Mobile", 2, {}, true))} /></Cell>
  <Cell state="select"><DevicePairControl {...p(m("columns", "Desktop", 3, sel), m("mobileColumns", "Mobile", 1, sel), { title: "Columns", "x-variant": "select", ...sel })} /></Cell>
</>);
