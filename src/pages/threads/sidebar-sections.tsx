import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { PanelList, SidebarFrame } from "../../threads/Sidebar";

function Sections({ header = true, more = true }) {
  const [shown, setShown] = useState<Record<string, boolean>>({ header, more });
  return (
    <SidebarFrame>
      <PanelList group="Sections" onToggle={(id, v) => setShown((s) => ({ ...s, [id]: v }))}
        tabs={[{ id: "header", label: "Header", shown: shown.header }, { id: "more", label: "Load More Button", shown: shown.more }]} />
    </SidebarFrame>
  );
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th">{p.children}</StateCell>;

mount("states", <>
  <Cell label="default"><Sections /></Cell>
  <Cell label="hover" force="hover"><Sections /></Cell>
  <Cell label="focus" force="focus"><Sections /></Cell>
  <Cell label="changed"><Sections header={false} /></Cell>
</>);
