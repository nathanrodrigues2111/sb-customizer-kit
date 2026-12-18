import { useSyncExternalStore } from "react";
import { mount, StateCell } from "../../kit";
import { Topbar, type TopbarProps } from "../../base/Topbar";
import { Check, ChevronLeft, Code, Eye, Help, Pencil, Spinner } from "../../base/lucide";

const threads = document.body.dataset.skin === "threads";
const base: TopbarProps = threads
  ? { name: "My Threads Feed", backLabel: "Back to all feeds", onRename: () => {}, inputSize: 20,
      icons: { back: <ChevronLeft size={16} />, edit: <Pencil />, help: <Help />, embed: <Code />, save: <Check />, saving: <Spinner size={16} />, options: <Eye /> } }
  : { name: "My Facebook Feed", onRename: () => {} };
// Threads: at 782px and under the real header is in phone mode (CustomizerLayout.jsx PHONE_QUERY): Options toggle shown,
// Back and Help labels hidden. Every cell follows the viewport the same way.
const PHONE = matchMedia("screen and (max-width: 782px)");
const usePhone = () => useSyncExternalStore((cb) => (PHONE.addEventListener("change", cb), () => PHONE.removeEventListener("change", cb)), () => PHONE.matches);
const T = (p: Partial<TopbarProps>) => { const phone = usePhone(); return <Topbar {...base} phone={threads && phone} {...p} />; };
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin" style={{ maxWidth: 1053 }}>{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><T /></Cell>
  <Cell label="hover"><T forced={["save", "hover"]} /></Cell>
  <Cell label="focus"><T forced={["save", "focus"]} /></Cell>
  <Cell label="changed"><T name={threads ? "Spring launch feed" : "Spring launch feed"} /></Cell>
  {!threads && <Cell label="error"><T nameError="Could not rename the feed." /></Cell>}
  <Cell label="loading"><T saving /></Cell>
  <Cell label="name editing"><T defaultEditing /></Cell>
  {!threads && <Cell label="save blocked"><T blocked="Fix the errors in the sidebar to save." /></Cell>}
  <Cell label="back hover"><T forced={["back", "hover"]} /></Cell>
  <Cell label="help hover"><T forced={["help", "hover"]} /></Cell>
  <Cell label="embed hover"><T forced={["embed", "hover"]} /></Cell>
  {threads && <Cell label="phone"><div style={{ maxWidth: 390 }}><T phone /></div></Cell>}
</>);
