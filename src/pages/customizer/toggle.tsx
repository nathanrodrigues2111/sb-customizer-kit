import type { ReactNode } from "react";
import { fbCell } from "../../board/FbPanel";
import { mount, StateCell } from "../../kit";
import { PanelCell } from "../../board/ThreadsPanel";
import { Toggle } from "../../base/Toggle";

const T = document.body.dataset.skin === "threads";
const Cell = T ? (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell> : fbCell("Lightbox");
const l = T ? "Show replies" : "Show Comments";

/** Threads cells: the sidebar column (375px), as the customizer shows a control. */
const PCell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin">{p.children}</StateCell>;
const P = (p: Partial<Parameters<typeof PanelCell>[0]>) => <PanelCell panel="Posts" section="Post Elements" label="Open media in a lightbox" {...p} />;
if (T) mount("states", <>
  <PCell label="default"><P toggle={<Toggle aria-label="Open media in a lightbox" />} /></PCell>
  <PCell label="focus" force="focus"><P toggle={<Toggle aria-label="Open media in a lightbox" />} /></PCell>
  <PCell label="changed"><P toggle={<Toggle aria-label="Open media in a lightbox" defaultSelected />} /></PCell>
  <PCell label="disabled"><P toggle={<Toggle aria-label="Open media in a lightbox" isDisabled />} /></PCell>
  <PCell label="locked"><P label="Show replies" plan="Basic" /></PCell>
  <PCell label="field, with help"><div style={{ maxWidth: 335 }}><Toggle label="Show replies" help="Visitors can open the replies under each post." defaultSelected /></div></PCell>
</>);
else {
  // Each cell is the real option it shows (overlay.json, Editor.css per-option rules keyed by data-sbf-control).
  const K = ({ k, children }: { k: string; children: ReactNode }) => <div data-sbf-control={k}>{children}</div>;
  const Layout = fbCell("Feed Layout");
  const sc = (p: Partial<Parameters<typeof Toggle>[0]> = {}) => <K k="lightboxComments"><Toggle label="Show Comments" strong {...p} /></K>;
  mount("states", <>
    <Cell label="default">{sc()}</Cell>
    <Cell label="hover" force="hover">{sc()}</Cell>
    <Cell label="focus" force="focus">{sc()}</Cell>
    <Cell label="changed">{sc({ defaultSelected: true })}</Cell>
    <Cell label="disabled">{sc({ defaultSelected: true, isDisabled: true })}</Cell>
    <Cell label="error">{sc({ defaultSelected: true, error: "Could not save this setting." })}</Cell>
    <Cell label="locked"><K k="lightbox"><Toggle label="Enable" defaultSelected locked /></K></Cell>
    <Cell label="enable"><K k="lightbox"><Toggle label="Enable" defaultSelected /></K></Cell>
    <Cell label="with help"><K k="swipeView"><Toggle label="Swipe View for Reels" defaultSelected help="Reels open in a full-screen vertical viewer." /></K></Cell>
    <Layout label="pagination dots"><K k="carouselDots"><Toggle label="Pagination dots" strong defaultSelected /></K></Layout>
  </>);
}
