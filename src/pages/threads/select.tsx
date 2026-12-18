import { mount, StateCell } from "../../kit";
import { Locked } from "../../threads/Locked";
import { Select, type SelectOption } from "../../threads/Select";

const sort: SelectOption[] = [
  { id: "newest", label: "Newest first" },
  { id: "oldest", label: "Oldest first" },
  { id: "likes", label: "Most liked", plan: "Plus" },
  { id: "random", label: "Random", plan: "Plus" },
];
const media: SelectOption[] = [{ id: "all", label: "All posts" }, { id: "text", label: "Text only" }, { id: "media", label: "Media only" }];
const refresh: SelectOption[] = [
  { id: "1h", label: "Every hour", plan: "Elite" },
  { id: "80m", label: "Every 80 minutes", plan: "Plus" },
  { id: "2h", label: "Every 2 hours", plan: "Basic" },
  { id: "12h", label: "Every 12 hours" },
  { id: "24h", label: "Every 24 hours" },
];
const moderation: SelectOption[] = [{ id: "off", label: "Off" }, { id: "hide", label: "Hide selected" }, { id: "show", label: "Show selected" }];

const Cell = (p: Parameters<typeof StateCell>[0]) => (
  <StateCell {...p} className="sb-th"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>
);
const noop = () => {};

mount("states", <>
  <Cell label="default"><Select label="Display posts by" options={sort} defaultSelectedKey="newest" /></Cell>
  <Cell label="hover" force="hover"><Select label="Display posts by" options={sort} defaultSelectedKey="newest" /></Cell>
  <Cell label="focus" force="focus"><Select label="Display posts by" options={sort} defaultSelectedKey="newest" /></Cell>
  <Cell label="changed"><Select label="Display posts by" options={sort} defaultSelectedKey="oldest" /></Cell>
  <Cell label="open" flow><Select label="Display posts by" options={sort} defaultSelectedKey="newest" isOpen onOpenChange={noop} /></Cell>
  <Cell label="disabled"><Select label="Media type" options={media} defaultSelectedKey="all" isDisabled /></Cell>
  <Cell label="error"><Select label="Check for new posts" options={refresh} defaultSelectedKey="24h" error="Pick how often the feed checks for new posts." /></Cell>
  <Cell label="locked">
    <Locked plan="Plus" label="Media type"><Select label="Media type" options={media} defaultSelectedKey="all" isDisabled /></Locked>
  </Cell>
  <Cell label="placeholder"><Select label="Media type" options={media} /></Cell>
  <Cell label="with help"><Select label="Moderation mode" options={moderation} defaultSelectedKey="off" hint="Hide posts you do not want, or show only the ones you pick." /></Cell>
  <Cell label="open, hover row" flow>
    <Select label="Check for new posts" options={refresh} defaultSelectedKey="24h" forceHoverId="12h" isOpen onOpenChange={noop} />
  </Cell>
</>);
