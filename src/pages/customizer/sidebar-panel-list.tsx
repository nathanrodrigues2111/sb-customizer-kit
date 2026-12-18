import { mount, StateCell } from "../../kit";
import { Refresh } from "../../base/lucide";
import { SECTION_ICONS } from "../../base/sectionIcons";
import { ControlRow, PanelList, Rows, Section, SidebarFooter, SidebarFrame, type PanelTab } from "../../base/Sidebar";
import { Drill } from "../../board/ThreadsPanel";
import { Tabs } from "../../base/Tabs";

const T = document.body.dataset.skin === "threads";
const svg = (k: string) => <span dangerouslySetInnerHTML={{ __html: SECTION_ICONS[k] }} style={{ display: "contents" }} />;
const FB_CHEV = <svg width="6" height="8" viewBox="0 0 6 8" aria-hidden="true" focusable="false"><path d="M1.66656 0L0.726562 0.94L3.7799 4L0.726562 7.06L1.66656 8L5.66656 4L1.66656 0Z" fill="#141B38" /></svg>;
const customize: PanelTab[] = T
  ? [{ id: "layout", label: "Feed Layout", icon: "grid" }, { id: "scheme", label: "Color Scheme", icon: "palette" }, { id: "posts", label: "Posts", icon: "edit" }, { id: "refresh", label: "Feed Refresh", icon: "refresh" }]
  : [{ id: "template", label: "Template", icon: svg("template") }, { id: "feedType", label: "Feed Type", icon: svg("feedType") },
    { id: "layout", label: "Feed Layout", icon: svg("layout") }, { id: "colorScheme", label: "Color Scheme", icon: svg("colorScheme") }];
const settings: PanelTab[] = T
  ? [{ id: "sources", label: "Sources", icon: "plug" }, { id: "sort", label: "Sort", icon: "sort" }, { id: "filters", label: "Filters", icon: "filter", plan: "Plus" }]
  : [{ id: "sources", label: "Sources", icon: svg("sources") }, { id: "filters", label: "Filters", icon: svg("filters") }];
const panels = [{ id: "customize", label: "Customize" }, { id: "settings", label: "Settings" }];
const chev = T ? undefined : FB_CHEV;

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const List = ({ tabs = customize, ...p }: Partial<Parameters<typeof PanelList>[0]>) => <SidebarFrame><PanelList tabs={tabs} chevron={chev} {...p} /></SidebarFrame>;
const Footer = ({ busy = false }) => <SidebarFooter><button className="sb-btn2 sb-btn2--secondary sb-btn2--block" disabled={busy}>{busy ? null : <Refresh />}Clear Feed Cache</button></SidebarFooter>;

// Threads: a row slides its panel in (the real drilldown); the panels hold the real first rows.
const rows = (title: string, r: [string, string][]) => <Section title={title}><Rows>{r.map(([l, v], i) => <ControlRow key={l} id={l} label={l} value={v} borderless={i === r.length - 1}>{null}</ControlRow>)}</Rows></Section>;
const drilled = { layout: rows("Layout", [["Feed Layout", "List"], ["Number of Posts", "12"]]), scheme: rows("Color Scheme", [["Scheme", "Light"], ["Border", "Default"]]),
  posts: rows("Post Card", [["Card Style", "Boxed"], ["Corner Radius", "12px"]]), refresh: rows("Refresh", [["Check for new posts", "Every 12 hours"]]) };

mount("states", <>
  <Cell label="default"><SidebarFrame><Tabs tabs={panels} defaultSelectedKey="customize" />{T ? <Drill tabs={customize} back="Customize" panels={drilled} /> : <PanelList tabs={customize} chevron={chev} />}</SidebarFrame></Cell>
  <Cell label="hover"><List forceHoverId={customize[0].id} /></Cell>
  <Cell label="focus" force="focus"><List /></Cell>
  <Cell label="changed"><SidebarFrame><Tabs tabs={panels} defaultSelectedKey="settings" /><PanelList tabs={settings} chevron={chev} />{T && <Footer />}</SidebarFrame></Cell>
  {T && <Cell label="locked"><List tabs={settings} /></Cell>}
</>);
