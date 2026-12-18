import { mount, StateCell } from "../../kit";
import { PanelHeader, ProBanner, SidebarFrame } from "../../base/Sidebar";

const Cell = ({ title = "Filters", ...p }: Parameters<typeof StateCell>[0] & { title?: string }) => (
  <StateCell {...p} className="sb-skin"><SidebarFrame><PanelHeader back="Settings" title={title} /><div style={{ paddingBottom: 16 }}>{p.children}</div></SidebarFrame></StateCell>
);

mount("states", <>
  <Cell label="default"><ProBanner label="Filters" plan="Plus" /></Cell>
  <Cell label="hover" force="hover"><ProBanner label="Filters" plan="Plus" /></Cell>
  <Cell label="focus" force="focus"><ProBanner label="Filters" plan="Plus" /></Cell>
  <Cell label="Elite" title="Moderation"><ProBanner label="Moderation" plan="Elite" /></Cell>
</>);
