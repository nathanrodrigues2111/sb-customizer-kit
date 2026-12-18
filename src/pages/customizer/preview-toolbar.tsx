import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { PreviewFrame, PreviewSkeleton, PreviewToolbar, type Device, type PreviewToolbarProps, type SkeletonPart } from "../../base/PreviewToolbar";
import { Monitor, Smartphone, Tablet } from "../../base/lucide";

const threads = document.body.dataset.skin === "threads";
const skin: Partial<PreviewToolbarProps> = threads
  ? { icons: { desktop: <Monitor size={16} />, tablet: <Tablet size={15} />, mobile: <Smartphone size={13} /> },
      labels: { desktop: "Desktop preview", tablet: "Tablet preview", mobile: "Mobile preview" } }
  : {};
const TH_CARD: SkeletonPart[] = [{ head: ["96px", "64px"] }, { line: "91.6667%" }, { line: "75%", tone: "soft" }, { block: "4 / 3" }];
function Bar({ initial = "desktop", forced }: { initial?: Device; forced?: PreviewToolbarProps["forced"] }) {
  const [device, setDevice] = useState<Device>(initial);
  const bar = <PreviewToolbar device={device} onDeviceChange={setDevice} forced={forced} {...skin} />;
  // Facebook v5's bar sits on the editor's grey preview pane (Editor.css .sbfb-editor__preview, 20px sides).
  return threads ? bar : <div style={{ background: "var(--sb-color-gray-50)", padding: "0 20px 8px" }}>{bar}</div>;
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin" style={{ maxWidth: 700 }}>{p.children}</div></StateCell>;
const skeleton = threads ? <PreviewSkeleton cards={2} columns={2} card={TH_CARD} /> : <PreviewSkeleton />;

mount("states", <>
  <Cell label="default"><Bar /></Cell>
  <Cell label="hover"><Bar forced={["tablet", "hover"]} /></Cell>
  <Cell label="focus"><Bar forced={["tablet", "focus"]} /></Cell>
  <Cell label="changed"><Bar initial="tablet" /></Cell>
  <Cell label="loading">{threads ? <PreviewFrame>{skeleton}</PreviewFrame> : <div style={{ background: "#f0f0f1", padding: 20 }}>{skeleton}</div>}</Cell>
  <Cell label="mobile"><Bar initial="mobile" /></Cell>
  {threads && <Cell label="updating"><PreviewFrame updating>{skeleton}</PreviewFrame></Cell>}
</>);
