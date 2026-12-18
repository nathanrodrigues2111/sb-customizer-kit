import { mount, StateCell } from "../../kit";
import { Locked } from "../../threads/Locked";
import { TextField } from "../../threads/TextField";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><TextField label="Show posts containing" placeholder="summer, sale" /></Cell>
  <Cell label="hover" force="hover"><TextField label="Show posts containing" placeholder="summer, sale" /></Cell>
  <Cell label="focus" force="focus"><TextField label="Show posts containing" defaultValue="summer" /></Cell>
  <Cell label="changed"><TextField label="Show posts containing" defaultValue="summer, sale" /></Cell>
  <Cell label="disabled"><TextField label="Hide posts containing" defaultValue="spoiler" isDisabled /></Cell>
  <Cell label="error"><TextField label="Show posts containing" error="Separate words with commas." defaultValue="summer sale" /></Cell>
  <Cell label="locked"><Locked plan="Plus" label="Show posts containing"><TextField label="Show posts containing" isDisabled /></Locked></Cell>
  <Cell label="with help"><TextField label="Show posts containing" placeholder="summer, sale" hint="Separate words with commas." /></Cell>
  <Cell label="textarea"><TextField label="Hidden posts" rows={4} placeholder="One post ID or link per line" hint="These posts never show in this feed." /></Cell>
  <Cell label="textarea focus" force="focus"><TextField label="Hand-picked posts" rows={4} defaultValue={"3712345678901234567\n3712345678901234568"} /></Cell>
</>);
