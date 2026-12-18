// Library only: shows a Facebook v5 control the way the customizer does, in an open section of the 375px sidebar
// (custom-facebook-feed-pro customizer/Sidebar.tsx: the header with the back link and the section title, then the
// section's controls, 20px 20px 16px). The header is marked data-kit-frame so ref/compare.ts skips it.
import type { ReactNode } from "react";
import { StateCell } from "../kit";
import { PanelHeader, SidebarFrame } from "../base/Sidebar";

export const FB_BACK = <svg width="6" height="8" viewBox="0 0 6 8" aria-hidden="true" focusable="false"><path d="M5.27203 0.94L4.33203 0L0.332031 4L4.33203 8L5.27203 7.06L2.2187 4L5.27203 0.94Z" fill="#434960" /></svg>;

/** The sections that open on their Enable switch: no line under the title (Sidebar.tsx ENABLE, data-separator="none"). */
const ENABLE = ["Header", "Like Box", "Load More Button", "Lightbox"];

export function FbPanel({ title, back = "Customize", children }: { title: string; back?: string; children: ReactNode }) {
  return (
    <div className="sb-skin">
      <SidebarFrame>
        <div data-kit-frame="" data-separator={ENABLE.includes(title) ? "none" : undefined}><PanelHeader back={back} title={title} backIcon={FB_BACK} /></div>
        <div className="sb-panel" data-sbfb-tab={back === "Settings" ? "settings" : "customize"}>{children}</div>
      </SidebarFrame>
    </div>
  );
}

/** A states-board cell holding one FbPanel. */
export const fbCell = (title: string, back?: string) => (p: Parameters<typeof StateCell>[0]) =>
  <StateCell {...p}><FbPanel title={title} back={back}>{p.children}</FbPanel></StateCell>;
