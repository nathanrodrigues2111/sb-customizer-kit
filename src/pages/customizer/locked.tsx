import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { PlanPill } from "../../base/Locked";
import { RadioCards } from "../../base/RadioCards";
import { Select } from "../../base/Select";
import { Text } from "../../base/TextField";
import { Toggle } from "../../base/Toggle";

const T = document.body.dataset.skin === "threads";
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 375 }}>{p.children}</div></StateCell>;
const noop = () => {};

mount("states", <>
  <Cell label="default"><div style={{ display: "flex", gap: 8 }}>{T ? <><PlanPill plan="Basic" /><PlanPill plan="Plus" /><PlanPill plan="Elite" /></> : <PlanPill />}</div></Cell>
  <Cell label="hover" force="hover">{T ? <PanelCell panel="Posts" section="Post Elements" label="Show replies" plan="Basic" /> : <Text label="Button Text" defaultValue="Load more" locked />}</Cell>
  <Cell label="locked">{T ? <PanelCell panel="Posts" section="Post Elements" label="Show replies" plan="Basic" /> : <Toggle label="Enable" strong defaultSelected locked />}</Cell>
  <Cell label="locked control"><Text label="Show posts containing" locked plan={T ? "Plus" : undefined} /></Cell>
  <Cell label="locked options">{T
    ? <RadioCards label="Feed Layout" defaultValue="list" onLockedPick={noop} options={[{ id: "list", label: "List" }, { id: "grid", label: "Grid" }, { id: "masonry", label: "Masonry", plan: "Basic" }]} />
    : <RadioCards label="Layout" strong defaultValue="list" onLockedPick={noop} options={[{ id: "list", label: "List" }, { id: "carousel", label: "Carousel", plan: "PRO" }]} />}</Cell>
  {T && <Cell label="locked select option" flow><Select label="Display posts by" defaultSelectedKey="newest" isOpen onOpenChange={noop} options={[{ id: "newest", label: "Newest first" }, { id: "likes", label: "Most liked", plan: "Basic" }]} /></Cell>}
</>);
