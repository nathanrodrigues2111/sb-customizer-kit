// The real Facebook v5 number control (sb-framework f0e5cc4 ui/src/kernel/controls, controls.css).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { NumberControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/NumberControl";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const s = { title: "Interval", type: "integer", minimum: 1000, maximum: 20000, "x-labelStrong": true };
const p = (extra: object = {}, schema: object = {}) => ({ name: "carouselInterval", schema: { ...s, ...schema }, value: 5000, onChange: noop, ...extra }) as any;
createRoot(document.getElementById("ref")!).render(<>
  <Cell state="default"><NumberControl {...p()} /></Cell>
  <Cell state="changed"><NumberControl {...p({ value: 3000 })} /></Cell>
  <Cell state="error"><NumberControl {...p({ value: 50, error: "Enter a number from 1000 to 20000." })} /></Cell>
  <Cell state="locked"><NumberControl {...p({ locked: true })} /></Cell>
  <Cell state="compact"><NumberControl {...p({ name: "mobileColumns", value: 2 }, { title: "Mobile", minimum: 1, maximum: 6, "x-labelStrong": false, "x-variant": "compact" })} /></Cell>
  <Cell state="with help"><NumberControl {...p({}, { description: "Milliseconds between slides." })} /></Cell>
</>);
