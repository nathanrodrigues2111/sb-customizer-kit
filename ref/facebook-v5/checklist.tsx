// The real Facebook v5 checklist (sb-framework f0e5cc4 ui/src/kernel/controls/ChecklistControl.tsx, controls.css).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { ChecklistControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/ChecklistControl";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const row = (key: string, title: string, value = true, locked = false) => ({ key, schema: { type: "boolean", title }, value, locked });
const header = (v = [true, true, true], l = [false, false, false]) => [row("headerNameAvatar", "Name and Avatar", v[0], l[0]), row("headerCover", "Cover Photo", v[1], l[1]), row("headerAbout", "About (Bio and Likes)", v[2], l[2])];
const p = (members: any[], schema: object = {}) => ({ name: members[0].key, schema: { type: "boolean", title: members[0].schema.title, "x-checklist": "Elements", ...schema }, value: members[0].value, members, onChange: noop, onChangeKey: noop }) as any;
createRoot(document.getElementById("ref")!).render(<>
  <Cell state="default"><ChecklistControl {...p(header())} /></Cell>
  <Cell state="changed"><ChecklistControl {...p(header([true, false, false]))} /></Cell>
  <Cell state="locked"><ChecklistControl {...p(header(undefined, [false, true, true]))} /></Cell>
  <Cell state="muted"><ChecklistControl {...p([row("showAuthor", "Post Author"), row("showText", "Post Text"), row("showDate", "Date", false)], { "x-checklist": "Display posts with", "x-variant": "muted" })} /></Cell>
</>);
