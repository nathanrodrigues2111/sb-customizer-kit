import { mount, StateCell } from "../../kit";
import { PanelHeader, ProBanner, SidebarFrame } from "../../threads/Sidebar";

const Cell = ({ title = "Filters", ...p }: Parameters<typeof StateCell>[0] & { title?: string }) => (
  <StateCell {...p} className="sb-th"><SidebarFrame><PanelHeader back="Settings" title={title} />{p.children}</SidebarFrame></StateCell>
);

mount("states", <>
  <Cell label="default"><ProBanner label="Filters" plan="Plus" /></Cell>
  <Cell label="hover" force="hover"><ProBanner label="Filters" plan="Plus" /></Cell>
  <Cell label="focus" force="focus"><ProBanner label="Filters" plan="Plus" /></Cell>
  <Cell label="Elite" title="Moderation"><ProBanner label="Moderation" plan="Elite" /></Cell>
</>);
