// The real Facebook v5 top bar (custom-facebook-feed-pro 7c63c53d5 admin/src/customizer/TopBar.tsx, components/Editor.css).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { TopBar } from "./../.src/7c63c53d5/admin/src/customizer/TopBar";
import "./../.src/7c63c53d5/admin/src/components/Editor.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state} style={{ gridColumn: "1 / -1" }}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const p = (extra: object = {}) => ({ id: 1, name: "My Facebook Feed", dirty: false, saving: false, onRename: noop, onSave: noop, onBack: noop, ...extra }) as any;
createRoot(document.getElementById("ref")!).render(<>
  <Cell state="default"><TopBar {...p()} /></Cell>
  <Cell state="changed"><TopBar {...p({ dirty: true, name: "Spring launch feed" })} /></Cell>
  <Cell state="error"><TopBar {...p({ nameError: "Could not rename the feed." })} /></Cell>
  <Cell state="loading"><TopBar {...p({ dirty: true, saving: true })} /></Cell>
  <Cell state="save blocked"><TopBar {...p({ dirty: true, blocked: "Fix the errors in the sidebar to save." })} /></Cell>
</>);
