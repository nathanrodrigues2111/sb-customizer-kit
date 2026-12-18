import { mount, StateCell } from "../../kit";
import { Select, type SelectOption } from "../../facebook-v5/Select";

const position: SelectOption[] = [{ id: "top", label: "Top" }, { id: "bottom", label: "Bottom" }];
const arrows: SelectOption[] = [{ id: "none", label: "None" }, { id: "sides", label: "Sides" }, { id: "below", label: "Below" }];
const video: SelectOption[] = [{ id: "feed", label: "Play in feed" }, { id: "fb", label: "Open on Facebook" }];
const player: SelectOption[] = [{ id: "standard", label: "Standard" }, { id: "facebook", label: "Facebook" }];

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const noop = () => {};

mount("states", <>
  <Cell label="default"><Select label="Position" options={position} defaultSelectedKey="bottom" /></Cell>
  <Cell label="hover" force="hover"><Select label="Position" options={position} defaultSelectedKey="bottom" /></Cell>
  <Cell label="focus" force="focus"><Select label="Position" options={position} defaultSelectedKey="bottom" /></Cell>
  <Cell label="changed"><Select label="Position" options={position} defaultSelectedKey="top" /></Cell>
  <Cell label="open" flow><Select label="Position" options={position} defaultSelectedKey="bottom" isOpen onOpenChange={noop} /></Cell>
  <Cell label="disabled"><Select label="Position" options={position} defaultSelectedKey="bottom" isDisabled /></Cell>
  <Cell label="error"><Select label="Position" options={position} defaultSelectedKey="bottom" error="Pick where the Like Box sits." /></Cell>
  <Cell label="locked"><Select label="Choose Video Player" options={player} defaultSelectedKey="standard" locked /></Cell>
  <Cell label="strong label"><Select label="Navigation Arrows" options={arrows} defaultSelectedKey="sides" strong /></Cell>
  <Cell label="with help"><Select label="Play Video Action" options={video} defaultSelectedKey="feed" help="What happens when someone clicks a video." /></Cell>
</>);
