// Threads customizer preview chrome (customizer/CustomizerLayout canvas + PreviewPane): PREVIEW and the device switch
// (react-aria ToggleButtonGroup), the white frame, the Updating pill and the loading skeleton.
import type { ReactNode } from "react";
import { ToggleButton, ToggleButtonGroup, type Key } from "react-aria-components";
import { Monitor, Smartphone, Tablet } from "./icons";

export type Device = "desktop" | "tablet" | "mobile";
const DEVICES = [
  { id: "desktop", label: "Desktop preview", Icon: Monitor },
  { id: "tablet", label: "Tablet preview", Icon: Tablet },
  { id: "mobile", label: "Mobile preview", Icon: Smartphone },
] as const;

export function PreviewToolbar({ device, onDeviceChange, forceHoverId }: { device: Device; onDeviceChange?: (d: Device) => void; forceHoverId?: Key }) {
  return (
    <div className="sb-th-previewbar">
      <span className="sb-th-previewbar__title">Preview</span>
      <ToggleButtonGroup className="sb-th-devices" aria-label="Preview device" selectionMode="single" disallowEmptySelection
        selectedKeys={[device]} onSelectionChange={(k) => onDeviceChange?.([...k][0] as Device)}>
        {DEVICES.map(({ id, label, Icon }) => (
          <ToggleButton key={id} id={id} className="sb-th-device" aria-label={label} data-force={id === forceHoverId ? "hover" : undefined}>
            <span className="sb-th-device__icon"><Icon /></span>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </div>
  );
}

/** The preview frame (tablet 800px, mobile 400px wide), with the Updating pill while a new preview loads. */
export function PreviewFrame({ device = "desktop", updating, children }: { device?: Device; updating?: boolean; children: ReactNode }) {
  return (
    <div className="sb-th-preview">
      <div className="sb-th-preview__frame" style={{ maxWidth: device === "tablet" ? 800 : device === "mobile" ? 400 : undefined }}>
        {updating && <div className="sb-th-updating" role="status"><div className="sb-th-updating__pill">Updating…</div></div>}
        {children}
      </div>
    </div>
  );
}

/** The first-load skeleton: `cards` placeholder posts in `columns` columns. */
export function Skeleton({ cards = 3, columns = 1 }: { cards?: number; columns?: number }) {
  return (
    <div className="sb-th-skel" style={{ "--cols": columns } as React.CSSProperties} aria-hidden="true">
      {Array.from({ length: cards }, (_, i) => (
        <div key={i} className="sb-th-skel__card">
          <div className="sb-th-skel__head"><span className="sb-th-skel__avatar" /><span className="sb-th-skel__lines"><span className="sb-th-skel__b" style={{ width: 96 }} /><span className="sb-th-skel__b sb-th-skel__b--sm" style={{ width: 64 }} /></span></div>
          <span className="sb-th-skel__b" style={{ width: "91.6667%" }} />
          <span className="sb-th-skel__b sb-th-skel__b--soft" style={{ width: "75%" }} />
          <span className="sb-th-skel__media" />
        </div>
      ))}
    </div>
  );
}
