// The real Facebook v5 color control (sb-framework f0e5cc4 ui/src/kernel/controls/ColorControl.tsx, controls.css).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { ColorControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/ColorControl";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const p = (extra: object = {}, schema: object = {}) => ({ name: "buttonColor", schema: { title: "Button color", type: "string", pattern: "^(#[0-9a-fA-F]{6})?$", ...schema }, value: "", onChange: noop, ...extra }) as any;
createRoot(document.getElementById("ref")!).render(<>
  <Cell state="default"><ColorControl {...p()} /></Cell>
  <Cell state="changed"><ColorControl {...p({ value: "#0866ff" })} /></Cell>
  <Cell state="error"><ColorControl {...p({ value: "#0866ff", error: "Enter a 6-digit hex colour." })} /></Cell>
  <Cell state="locked"><ColorControl {...p({ value: "#0866ff", locked: true })} /></Cell>
  <Cell state="with help"><ColorControl {...p({ value: "#0866ff" }, { description: "Leave empty to use the theme's colour." })} /></Cell>
</>);
