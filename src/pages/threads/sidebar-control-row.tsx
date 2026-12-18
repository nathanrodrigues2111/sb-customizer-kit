import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { Color } from "../../threads/Color";
import { Multiselect } from "../../threads/Multiselect";
import { RadioCards } from "../../threads/RadioCards";
import { Range } from "../../threads/Range";
import { ColorValue, ControlRow, PanelHeader, PanelRow, Rows, Section, SidebarFrame } from "../../threads/Sidebar";
import { TextField } from "../../threads/TextField";
import { Toggle } from "../../threads/Toggle";

const layout = [
  { id: "list", label: "List", icon: "list" }, { id: "grid", label: "Grid", icon: "grid" },
  { id: "masonry", label: "Masonry", icon: "columns", plan: "Basic" }, { id: "carousel", label: "Carousel", icon: "layout", plan: "Basic" },
];
const elements = ["Author avatar", "Author name", "Date", "Post text", "Media (image, video, polls, reposts)", "Likes, comments & views", "'View on Threads' link"]
  .map((label, i) => ({ id: String(i), label }));

function Panel({ open, toggles = false }: { open?: string; toggles?: boolean }) {
  const [radius, setRadius] = useState(12);
  const [bg, setBg] = useState("#0096cc");
  return (
    <SidebarFrame>
      <PanelHeader back="Customize" title="Feed Layout" />
      <Section title="Layout">
        <Rows defaultExpandedKeys={open ? [open] : []}>
          <ControlRow id="layout" icon="grid" label="Feed Layout" value="List"><RadioCards aria-label="Feed Layout" options={layout} defaultValue="list" /></ControlRow>
          <ControlRow id="radius" label="Corner Radius" value={`${radius}px`}><Range aria-label="Corner Radius" maxValue={40} suffix="px" value={radius} onChange={setRadius} /></ControlRow>
          <ControlRow id="bg" label="Background" value={<ColorValue hex={bg} />}><Color value={bg} onChange={setBg} /></ControlRow>
          <ControlRow id="border" label="Border" value={<ColorValue />}><Color value="" /></ControlRow>
          <ControlRow id="words" label="Show posts containing" value="Not set"><TextField aria-label="Show posts containing" hint="Separate words with commas." /></ControlRow>
          <ControlRow id="elements" label="Visible Elements" value="7 selected" borderless={!toggles}>
            <Multiselect aria-label="Visible Elements" options={elements} defaultValue={elements.map((e) => e.id)} />
          </ControlRow>
          {toggles && <PanelRow label="Open media in a lightbox"><Toggle aria-label="Open media in a lightbox" defaultSelected /></PanelRow>}
          {toggles && <PanelRow label="Show replies" plan="Basic" borderless />}
        </Rows>
      </Section>
    </SidebarFrame>
  );
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th">{p.children}</StateCell>;

mount("states", <>
  <Cell label="default"><Panel /></Cell>
  <Cell label="hover" force="hover"><Panel toggles /></Cell>
  <Cell label="focus" force="focus"><Panel /></Cell>
  <Cell label="open"><Panel open="layout" /></Cell>
  <Cell label="locked"><Panel toggles /></Cell>
  <Cell label="open, range"><Panel open="radius" /></Cell>
  <Cell label="open, color"><Panel open="bg" /></Cell>
  <Cell label="open, multiselect"><Panel open="elements" /></Cell>
</>);
