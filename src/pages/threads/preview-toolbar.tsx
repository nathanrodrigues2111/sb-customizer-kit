import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { PreviewFrame, PreviewToolbar, Skeleton, type Device } from "../../threads/PreviewToolbar";

function Bar({ initial = "desktop" as Device, forceHoverId }: { initial?: Device; forceHoverId?: Device }) {
  const [device, setDevice] = useState<Device>(initial);
  return <div className="sb-th-canvas"><PreviewToolbar device={device} onDeviceChange={setDevice} forceHoverId={forceHoverId} /></div>;
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th">{p.children}</StateCell>;

mount("states", <>
  <Cell label="default"><Bar /></Cell>
  <Cell label="hover"><Bar forceHoverId="tablet" /></Cell>
  <Cell label="focus" force="focus"><Bar /></Cell>
  <Cell label="changed"><Bar initial="tablet" /></Cell>
  <Cell label="loading"><div className="sb-th-canvas"><PreviewFrame><Skeleton cards={2} /></PreviewFrame></div></Cell>
  <Cell label="mobile"><Bar initial="mobile" /></Cell>
  <Cell label="updating">
    <div className="sb-th-canvas"><PreviewFrame updating><Skeleton cards={1} /></PreviewFrame></div>
  </Cell>
</>);
