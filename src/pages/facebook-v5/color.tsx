import { mount, StateCell } from "../../kit";
import { Color } from "../../facebook-v5/Color";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const c = { label: "Button color", allowsEmpty: true };

mount("states", <>
  <Cell label="default"><Color {...c} /></Cell>
  <Cell label="hover" force="hover"><Color {...c} /></Cell>
  <Cell label="focus" force="focus"><Color {...c} defaultValue="#0866ff" /></Cell>
  <Cell label="changed"><Color {...c} defaultValue="#0866ff" /></Cell>
  <Cell label="open" flow><Color {...c} defaultValue="#0866ff" isOpen /></Cell>
  <Cell label="disabled"><Color {...c} defaultValue="#0866ff" isDisabled /></Cell>
  <Cell label="error"><Color {...c} defaultValue="#0866ff" error="Enter a 6-digit hex colour." /></Cell>
  <Cell label="locked"><Color {...c} defaultValue="#0866ff" locked /></Cell>
  <Cell label="with help"><Color {...c} defaultValue="#0866ff" help="Leave empty to use the theme's colour." /></Cell>
</>);
