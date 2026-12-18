import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { Select, type SelectOption } from "../../base/Select";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Like Box");
const noop = () => {};

const sort: SelectOption[] = [
  { id: "newest", label: "Newest first" }, { id: "oldest", label: "Oldest first" },
  { id: "likes", label: "Most liked", plan: "Plus" }, { id: "random", label: "Random", plan: "Plus" },
];
const media: SelectOption[] = [{ id: "all", label: "All posts" }, { id: "text", label: "Text only" }, { id: "media", label: "Media only" }];
const refresh: SelectOption[] = [
  { id: "1h", label: "Every hour", plan: "Elite" }, { id: "80m", label: "Every 80 minutes", plan: "Plus" },
  { id: "2h", label: "Every 2 hours", plan: "Basic" }, { id: "12h", label: "Every 12 hours" }, { id: "24h", label: "Every 24 hours" },
];
const position: SelectOption[] = [{ id: "top", label: "Top" }, { id: "bottom", label: "Bottom" }];
const player: SelectOption[] = [{ id: "standard", label: "Standard" }, { id: "facebook", label: "Facebook" }];

const a = T ? { label: "Display posts by", options: sort, defaultSelectedKey: "newest" } : { label: "Position", options: position, defaultSelectedKey: "bottom" };
const changed = T ? "oldest" : "top";

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const sortP = [{ id: "newest", label: "Newest first" }, { id: "oldest", label: "Oldest first" }, { id: "likes", label: "Most liked", plan: "Plus" }, { id: "random", label: "Random", plan: "Plus" }];
const S = (p: Partial<Parameters<typeof Select>[0]>) => <Select label="Display posts by" options={sortP} defaultSelectedKey="newest" {...p} />;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell label="Display posts by" value="Newest first" {...p} />;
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
  <PCell label="with help"><P open><S help="Most liked and Random need the Plus plan." /></P></PCell>
</>);
else mount("states", <>
  <Cell label="default"><Select {...a} /></Cell>
  <Cell label="hover" force="hover"><Select {...a} /></Cell>
  <Cell label="focus" force="focus"><Select {...a} /></Cell>
  <Cell label="changed"><Select {...a} defaultSelectedKey={changed} /></Cell>
  <Cell label="open" flow><Select {...a} isOpen onOpenChange={noop} forceHoverId={T ? "newest" : undefined} /></Cell>
  <Cell label="disabled">{T ? <Select label="Media type" options={media} defaultSelectedKey="all" isDisabled /> : <Select {...a} isDisabled />}</Cell>
  <Cell label="error">{T ? <Select label="Check for new posts" options={refresh} defaultSelectedKey="24h" error="Pick how often the feed checks for new posts." />
    : <Select {...a} error="Pick where the Like Box sits." />}</Cell>
  <Cell label="locked">{T ? <Select label="Media type" options={media} defaultSelectedKey="all" locked plan="Plus" />
    : <Select label="Choose Video Player" options={player} defaultSelectedKey="standard" locked />}</Cell>
  {T ? <>
    <Cell label="placeholder"><Select label="Media type" options={media} /></Cell>
    <Cell label="with help"><Select label="Moderation mode" options={[{ id: "off", label: "Off" }, { id: "hide", label: "Hide selected" }]} defaultSelectedKey="off" help="Hide posts you do not want, or show only the ones you pick." /></Cell>
    <Cell label="open, hover row" flow><Select label="Check for new posts" options={refresh} defaultSelectedKey="24h" forceHoverId="12h" isOpen onOpenChange={noop} /></Cell>
  </> : <>
    <Cell label="strong label"><Select label="Navigation Arrows" options={[{ id: "none", label: "None" }, { id: "sides", label: "Sides" }, { id: "below", label: "Below" }]} defaultSelectedKey="sides" strong /></Cell>
    <Cell label="with help"><Select label="Play Video Action" options={[{ id: "feed", label: "Play in feed" }, { id: "fb", label: "Open on Facebook" }]} defaultSelectedKey="feed" help="What happens when someone clicks a video." /></Cell>
  </>}
</>);
