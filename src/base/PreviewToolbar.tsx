// Base preview chrome, both skins: PREVIEW and the device switch (a react-aria ToggleButtonGroup), the preview frame (the
// device narrows it; Threads shows the Updating pill while a new preview loads) and the first-load skeleton. Facebook v5:
// custom-facebook-feed-pro 7c63c53d5 components/Editor.tsx (sb-preview-top-chooser) and customizer/PreviewSkeleton.tsx;
// Threads: sb-framework 4eab05e customizer/CustomizerLayout.jsx PreviewPane. Icons and the skeleton's card shape differ
// per plugin, so they come in as props (Facebook's by default).
import type { CSSProperties, ReactNode } from "react";
import { ToggleButton, ToggleButtonGroup, type Key } from "react-aria-components";

export type Device = "desktop" | "tablet" | "mobile";
export const DEVICE_WIDTH: Record<Device, number | undefined> = { desktop: 1200, tablet: 800, mobile: 400 };

const path = (w: number, h: number, d: string) => <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false"><path d={d} /></svg>;
/** Facebook v5's device icons (Editor.tsx DEVICE_ICONS). */
export const FB_DEVICE_ICONS: Record<Device, ReactNode> = {
  desktop: path(16, 14, "M14.0013 9.66659H2.0013V1.66659H14.0013V9.66659ZM14.0013 0.333252H2.0013C1.2613 0.333252 0.667969 0.926585 0.667969 1.66659V9.66659C0.667969 10.0202 0.808445 10.3593 1.05849 10.6094C1.30854 10.8594 1.64768 10.9999 2.0013 10.9999H6.66797V12.3333H5.33464V13.6666H10.668V12.3333H9.33463V10.9999H14.0013C14.3549 10.9999 14.6941 10.8594 14.9441 10.6094C15.1942 10.3593 15.3346 10.0202 15.3346 9.66659V1.66659C15.3346 1.31296 15.1942 0.973825 14.9441 0.723776C14.6941 0.473728 14.3549 0.333252 14.0013 0.333252Z"),
  tablet: path(12, 16, "M10.0013 2.66659V13.3333H2.0013L2.0013 2.66659H10.0013ZM0.667969 1.99992L0.667969 13.9999C0.667969 14.7399 1.2613 15.3333 2.0013 15.3333H10.0013C10.3549 15.3333 10.6941 15.1928 10.9441 14.9427C11.1942 14.6927 11.3346 14.3535 11.3346 13.9999V1.99992C11.3346 1.6463 11.1942 1.30716 10.9441 1.05711C10.6941 0.807062 10.3549 0.666586 10.0013 0.666586H2.0013C1.64768 0.666586 1.30854 0.807062 1.05849 1.05711C0.808444 1.30716 0.667969 1.6463 0.667969 1.99992Z"),
  mobile: path(10, 16, "M8.33203 12.6667H1.66536V3.33341H8.33203V12.6667ZM8.33203 0.666748H1.66536C0.925365 0.666748 0.332031 1.26008 0.332031 2.00008V14.0001C0.332031 14.3537 0.472507 14.6928 0.722555 14.9429C0.972604 15.1929 1.31174 15.3334 1.66536 15.3334H8.33203C8.68565 15.3334 9.02479 15.1929 9.27484 14.9429C9.52489 14.6928 9.66537 14.3537 9.66537 14.0001V2.00008C9.66537 1.64646 9.52489 1.30732 9.27484 1.05727C9.02479 0.807224 8.68565 0.666748 8.33203 0.666748Z"),
};

export interface PreviewToolbarProps {
  device: Device;
  onDeviceChange?: (d: Device) => void;
  icons?: Record<Device, ReactNode>;
  /** The buttons' names: "Desktop" (Facebook) or "Desktop preview" (Threads). */
  labels?: Record<Device, string>;
  /** Library only: show one device button hovered or focused. */
  forced?: [Device, "hover" | "focus"];
}

export function PreviewToolbar({ device, onDeviceChange, icons = FB_DEVICE_ICONS, labels = { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile" }, forced }: PreviewToolbarProps) {
  return (
    <div className="sb-previewbar">
      <strong className="sb-previewbar__title">Preview</strong>
      <ToggleButtonGroup className="sb-previewbar__devices" aria-label="Preview device" selectionMode="single" disallowEmptySelection
        selectedKeys={[device]} onSelectionChange={(k) => onDeviceChange?.([...k][0] as Device)}>
        {(Object.keys(labels) as Device[]).map((id) => (
          <ToggleButton key={id} id={id as Key} className="sb-previewbar__device" aria-label={labels[id]} data-force={forced?.[0] === id ? forced[1] : undefined}>
            <span className="sb-previewbar__icon">{icons[id]}</span>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </div>
  );
}

/** The preview frame, as wide as the device allows, with the Updating pill while a new preview loads. */
export function PreviewFrame({ device = "desktop", updating, children }: { device?: Device; updating?: boolean; children: ReactNode }) {
  return (
    <div className="sb-preview" data-device={device}>
      <div className="sb-preview__frame" style={{ maxWidth: DEVICE_WIDTH[device] }}>
        {updating && <div className="sb-preview__updating" role="status"><span className="sb-preview__pill">Updating…</span></div>}
        {children}
      </div>
    </div>
  );
}

/** One piece of a skeleton card: the avatar row, a line, or a block (a photo). */
export type SkeletonPart = { head: [string, string] } | { line: string; tone?: "sm" | "soft" } | { block: number | "4 / 3" };
/** Facebook v5's card (PreviewSkeleton: a 160px block, then the kernel's three rows). */
export const FB_SKELETON_CARD: SkeletonPart[] = [{ block: 160 }, { line: "100%" }, { line: "86%" }, { line: "64%" }];

export function PreviewSkeleton({ cards = 3, columns = 1, card = FB_SKELETON_CARD }: { cards?: number; columns?: number; card?: SkeletonPart[] }) {
  return (
    <div className="sb-skeleton" style={{ "--cols": columns } as CSSProperties} aria-hidden="true">
      {Array.from({ length: cards }, (_, i) => (
        <div key={i} className="sb-skeleton__card">
          {card.map((p, j) => "head" in p
            ? <div key={j} className="sb-skeleton__head"><span className="sb-skeleton__avatar" /><span className="sb-skeleton__lines"><span className="sb-skeleton__line" style={{ width: p.head[0] }} /><span className="sb-skeleton__line sb-skeleton__line--sm" style={{ width: p.head[1] }} /></span></div>
            : "line" in p ? <span key={j} className={p.tone ? `sb-skeleton__line sb-skeleton__line--${p.tone}` : "sb-skeleton__line"} style={{ width: p.line }} />
            : <span key={j} className="sb-skeleton__block" style={typeof p.block === "number" ? { height: p.block } : { aspectRatio: p.block }} />)}
        </div>
      ))}
    </div>
  );
}
