import { mount, StateCell } from "../../kit";
import { SourcesCard, type Source } from "../../base/Sources";
import { FbSidebar } from "../../base/TemplatePicker";

// A neutral avatar (the real row shows the page's Facebook picture).
const AVATAR = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#4b46c8"/><text x="20" y="26" font-family="sans-serif" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">SB</text></svg>');
const page: Source = { id: "1269927306199386", name: "SB Dev Test Page", kind: "page", avatar: AVATAR };
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin"><FbSidebar tab="settings">{p.children}</FbSidebar></div></StateCell>;

mount("states", <>
  <Cell label="default"><SourcesCard sources={[page]} /></Cell>
  <Cell label="hover"><SourcesCard sources={[page]} forced="hover" /></Cell>
  <Cell label="open"><SourcesCard sources={[page]} expandedId={page.id} /></Cell>
  <Cell label="two sources"><SourcesCard sources={[page, { id: "102938475610", name: "Salt & Sea Kitchen", kind: "page", avatar: AVATAR }]} /></Cell>
</>);
