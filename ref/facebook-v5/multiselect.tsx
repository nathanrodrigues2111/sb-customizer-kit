// The real Facebook v5 multiselect (sb-framework f0e5cc4 ui/src/kernel/controls/MultiselectControl.tsx, controls.css).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { MultiselectControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/MultiselectControl";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const all = ["statuses", "photos", "videos", "events", "albums"];
const p = (extra: object = {}) => ({ name: "postTypes", schema: { title: "Post types", type: "array", items: { enum: all }, "x-enumLabels": { statuses: "Statuses", photos: "Photos", videos: "Videos", events: "Events", albums: "Albums" } }, value: all, onChange: noop, ...extra }) as any;
createRoot(document.getElementById("ref")!).render(<>
  <Cell state="default"><MultiselectControl {...p()} /></Cell>
  <Cell state="changed"><MultiselectControl {...p({ value: ["photos", "videos"] })} /></Cell>
  <Cell state="error"><MultiselectControl {...p({ value: [], error: "Pick at least one post type." })} /></Cell>
  <Cell state="locked"><MultiselectControl {...p({ locked: true })} /></Cell>
</>);
