// The real Facebook v5 toggle (sb-framework f0e5cc4 ui/src/kernel/controls/Toggle.tsx, controls.css).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { Toggle } from "./../.src/f0e5cc4/ui/src/kernel/controls/Toggle";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const p = (title: string, extra: object = {}, schema: object = {}) => ({ name: title.replace(/\W/g, ""), schema: { title, type: "boolean", ...schema }, value: false, onChange: noop, ...extra }) as any;

createRoot(document.getElementById("ref")!).render(
  <>
    <Cell state="default"><Toggle {...p("Show Comments")} /></Cell>
    <Cell state="changed"><Toggle {...p("Show Comments", { value: true })} /></Cell>
    <Cell state="error"><Toggle {...p("Show Comments", { value: true, error: "Could not save this setting." })} /></Cell>
    <Cell state="locked"><Toggle {...p("Enable", { value: true, locked: true }, { "x-labelStrong": true })} /></Cell>
    <Cell state="strong label"><Toggle {...p("Enable", { value: true }, { "x-labelStrong": true })} /></Cell>
    <Cell state="with help"><Toggle {...p("Swipe View for Reels", { value: true }, { description: "Swipe up and down between reels in the lightbox." })} /></Cell>
    <Cell state="info tip open"><Toggle {...p("Autoplay", {}, { "x-tooltip": "Moves to the next slide on its own." })} /></Cell>
    <Cell state="pagination dots"><Toggle {...p("Pagination dots", { value: true }, { "x-labelStrong": true })} /></Cell>
  </>,
);
