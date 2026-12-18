import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { CurrentCard, FbEditor as Editor, FbSidebar as Sidebar } from "../../base/TemplatePicker";
import { CardGrid, PickerModal, type PickCard } from "../../base/PickerModal";
import { TEMPLATE_ICONS, UI_ICONS } from "../../base/fbArt";

const T: [string, string, boolean?][] = [["default", "Default"], ["simple_masonry", "Simple Masonry"], ["widget", "Widget"], ["simple_cards", "Simple Cards"], ["latest_post", "Latest Post"], ["showcase_carousel", "Showcase Carousel", true], ["simple_carousel", "Simple Carousel", true]];
const cards: PickCard[] = T.map(([id, label, rocket]) => ({ id, label, rocket, art: TEMPLATE_ICONS[id], className: `cff-feed-template-${id}` }));

function Picker({ initial = "simple_masonry", forced }: { initial?: string; forced?: [string, "hover" | "focus"] }) {
  const [v, setV] = useState(initial);
  return (
    <PickerModal id="feedtemplates" title="Select another template" level={2} backdropClass="cff-fb-feedtemplates-ctn cff-fb-templates-ctn" inline>
      <p className="cff-fb-feedtemplate-alert cff-fb-fs"><span aria-hidden="true" dangerouslySetInnerHTML={{ __html: UI_ICONS.info }} />Changing a template will override your layout, header and button settings</p>
      <div className="cff-fb-types cff-fb-fs"><CardGrid kind="templates" label="Template" cards={cards} value={v} onChange={setV} forced={forced} /></div>
    </PickerModal>
  );
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin">{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><Sidebar><CurrentCard art={TEMPLATE_ICONS.simple_masonry} label="Simple Masonry" /></Sidebar></Cell>
  <Cell label="hover"><Sidebar><CurrentCard art={TEMPLATE_ICONS.simple_masonry} label="Simple Masonry" forced="hover" /></Sidebar></Cell>
  <Cell label="changed"><Sidebar><CurrentCard art={TEMPLATE_ICONS.default} label="Default" /></Sidebar></Cell>
  <Cell label="open"><Editor><Picker /></Editor></Cell>
  <Cell label="open, hover card"><Editor><Picker forced={["widget", "hover"]} /></Editor></Cell>
</>);
