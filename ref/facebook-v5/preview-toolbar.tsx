// The real Facebook v5 preview chrome: custom-facebook-feed-pro 7c63c53d5 components/Editor.tsx's chooser (lines 959-990,
// copied verbatim: it is internal to the Editor) with its DEVICES icons, and the real customizer/PreviewSkeleton.
import { Cell, render } from "./_sidebar";
import { PreviewSkeleton } from "./../.src/7c63c53d5/admin/src/customizer/PreviewSkeleton";
// The Editor's DEVICE_ICONS are not exported; the base holds the same paths, copied from Editor.tsx:96-115.
import { FB_DEVICE_ICONS } from "../../src/base/PreviewToolbar";

const LABELS = { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile" } as const;
const Bar = ({ device = "desktop" }: { device?: keyof typeof LABELS }) => (
  <div className="sb-customizer-preview sbfb-editor__preview" style={{ padding: 0 }}>
    <div className="sb-preview-top-chooser">
      <strong>Preview</strong>
      <div className="sb-preview-chooser">
        {(Object.keys(LABELS) as (keyof typeof LABELS)[]).map((key) => (
          <button key={key} type="button" className={`sb-preview-chooser-btn sb-${key}`} data-active={device === key ? "true" : "false"}
            aria-pressed={device === key} aria-label={LABELS[key]}>{FB_DEVICE_ICONS[key]}</button>
        ))}
      </div>
    </div>
  </div>
);
render(<>
  <Cell state="default" bare width={700}><Bar /></Cell>
  <Cell state="changed" bare width={700}><Bar device="tablet" /></Cell>
  <Cell state="mobile" bare width={700}><Bar device="mobile" /></Cell>
  <Cell state="loading" bare width={700}><div style={{ background: "#f0f0f1", padding: 20 }}><PreviewSkeleton /></div></Cell>
</>, 700);
