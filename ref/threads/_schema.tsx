// The real SchemaForm drilldown (sb-framework 4eab05e settings/SchemaForm.jsx) for the sidebar reference pages, with
// a Threads-shaped schema. `open` drills into a tab (by label) and then expands a row (by label) after mount.
import { useEffect, useRef, useState } from "react";
// @ts-ignore plain JSX source
import { SchemaForm } from "./../.src/4eab05e/ui/src/settings/SchemaForm.jsx";

const gate = (label: string) => ({ feature: `f-${label}`, label });
const layout = [
  { value: "list", label: "List", icon: "list" }, { value: "grid", label: "Grid", icon: "grid" },
  { value: "masonry", label: "Masonry", icon: "columns", gate: gate("Basic") }, { value: "carousel", label: "Carousel", icon: "layout", gate: gate("Basic") },
];
const elements = ["Author avatar", "Author name", "Date", "Post text", "Media (image, video, polls, reposts)", "Likes, comments & views", "'View on Threads' link"]
  .map((label, i) => ({ value: String(i), label }));

export const CUSTOMIZE = [
  { id: "layout", label: "Feed Layout", icon: "layout", sections: [{ id: "s", label: "Layout", controls: [
    { id: "layout", type: "radio-image", label: "Feed Layout", icon: "grid", options: layout },
    { id: "radius", type: "range", label: "Corner Radius", max: 40, suffix: "px" },
    { id: "bg", type: "color", label: "Background" },
    { id: "border", type: "color", label: "Border" },
    { id: "words", type: "text", label: "Show posts containing", help: "Separate words with commas." },
    { id: "elements", type: "multiselect", label: "Visible Elements", options: elements },
  ] }] },
  { id: "scheme", label: "Color Scheme", icon: "palette", sections: [] },
  { id: "posts", label: "Posts", icon: "edit", sections: [] },
  { id: "refresh", label: "Feed Refresh", icon: "refresh", sections: [] },
];
export const TOGGLES = [{ id: "rows", label: "Rows", sections: [{ id: "s", label: "Layout", controls: [
  ...CUSTOMIZE[0].sections[0].controls,
  { id: "lightbox", type: "toggle", label: "Open media in a lightbox" },
  { id: "replies", type: "toggle", label: "Show replies", gate: gate("Basic") },
] }] }];
export const SETTINGS = [
  { id: "sources", label: "Sources", icon: "link", description: "Choose which connected Threads accounts this feed shows posts from.", sections: [] },
  { id: "sort", label: "Sort", icon: "sort", sections: [] },
  { id: "filters", label: "Filters", icon: "filter", gate: gate("Plus"), sections: [{ id: "s", label: "Filter Posts", controls: [{ id: "w", type: "text", label: "Show posts containing" }] }] },
];
export const SECTIONS = [
  { id: "header", label: "Header", section_label: "Sections", toggle_key: "showHeader", sections: [] },
  { id: "more", label: "Load More Button", is_section: true, toggle_key: "loadMore", sections: [] },
];
export const VALUES = { layout: "list", radius: 12, bg: "#0096cc", border: "", words: "", elements: elements.map((e) => e.value), lightbox: true, showHeader: true, loadMore: true };

export function Drill({ tabs, values = VALUES, open, row, height = 640 }: { tabs: any[]; values?: any; open?: string; row?: string; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(values);
  useEffect(() => {
    const click = (sel: string, text: string) => [...ref.current!.querySelectorAll<HTMLElement>(sel)].find((e) => e.textContent!.includes(text))?.click();
    if (open) click("[role=tab]", open);
    if (row) setTimeout(() => click("button[slot=trigger]", row), 500);
  }, []);
  return (
    <div ref={ref} style={{ position: "relative", width: 375, height, background: "#fff" }}>
      <SchemaForm variant="drilldown" schema={{ tabs }} values={v} onChange={(k: string, x: any) => setV((o: any) => ({ ...o, [k]: x }))}
        entitlement={{ features: [] }} onUpgrade={() => {}} rootLabel={tabs === SETTINGS ? "Settings" : "Customize"} />
    </div>
  );
}

/** One control as the customizer shows it: drilled into "Feed Layout", section "Layout"; `open` expands its row. */
export function InPanel({ control, values, open, height = 260, entitled = true }: { control: any; values?: any; open?: boolean; height?: number; entitled?: boolean }) {
  const tabs = [{ id: "p", label: "Feed Layout", sections: [{ id: "s", label: "Layout", controls: [control] }] }];
  return <Drill tabs={tabs} values={values ?? {}} open="Feed Layout" row={open ? control.label : undefined} height={height}
    {...(entitled ? {} : {})} />;
}
