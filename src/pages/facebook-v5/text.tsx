import { mount, StateCell } from "../../kit";
import { Text } from "../../facebook-v5/Text";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const t = { label: "Button Text", placeholder: "Load more" };

mount("states", <>
  <Cell label="default"><Text {...t} /></Cell>
  <Cell label="hover" force="hover"><Text {...t} /></Cell>
  <Cell label="focus" force="focus"><Text {...t} defaultValue="Load more" /></Cell>
  <Cell label="changed"><Text {...t} defaultValue="Show more posts" /></Cell>
  <Cell label="disabled"><Text {...t} defaultValue="Load more" isDisabled /></Cell>
  <Cell label="error"><Text {...t} defaultValue="" error="Enter the button text." /></Cell>
  <Cell label="locked"><Text {...t} defaultValue="Load more" locked /></Cell>
  <Cell label="placeholder"><Text {...t} /></Cell>
  <Cell label="with help"><Text {...t} defaultValue="Load more" help="Shown on the button under the feed." /></Cell>
</>);
