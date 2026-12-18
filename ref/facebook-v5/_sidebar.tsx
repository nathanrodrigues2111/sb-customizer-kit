// Shared by the Facebook v5 references: each state as the control renders in the real customizer, inside the editor's
// sidebar section (#sbfb-admin .sbfb-editor .sbfb-sidebar__section .sbf-controls, 375px wide) with the plugin's own CSS
// (App.css, Editor.css, upsell.css, cards.css) over the kernel's controls.css, and wp-admin's common.css and forms.css
// (a local WordPress copy), on body.wp-admin.wp-core-ui as in the admin.
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "/home/lazyneil/smash-ops/workspace/SMASH-1927/web/wp-admin/css/common.css";
import "/home/lazyneil/smash-ops/workspace/SMASH-1927/web/wp-admin/css/forms.css";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";
import "./../.src/7c63c53d5/admin/src/App.css";
import "./../.src/7c63c53d5/admin/src/components/Editor.css";
import "./../.src/7c63c53d5/admin/src/customizer/upsell.css";
import "./../.src/7c63c53d5/admin/src/customizer/cards.css";

document.body.classList.add("wp-admin", "wp-core-ui");

/** `bare`: in the editor but not in the sidebar (the top bar, a notification, a modal), `width` its own. */
export function Cell({ state, children, tab = "customize", bare, width }: { state: string; children: ReactNode; tab?: string; bare?: boolean; width?: number }) {
  return (
    <div data-state={state}>
      <div id="sbfb-admin">
        <div className="sbfb-editor" style={{ height: "auto", margin: 0, background: "none" }}>
          {bare ? <div style={{ width }}>{children}</div> : (
            <div className="sbfb-sidebar__section" data-sbfb-tab={tab} style={{ width: 375, background: "#fff" }}>
              <div className="sbf-controls">{children}</div>
            </div>
          )}
        </div>
      </div>
      <span className="ref-label">{state}</span>
    </div>
  );
}

export function render(cells: ReactNode, width = 375) {
  const root = document.getElementById("ref")!;
  root.style.gridTemplateColumns = `repeat(auto-fill, ${width}px)`;
  createRoot(root).render(<>{cells}</>);
}
