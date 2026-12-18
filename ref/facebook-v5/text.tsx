// The real Facebook v5 text control (sb-framework f0e5cc4 ui/src/kernel/controls, controls.css).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { TextControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/TextControl";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const p = (extra: object = {}, schema: object = {}) => ({ name: "buttonText", schema: { title: "Button Text", type: "string", ...schema }, value: "", placeholder: "Load more", onChange: noop, ...extra }) as any;
createRoot(document.getElementById("ref")!).render(<>
  <Cell state="default"><TextControl {...p()} /></Cell>
  <Cell state="changed"><TextControl {...p({ value: "Show more posts" })} /></Cell>
  <Cell state="error"><TextControl {...p({ error: "Enter the button text." })} /></Cell>
  <Cell state="locked"><TextControl {...p({ value: "Load more", locked: true })} /></Cell>
  <Cell state="placeholder"><TextControl {...p()} /></Cell>
  <Cell state="with help"><TextControl {...p({ value: "Load more" }, { description: "Shown on the button under the feed." })} /></Cell>
</>);
