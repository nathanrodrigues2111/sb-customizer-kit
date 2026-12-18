// Threads customizer toast (components/Toast: Feed saved, Could not save): a white card with a tinted icon chip, title,
// message and Dismiss. On react-aria's ToastRegion, Toast and ToastQueue (UNSTABLE in RAC 1.x).
import {
  Button, Text, UNSTABLE_Toast as RACToast, UNSTABLE_ToastContent as ToastContent, UNSTABLE_ToastQueue as ToastQueue,
  UNSTABLE_ToastRegion as ToastRegion,
} from "react-aria-components";
import { CheckCircle, Close, Info, Warning, XCircle } from "./icons";

export interface ThToast { type?: "success" | "error" | "warning" | "info"; title?: string; message?: string }

const ICON = { success: CheckCircle, error: XCircle, warning: Warning, info: Info };

/** One queue per app; `toast.add({ type: "success", title: "Feed saved" }, { timeout: 4000 })`. */
export const createToastQueue = () => new ToastQueue<ThToast>();

/** The viewport (bottom left in the editor) that shows the queue's toasts. */
export function Toaster({ queue, className = "sb-th-toaster" }: { queue: ToastQueue<ThToast>; className?: string }) {
  return (
    <ToastRegion queue={queue} className={className}>
      {({ toast }) => {
        const type = toast.content.type ?? "info";
        const Ico = ICON[type];
        return (
          <RACToast toast={toast} className={`sb-th-toast sb-th-toast--${type}`}>
            <span className="sb-th-toast__chip"><Ico /></span>
            <ToastContent className="sb-th-toast__body">
              {toast.content.title && <Text slot="title" elementType="p" className="sb-th-toast__title">{toast.content.title}</Text>}
              {toast.content.message && <Text slot="description" elementType="p" className="sb-th-toast__msg">{toast.content.message}</Text>}
            </ToastContent>
            <Button slot="close" className="sb-th-toast__x" aria-label="Dismiss"><Close size={14} /></Button>
          </RACToast>
        );
      }}
    </ToastRegion>
  );
}
