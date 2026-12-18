// Shared by the Threads reference pages: a cell per kit state (data-state = the kit label), portals kept in the cell,
// inside .sbf-app so the framework's scoped reset applies as in the plugin.
import { createRoot } from "react-dom/client";
import { UNSAFE_PortalProvider } from "react-aria";
import { useState, type ReactNode } from "react";

export function Cell({ state, children, style }: { state: string; children: ReactNode; style?: React.CSSProperties }) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  return (
    <div data-state={state} style={style}>
      <div className="sbf-app">{el && <UNSAFE_PortalProvider getContainer={() => el}>{children}</UNSAFE_PortalProvider>}</div>
      <div ref={setEl} className="sbf-app" />
      <span className="ref-label">{state}</span>
    </div>
  );
}

/** Renders the cells; `width` widens the grid columns for wide parts (top bar, modals). */
export function render(cells: ReactNode, width?: number) {
  const root = document.getElementById("ref")!;
  if (width) root.style.gridTemplateColumns = `repeat(auto-fill, ${width}px)`;
  createRoot(root).render(<>{cells}</>);
}
