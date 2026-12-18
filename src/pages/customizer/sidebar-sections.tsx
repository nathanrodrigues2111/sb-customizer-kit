import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { PanelList, SidebarFrame } from "../../base/Sidebar";

function Sections({ header = true, more = true, forceHoverId }: { header?: boolean; more?: boolean; forceHoverId?: string }) {
  const [shown, setShown] = useState<Record<string, boolean>>({ header, more });
  return (
    <SidebarFrame>
      <PanelList group="Sections" forceHoverId={forceHoverId} onToggle={(id, v) => setShown((s) => ({ ...s, [id]: v }))}
        tabs={[{ id: "header", label: "Header", icon: "menu", shown: shown.header }, { id: "more", label: "Load More Button", icon: "more", shown: shown.more }]} />
    </SidebarFrame>
  );
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;

mount("states", <>
  <Cell label="default"><Sections header={false} /></Cell>
  <Cell label="hover"><Sections header={false} forceHoverId="more" /></Cell>
  <Cell label="focus" force="focus"><Sections header={false} /></Cell>
  <Cell label="changed"><Sections /></Cell>
</>);
