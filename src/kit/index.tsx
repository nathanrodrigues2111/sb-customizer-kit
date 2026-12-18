// Page-mounting helpers for the kit's states boards. Library pages only: plugins never ship this.
import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { UNSAFE_PortalProvider } from "react-aria";

/** Renders `element` into the element with id `id` (the page's `.kit-grid`), and tells the viewer which screen shows,
 * so a plain link to the twin page is followed. */
export function mount(id: string, element: ReactNode) {
  parent.postMessage({ type: "ps-screen", path: location.pathname }, "*");
  createRoot(document.getElementById(id)!).render(<StrictMode>{element}</StrictMode>);
}

/**
 * One cell of a states board: the component, then its label. Overlays (popovers, menus) portal into the cell,
 * so they never land on <body> or move the page. `force` shows hover or focus without interaction (see README).
 * `flow` lays a pinned-open overlay into the cell (it grows) instead of floating over the next row.
 */
export function StateCell({ label, force, flow, className, children }: {
  label: string;
  force?: "hover" | "focus";
  flow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const [portal, setPortal] = useState<HTMLElement | null>(null);
  return (
    <div className="kit-cell" data-state={label}>
      <div className={`kit-show kit-show--block ${className ?? ""}`} data-force={force}>
        {portal && <UNSAFE_PortalProvider getContainer={() => portal}>{children}</UNSAFE_PortalProvider>}
        <div ref={setPortal} className={flow ? "kit-portal kit-portal--flow" : "kit-portal"} />
      </div>
      <span className="kit-label">{label}</span>
    </div>
  );
}
