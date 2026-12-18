import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { Color } from "../../threads/Color";
import { Locked } from "../../threads/Locked";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;
function Live({ initial = "", ...p }: { initial?: string } & Omit<Parameters<typeof Color>[0], "value">) {
  const [v, setV] = useState(initial);
  return <Color label="Background" value={v} onChange={setV} {...p} />;
}

mount("states", <>
  <Cell label="default"><Live /></Cell>
  <Cell label="hover" force="hover"><Live /></Cell>
  <Cell label="focus" force="focus"><Live /></Cell>
  <Cell label="changed"><Live initial="#0096cc" /></Cell>
  <Cell label="open" flow><Live initial="#141b38" isOpen /></Cell>
  <Cell label="disabled"><Live initial="#141b38" isDisabled /></Cell>
  <Cell label="locked"><Locked plan="Plus" label="Background"><Live isDisabled /></Locked></Cell>
</>);
