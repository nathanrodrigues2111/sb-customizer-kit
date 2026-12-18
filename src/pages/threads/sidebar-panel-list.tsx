import { mount, StateCell } from "../../kit";
import { Button } from "../../threads/Button";
import { Refresh } from "../../threads/icons";
import { PanelList, SidebarFooter, SidebarFrame, type PanelTab } from "../../threads/Sidebar";
import { Tabs } from "../../threads/Tabs";

const customize: PanelTab[] = [
  { id: "layout", label: "Feed Layout", icon: "layout" }, { id: "scheme", label: "Color Scheme", icon: "palette" },
  { id: "posts", label: "Posts", icon: "edit" }, { id: "refresh", label: "Feed Refresh", icon: "refresh" },
];
const settings: PanelTab[] = [
  { id: "sources", label: "Sources", icon: "link" }, { id: "sort", label: "Sort", icon: "sort" },
  { id: "filters", label: "Filters", icon: "filter", plan: "Plus" },
];
const panels = [{ id: "customize", label: "Customize" }, { id: "settings", label: "Settings" }];

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th">{p.children}</StateCell>;
const List = ({ tabs = customize, ...p }: Partial<Parameters<typeof PanelList>[0]>) => <SidebarFrame><PanelList tabs={tabs} {...p} /></SidebarFrame>;
const Footer = ({ busy = false }) => (
  <SidebarFooter><Button variant="secondary" block icon={<Refresh />} loading={busy}>Clear Feed Cache</Button></SidebarFooter>
);

mount("states", <>
  <Cell label="default"><List /></Cell>
  <Cell label="hover" force="hover"><List /></Cell>
  <Cell label="focus" force="focus"><List /></Cell>
  <Cell label="locked"><List tabs={settings} /></Cell>
  <Cell label="loading"><SidebarFrame><PanelList tabs={settings} /><Footer busy /></SidebarFrame></Cell>
  <Cell label="Settings, with footer">
    <SidebarFrame><Tabs tabs={panels} defaultSelectedKey="settings" /><PanelList tabs={settings} /><Footer /></SidebarFrame>
  </Cell>
</>);
