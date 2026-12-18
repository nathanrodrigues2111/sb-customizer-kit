import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { Number } from "../../base/TextField";
import { RadioCards } from "../../base/RadioCards";
import { Range } from "../../base/Range";
import { SchemaIcon } from "../../base/lucide";
import { ControlRow, PanelHeader, PanelRow, Rows, Section, SidebarFrame } from "../../base/Sidebar";
import { Toggle } from "../../base/Toggle";

const ti = (n: string) => <SchemaIcon name={n} size={18} />;
const layouts = [{ id: "list", label: "List", icon: ti("list") }, { id: "grid", label: "Grid", icon: ti("grid") },
  { id: "masonry", label: "Masonry", icon: ti("columns"), plan: "Basic" }, { id: "carousel", label: "Carousel", icon: ti("layout"), plan: "Basic" }];

// The real Feed Layout panel: Layout (Feed Layout, Number of Posts) and Spacing (Vertical).
function Panel({ open, toggles = false }: { open?: string; toggles?: boolean }) {
  const [n, setN] = useState(12);
  const [v, setV] = useState(16);
  return (
    <SidebarFrame>
      <PanelHeader back="Customize" title="Feed Layout" />
      <Section title="Layout">
        <Rows defaultExpandedKeys={open ? [open] : []}>
          <ControlRow id="layout" label="Feed Layout" value="List"><RadioCards label="Feed Layout" options={layouts} defaultValue="list" /></ControlRow>
          <ControlRow id="num" label="Number of Posts" value={String(n)}><Number label="Number of Posts" minValue={1} maxValue={100} value={n} onChange={setN} /></ControlRow>
        </Rows>
      </Section>
      <Section title="Spacing">
        <Rows defaultExpandedKeys={open ? [open] : []}>
          <ControlRow id="v" label="Vertical" value={`${v}px`} borderless={!toggles}><Range aria-label="Vertical" maxValue={64} suffix="px" value={v} onChange={setV} /></ControlRow>
          {toggles && <PanelRow label="Open media in a lightbox"><Toggle aria-label="Open media in a lightbox" defaultSelected /></PanelRow>}
          {toggles && <PanelRow label="Show replies" plan="Basic" borderless />}
        </Rows>
      </Section>
    </SidebarFrame>
  );
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;

mount("states", <>
  <Cell label="default"><Panel /></Cell>
  <Cell label="open"><Panel open="num" /></Cell>
  <Cell label="locked"><Panel toggles /></Cell>
  <Cell label="open, radio cards"><Panel open="layout" /></Cell>
  <Cell label="open, range"><Panel open="v" /></Cell>
</>);
