// The real Facebook v5 segmented control (sb-framework f0e5cc4 ui/src/kernel/controls/SegmentedControl.tsx).
import { Cell, render } from "./_sidebar";
import { SegmentedControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/SegmentedControl";

const noop = () => {};
const p = (extra: object = {}, schema: object = {}) => ({ name: "scheme", schema: { title: "Appearance", type: "string", enum: ["light", "dark", "auto"], "x-labelStrong": true, ...schema }, value: "light", onChange: noop, ...extra }) as any;
render(<>
  <Cell state="default"><SegmentedControl {...p()} /></Cell>
  <Cell state="changed"><SegmentedControl {...p({ value: "auto" })} /></Cell>
  <Cell state="error"><SegmentedControl {...p({ error: "Could not save this setting." })} /></Cell>
  <Cell state="locked"><SegmentedControl {...p({ locked: true })} /></Cell>
  <Cell state="with help"><SegmentedControl {...p({}, { description: "Auto follows the visitor's system setting." })} /></Cell>
</>);
