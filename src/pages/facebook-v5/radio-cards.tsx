import { mount, StateCell } from "../../kit";
import { RadioCards, type SegmentOption } from "../../facebook-v5/Segmented";
import { icons } from "../../facebook-v5/icons";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const layouts: SegmentOption[] = [
  { id: "list", label: "List", icon: icons.list }, { id: "grid", label: "Grid", icon: icons.grid },
  { id: "masonry", label: "Masonry", icon: icons.masonry }, { id: "carousel", label: "Carousel", icon: icons.carousel },
];
const l = { label: "Layout", strong: true, options: layouts };

mount("states", <>
  <Cell label="default"><RadioCards {...l} defaultValue="list" /></Cell>
  <Cell label="hover"><RadioCards {...l} defaultValue="list" forced={["grid", "hover"]} /></Cell>
  <Cell label="focus"><RadioCards {...l} defaultValue="list" forced={["grid", "focus"]} /></Cell>
  <Cell label="changed"><RadioCards {...l} defaultValue="masonry" /></Cell>
  <Cell label="disabled"><RadioCards {...l} defaultValue="list" isDisabled /></Cell>
  <Cell label="error"><RadioCards {...l} defaultValue="list" error="Could not save this setting." /></Cell>
  <Cell label="locked"><RadioCards {...l} defaultValue="list" locked /></Cell>
  <Cell label="locked option"><RadioCards {...l} defaultValue="list" lockedValues={["carousel"]} onLockedPick={() => {}} /></Cell>
  <Cell label="appearance"><RadioCards label="Appearance" strong defaultValue="light" options={[
    { id: "light", label: "Light", icon: icons.sun }, { id: "dark", label: "Dark", icon: icons.moon }, { id: "inherit", label: "Auto", icon: icons.auto }]} /></Cell>
  <Cell label="post type"><RadioCards label="Post Type" strong defaultValue="boxed" options={[
    { id: "boxed", label: "Boxed", icon: icons.boxed }, { id: "regular", label: "Regular", icon: icons.thumbnail }]} /></Cell>
</>);
