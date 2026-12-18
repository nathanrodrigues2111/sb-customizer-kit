import { mount, StateCell } from "../../kit";
import { PanelHeader, ProBanner, SidebarFrame } from "../../threads/Sidebar";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th">{p.children}</StateCell>;

mount("states", <>
  <Cell label="default"><SidebarFrame><PanelHeader back="Customize" title="Feed Layout" /></SidebarFrame></Cell>
  <Cell label="hover" force="hover"><SidebarFrame><PanelHeader back="Customize" title="Feed Layout" /></SidebarFrame></Cell>
  <Cell label="focus" force="focus"><SidebarFrame><PanelHeader back="Customize" title="Feed Layout" /></SidebarFrame></Cell>
  <Cell label="locked"><SidebarFrame><PanelHeader back="Settings" title="Filters" /><ProBanner label="Filters" plan="Plus" /></SidebarFrame></Cell>
  <Cell label="with description">
    <SidebarFrame><PanelHeader back="Settings" title="Sources" description="Choose which connected Threads accounts this feed shows posts from." /></SidebarFrame>
  </Cell>
</>);
