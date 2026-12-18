import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { Topbar } from "../../threads/Topbar";

const noop = () => {};
function Live(p: Partial<Parameters<typeof Topbar>[0]>) {
  const [name, setName] = useState("My Threads Feed");
  const [open, setOpen] = useState(true);
  return <Topbar name={name} onRename={setName} onBack={noop} onEmbed={noop} onSave={noop} optionsOpen={open} onOptionsChange={setOpen} {...p} />;
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th">{p.children}</StateCell>;

mount("states", <>
  <Cell label="default"><Live /></Cell>
  <Cell label="hover" force="hover"><Live /></Cell>
  <Cell label="focus" force="focus"><Live /></Cell>
  <Cell label="loading"><Live saving /></Cell>
  <Cell label="name editing"><Live defaultEditing /></Cell>
  <Cell label="phone, options open"><div style={{ maxWidth: 420 }}><Live phone /></div></Cell>
  <Cell label="phone, options closed"><div style={{ maxWidth: 420 }}><Live phone optionsOpen={false} /></div></Cell>
</>);
