// The real Facebook v5 select (sb-framework f0e5cc4 ui/src/kernel/controls/SelectControl.tsx: a native select
// in the kernel Field, styled by controls.css). Each wrapper's data-state is the kit's label word (ref/compare.ts).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { SelectControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/SelectControl";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";

const position = { title: "Position", enum: ["top", "bottom"], "x-enumLabels": { top: "Top", bottom: "Bottom" } };
const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const p = (extra: object) => ({ name: "likeBox", schema: position, value: "bottom", onChange: noop, ...extra }) as any;

createRoot(document.getElementById("ref")!).render(
  <>
    <Cell state="default"><SelectControl {...p({})} /></Cell>
    <Cell state="changed"><SelectControl {...p({ value: "top" })} /></Cell>
    <Cell state="error"><SelectControl {...p({ error: "Pick where the Like Box sits." })} /></Cell>
    <Cell state="locked"><SelectControl {...p({ name: "player", schema: { title: "Choose Video Player", enum: ["standard", "facebook"], "x-enumLabels": { standard: "Standard", facebook: "Facebook" } }, value: "standard", locked: true })} /></Cell>
    <Cell state="strong label"><SelectControl {...p({ name: "arrows", schema: { title: "Navigation Arrows", "x-labelStrong": true, enum: ["none", "sides", "below"], "x-enumLabels": { none: "None", sides: "Sides", below: "Below" } }, value: "sides" })} /></Cell>
    <Cell state="with help"><SelectControl {...p({ name: "video", schema: { title: "Play Video Action", description: "What happens when someone clicks a video.", enum: ["feed", "fb"], "x-enumLabels": { feed: "Play in feed", fb: "Open on Facebook" } }, value: "feed" })} /></Cell>
  </>,
);
