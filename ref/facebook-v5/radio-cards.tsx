// The real Facebook v5 radio cards (sb-framework f0e5cc4 kernel/controls/RadioCardsControl.tsx) with the plugin's
// icons and Free's locked Carousel card (custom-facebook-feed-pro 7c63c53d5 admin/src/customizer/feedLayout.tsx, upsell.css).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { RadioCardsControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/RadioCardsControl";
import "./../.src/7c63c53d5/admin/src/customizer/feedLayout";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";
import "./../.src/7c63c53d5/admin/src/customizer/upsell.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const layout = (locked = false) => ({ title: "Layout", type: "string", enum: ["list", "grid", "masonry", "carousel"], "x-labelStrong": true,
  "x-enumLabels": { list: "List", grid: "Grid", masonry: "Masonry", carousel: locked ? "" : "Carousel" },
  "x-enumIcons": { list: "list", grid: "grid", masonry: "masonry", carousel: locked ? "carousel-locked" : "carousel" } });
const p = (extra: object = {}, schema: object = layout()) => ({ name: "layout", schema, value: "list", onChange: noop, ...extra }) as any;
createRoot(document.getElementById("ref")!).render(<>
  <Cell state="default"><RadioCardsControl {...p()} /></Cell>
  <Cell state="changed"><RadioCardsControl {...p({ value: "masonry" })} /></Cell>
  <Cell state="error"><RadioCardsControl {...p({ error: "Could not save this setting." })} /></Cell>
  <Cell state="locked"><RadioCardsControl {...p({ locked: true })} /></Cell>
  <Cell state="locked option"><RadioCardsControl {...p({}, layout(true))} /></Cell>
  <Cell state="appearance"><RadioCardsControl {...p({ value: "light" }, { title: "Appearance", type: "string", enum: ["light", "dark", "inherit"], "x-labelStrong": true, "x-enumLabels": { light: "Light", dark: "Dark", inherit: "Auto" }, "x-enumIcons": { light: "sun", dark: "moon", inherit: "auto" } })} /></Cell>
  <Cell state="post type"><RadioCardsControl {...p({ value: "boxed" }, { title: "Post Type", type: "string", enum: ["boxed", "regular"], "x-labelStrong": true, "x-enumLabels": { boxed: "Boxed", regular: "Regular" }, "x-enumIcons": { boxed: "boxed", regular: "thumbnail" } })} /></Cell>
</>);
