// Base toast, both skins, on react-aria's ToastRegion / Toast / ToastQueue (UNSTABLE in RAC 1.x). Threads: sb-framework
// 4eab05e components/Toast (a white card, tinted icon chip, title, message, Dismiss). Facebook v5: custom-facebook-feed-pro
// 7c63c53d5 customizer/Notification.tsx (a coloured left edge, the icon and one line, no Dismiss: `dismissable={false}`).
// The type icons differ per plugin, so they come in as `icons` (Facebook's by default).
import { useEffect, useState, type ReactNode } from "react";
import {
  Button, Text, UNSTABLE_Toast as RACToast, UNSTABLE_ToastContent as ToastContent, UNSTABLE_ToastQueue as ToastQueue,
  UNSTABLE_ToastRegion as ToastRegion,
} from "react-aria-components";

export type ToastType = "success" | "error" | "warning" | "info";
export interface ToastData { type?: ToastType; title?: string; message?: string }

const fb = (d: string) => <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d={d} /></svg>;
/** Facebook v5's two icons (Notification.tsx); warning and info fall back to error and success. */
export const FB_TOAST_ICONS: Record<ToastType, ReactNode> = {
  success: fb("M10 0C4.5 0 0 4.5 0 10C0 15.5 4.5 20 10 20C15.5 20 20 15.5 20 10C20 4.5 15.5 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z"),
  error: fb("M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z"),
  warning: fb("M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM11 15H9V13H11V15ZM11 11H9V5H11V11Z"),
  info: fb("M10 0C4.5 0 0 4.5 0 10C0 15.5 4.5 20 10 20C15.5 20 20 15.5 20 10C20 4.5 15.5 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z"),
};

/** One queue per app; `queue.add({ type: "success", title: "Feed saved" }, { timeout: 5000 })`. */
export const createToastQueue = () => new ToastQueue<ToastData>();

export interface ToasterProps {
  queue: ToastQueue<ToastData>;
  icons?: Record<ToastType, ReactNode>;
  /** The Dismiss button (Threads); Facebook v5's notification has none. */
  dismissable?: boolean;
  closeIcon?: ReactNode;
  className?: string;
  /** Facebook v5's slide (Notification.tsx): each toast gets data-active="shown" (slides up), then after `hideAfter` ms
   * data-active="hidden" (slides down) and closes when that animation ends. 0 keeps it shown. */
  slide?: boolean;
  hideAfter?: number;
}

function Slide({ toastKey, queue, hideAfter, children }: { toastKey: string; queue: ToastQueue<ToastData>; hideAfter: number; children: (active: string, end: () => void) => ReactNode }) {
  const [shown, setShown] = useState(true);
  useEffect(() => { if (!hideAfter) return; const t = window.setTimeout(() => setShown(false), hideAfter); return () => window.clearTimeout(t); }, [hideAfter]);
  return <>{children(shown ? "shown" : "hidden", () => { if (!shown) queue.close(toastKey); })}</>;
}

/** The viewport that shows the queue's toasts (bottom left in the editor). */
export function Toaster({ queue, icons = FB_TOAST_ICONS, dismissable = true, closeIcon = "×", className = "sb-notify-region", slide = false, hideAfter = 0 }: ToasterProps) {
  return (
    <ToastRegion queue={queue} className={className}>
      {({ toast }) => {
        const type = toast.content.type ?? "info";
        const card = (active?: string, end?: () => void) => (
          <RACToast toast={toast} className="sb-notify" data-type={type} data-active={active} onAnimationEnd={end}>
            <span className="sb-notify__icon">{icons[type]}</span>
            <ToastContent className="sb-notify__body">
              {toast.content.title && <Text slot="title" elementType="p" className="sb-notify__title">{toast.content.title}</Text>}
              {toast.content.message && <Text slot="description" elementType="p" className="sb-notify__msg">{toast.content.message}</Text>}
            </ToastContent>
            {dismissable && <Button slot="close" className="sb-notify__x" aria-label="Dismiss">{closeIcon}</Button>}
          </RACToast>
        );
        return slide ? <Slide toastKey={toast.key} queue={queue} hideAfter={hideAfter}>{card}</Slide> : card();
      }}
    </ToastRegion>
  );
}
