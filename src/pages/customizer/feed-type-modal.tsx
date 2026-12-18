import { useState } from "react";
import { mount, StateCell } from "../../kit";
import { CurrentCard, FbEditor as Editor, FbSidebar as Sidebar } from "../../base/TemplatePicker";
import { CardGrid, PickerModal, type PickCard } from "../../base/PickerModal";
import { TYPE_ICONS } from "../../base/fbArt";

const BASIC: PickCard[] = [
  { id: "timeline", label: "Timeline", description: "Fetch posts from your Facebook timeline", art: TYPE_ICONS.timeline },
  { id: "photos", label: "Photos", description: "Display photos from your Facebook Photos page", art: TYPE_ICONS.photos },
  { id: "videos", label: "Videos", description: "Display videos from your Facebook Videos page", art: TYPE_ICONS.videos },
  { id: "albums", label: "Albums", description: "Display all albums from your Facebook Photos page", art: TYPE_ICONS.albums },
  { id: "events", label: "Events", description: "Display events from your Facebook Events page", art: TYPE_ICONS.events },
];
const ADV: PickCard[] = [
  { id: "featuredpost", label: "Single Featured Post", description: "Display a single post from your Facebook page", art: TYPE_ICONS.featuredpost, rocket: true },
  { id: "singlealbum", label: "Single Album", description: "Display the contents of a single Album from your Facebook page", art: TYPE_ICONS.singlealbum, rocket: true },
  { id: "socialwall", label: "Social Wall", description: "Create a feed which combines sources from multiple social platforms", art: TYPE_ICONS.socialwall, rocket: true },
];
function Types({ initial = "timeline", forced }: { initial?: string; forced?: [string, "hover" | "focus"] }) {
  const [v, setV] = useState(initial);
  return (
    <PickerModal id="feedtypes" title="Update Feed Type" inline>
      <div className="sbfb-picker" role="group" aria-label="Feed type">
        <div className="cff-fb-types cff-fb-fs"><CardGrid label="Feed types" cards={BASIC} value={v} onChange={setV} forced={forced} /></div>
        <div className="cff-fb-adv-types cff-fb-fs">
          <h3 className="cff-adv-types-heading">Advanced Feed Types</h3>
          <CardGrid label="Advanced feed types" cards={ADV} value={v} onChange={setV} forced={forced} />
        </div>
      </div>
    </PickerModal>
  );
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin">{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><Editor><Types /></Editor></Cell>
  <Cell label="hover"><Editor><Types forced={["photos", "hover"]} /></Editor></Cell>
  <Cell label="changed"><Editor><Types initial="albums" /></Editor></Cell>
  <Cell label="current card"><Sidebar><CurrentCard kind="type" art={TYPE_ICONS.timeline} label="Timeline" description="Fetch posts from your Facebook timeline" /></Sidebar></Cell>
</>);
