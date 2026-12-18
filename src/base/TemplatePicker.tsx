// Base current-card control (Facebook v5 Template and Feed Type sections, custom-facebook-feed-pro 7c63c53d5
// customizer/components.tsx): the chosen card's art and name, and Change, which opens the picker modal. Plugin classes.
import type { ReactNode } from "react";
import { Button } from "react-aria-components";
import { UI_ICONS } from "./fbArt";
import { Art } from "./PickerModal";

export function CurrentCard({ art, label, description, kind = "template", onChange, forced }: { art: string; label: string; description?: string; kind?: "template" | "type"; onChange?: () => void; forced?: "hover" | "focus" }) {
  return (
    <div className={kind === "template" ? "sb-control-feedtype-ctn sb-control-feedtemplate-ctn" : "sb-control-feedtype-ctn"} data-sbf-control={kind === "template" ? "template" : "feedType"}>
      <div className="cff-fb-type-el">
        <Art html={art} as="div" />
        <div className="cff-fb-type-el-info cff-fb-fs"><strong className="cff-fb-fs">{label}</strong>{description && <span className="cff-fb-fs">{description}</span>}</div>
      </div>
      <Button className="sb-control-action-button sb-btn cff-fb-fs sb-btn-grey" onPress={onChange} data-force={forced}>
        <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: UI_ICONS.edit }} /><span>Change</span>
      </Button>
    </div>
  );
}

/** The plugin's editor root, which its CSS is scoped to, and one sidebar section (Editor.css, 375px): the frame the
 * Facebook-only screens sit in. */
export const FbEditor = ({ children }: { children: ReactNode }) => <div className="sbfb-admin"><div className="sbfb-editor" style={{ height: "auto", margin: 0, background: "none" }}>{children}</div></div>;
export const FbSidebar = ({ children, tab = "customize" }: { children: ReactNode; tab?: string }) => (
  <FbEditor>
    <section className="sbfb-sidebar__section sb-customizer-sidebar-controls-ctn" data-sbfb-tab={tab} style={{ width: 375, background: "#fff" }}>
      <div className="sbfb-sidebar__controls"><div className="sbf-controls">{children}</div></div>
    </section>
  </FbEditor>
);
