import { mount, StateCell } from "../../kit";
import { SidebarFrame } from "../../base/Sidebar";
import { Tabs } from "../../base/Tabs";

const panels = [{ id: "customize", label: "Customize" }, { id: "settings", label: "Settings" }];
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><SidebarFrame>{p.children}</SidebarFrame></StateCell>;

mount("states", <>
  <Cell label="default"><Tabs tabs={panels} defaultSelectedKey="customize" /></Cell>
  <Cell label="hover"><Tabs tabs={panels} defaultSelectedKey="customize" forceHoverId="settings" /></Cell>
  <Cell label="focus" force="focus"><Tabs tabs={panels} defaultSelectedKey="customize" /></Cell>
  <Cell label="changed"><Tabs tabs={panels} defaultSelectedKey="settings" /></Cell>
</>);
