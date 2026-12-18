import { mount, StateCell } from "../../kit";
import { Segmented, type SegmentOption } from "../../facebook-v5/Segmented";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const scheme: SegmentOption[] = [{ id: "light", label: "Light" }, { id: "dark", label: "Dark" }, { id: "auto", label: "Auto" }];
const s = { label: "Appearance", strong: true, options: scheme };

mount("states", <>
  <Cell label="default"><Segmented {...s} defaultValue="light" /></Cell>
  <Cell label="hover"><Segmented {...s} defaultValue="light" forced={["dark", "hover"]} /></Cell>
  <Cell label="focus"><Segmented {...s} defaultValue="light" forced={["dark", "focus"]} /></Cell>
  <Cell label="changed"><Segmented {...s} defaultValue="auto" /></Cell>
  <Cell label="disabled"><Segmented {...s} defaultValue="light" isDisabled /></Cell>
  <Cell label="error"><Segmented {...s} defaultValue="light" error="Could not save this setting." /></Cell>
  <Cell label="locked"><Segmented {...s} defaultValue="light" locked /></Cell>
  <Cell label="with help"><Segmented {...s} defaultValue="light" help="Auto follows the visitor's system setting." /></Cell>
</>);
