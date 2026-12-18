import { mount, StateCell } from "../../kit";
import { Accent } from "../../facebook-v5/Accent";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
const a = { label: "Accent", strong: true };

mount("states", <>
  <Cell label="default"><Accent {...a} /></Cell>
  <Cell label="hover" force="hover"><Accent {...a} /></Cell>
  <Cell label="focus" force="focus"><Accent {...a} /></Cell>
  <Cell label="changed"><Accent {...a} defaultValue="#098926" /></Cell>
  <Cell label="disabled"><Accent {...a} defaultValue="#098926" isDisabled /></Cell>
  <Cell label="error"><Accent {...a} draft="0866F" /></Cell>
  <Cell label="locked"><Accent {...a} locked /></Cell>
  <Cell label="with help"><Accent {...a} help="Links, buttons and highlights in the feed." /></Cell>
</>);
