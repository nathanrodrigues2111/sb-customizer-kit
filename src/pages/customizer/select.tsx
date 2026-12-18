import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { Select, type SelectOption } from "../../base/Select";
import { Tip } from "../../base/Field";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Like Box");
const noop = () => {};

const sort: SelectOption[] = [
  { id: "newest", label: "Newest first" }, { id: "oldest", label: "Oldest first" },
  { id: "likes", label: "Most liked", plan: "Basic" }, { id: "random", label: "Random", plan: "Basic" },
];
const media: SelectOption[] = [{ id: "all", label: "All posts" }, { id: "text", label: "Text only" }, { id: "media", label: "Media only" }];
const refresh: SelectOption[] = [
  { id: "1h", label: "Every hour", plan: "Elite" }, { id: "80m", label: "Every 80 minutes", plan: "Plus" },
  { id: "2h", label: "Every 2 hours", plan: "Basic" }, { id: "12h", label: "Every 12 hours" }, { id: "24h", label: "Every 24 hours" },
];
const position: SelectOption[] = [{ id: "top", label: "Top" }, { id: "bottom", label: "Bottom" }];
const player: SelectOption[] = [{ id: "standard", label: "Standard" }, { id: "facebook", label: "Default Facebook Player" }];

const a = T ? { label: "Display posts by", options: sort, defaultSelectedKey: "newest" } : { label: "Position", options: position, defaultSelectedKey: "bottom" };
const changed = T ? "oldest" : "top";

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const sortP = [{ id: "newest", label: "Newest first" }, { id: "oldest", label: "Oldest first" }, { id: "likes", label: "Most liked", plan: "Basic" }, { id: "random", label: "Random", plan: "Basic" }];
const S = (p: Partial<Parameters<typeof Select>[0]>) => <Select label="Display posts by" options={sortP} defaultSelectedKey="newest" {...p} />;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell panel="Sort" back="Settings" section="Sort Order" label="Display posts by" value="Newest first" {...p} />;
if (T) mount("states", <>
  <PCell label="default"><P><S /></P></PCell>
  <PCell label="hover" force="hover"><P open><S /></P></PCell>
  <PCell label="focus" force="focus"><P open><S /></P></PCell>
  <PCell label="changed"><P value="Oldest first" /></PCell>
  <PCell label="open" flow><P open><S isOpen onOpenChange={noop} forceHoverId="newest" /></P></PCell>
  <PCell label="disabled"><P open><S isDisabled /></P></PCell>
  <PCell label="error"><P open><S error="Pick how the feed sorts its posts." /></P></PCell>
  <PCell label="locked"><P plan="Plus" /></PCell>
  <PCell label="placeholder"><P value="" open><S defaultSelectedKey={undefined} /></P></PCell>
  <PCell label="with help"><P open><S help="Most liked and Random need the Basic plan." /></P></PCell>
</>);
else {
  // Each cell is the real option it shows (overlay.json; Play Video Action's help is videoCopy.tsx: the line, then an InfoTip).
  const a = { label: "Position", options: position, defaultSelectedKey: "bottom", strong: true };
  const Adv = fbCell("Advanced", "Settings"), Layout = fbCell("Feed Layout");
  const video = (open?: boolean) => <Select label="Play Video Action" strong options={[{ id: "feed", label: "Play directly in the feed" }, { id: "facebook", label: "Link to the video on Facebook" }]} defaultSelectedKey="feed"
    help={<>What should happen when a video in the feed is clicked{" "}<Tip text="In the feed, a video plays in the lightbox, or in the post when the lightbox is off." label="Play Video Action" isOpen={open} /></>} />;
  mount("states", <>
    <Cell label="default"><Select {...a} /></Cell>
    <Cell label="hover" force="hover"><Select {...a} /></Cell>
    <Cell label="focus" force="focus"><Select {...a} /></Cell>
    <Cell label="changed"><Select {...a} defaultSelectedKey="top" /></Cell>
    <Cell label="open" flow><Select {...a} isOpen onOpenChange={noop} /></Cell>
    <Cell label="disabled"><Select {...a} isDisabled /></Cell>
    <Cell label="error"><Select {...a} error="Pick where the Like Box sits." /></Cell>
    <Adv label="locked"><Select label="Choose Video Player" strong options={player} defaultSelectedKey="standard" locked help="Choose the video player you want to use in your feed." /></Adv>
    <Layout label="plain label"><Select label="Navigation Arrows" options={[{ id: "none", label: "Hide arrows" }, { id: "sides", label: "Display on sides of feed on hover" }, { id: "below", label: "Below feed, on sides of pagination" }]} defaultSelectedKey="sides" /></Layout>
    <Adv label="with help">{video()}</Adv>
    <Adv label="info tip open"><div style={{ minHeight: 150 }}>{video(true)}</div></Adv>
  </>);
}
