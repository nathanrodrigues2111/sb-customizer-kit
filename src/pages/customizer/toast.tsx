import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components";
import { mount, StateCell } from "../../kit";
import { createToastQueue, Toaster, type ToastData } from "../../base/Toast";
import { CheckCircle, Close, Info, Warning, XCircle } from "../../base/lucide";

const threads = document.body.dataset.skin === "threads";
const skin = threads
  ? { icons: { success: <CheckCircle />, error: <XCircle />, warning: <Warning />, info: <Info /> }, closeIcon: <Close size={14} /> }
  : { dismissable: false, slide: true };

// Threads: a dismissed toast leaves as Toast.jsx's AnimatePresence exit (popLayout: out of the flow at once, then
// opacity 0 and scale .95 over .18s easeIn). React drops the node, so a copy plays the exit where it stood (toast.css).
const threadsQueue = () => new ToastQueue<ToastData>({
  wrapUpdate: (fn) => {
    const before = [...document.querySelectorAll<HTMLElement>(".sb-notify")].map((el) => ({ el, r: el.getBoundingClientRect(), copy: el.cloneNode(true) as HTMLElement, host: el.closest(".sb-skin") ?? document.body }));
    flushSync(fn);
    for (const { el, r, copy, host } of before) {
      if (el.isConnected) continue;
      // the region unmounts with its last toast, so the copy sits fixed where the toast was
      Object.assign(copy.style, { position: "fixed", left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, margin: "0" });
      copy.classList.add("is-leaving"); copy.setAttribute("aria-hidden", "true"); copy.inert = true;
      host.append(copy);
      copy.addEventListener("animationend", () => copy.remove(), { once: true });
    }
  },
});

// One queue per cell, filled once: each cell shows its toast pinned (no timeout).
function One({ hideAfter, ...t }: ToastData & { hideAfter?: number }) {
  const [queue] = useState(threads ? threadsQueue : createToastQueue);
  useEffect(() => { const key = queue.add(t); return () => queue.close(key); }, [queue]);
  return <Toaster queue={queue} {...skin} hideAfter={hideAfter} />;
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin">{p.children}</div></StateCell>;

mount("states", threads ? <>
  <Cell label="default"><One type="success" title="Feed saved" /></Cell>
  <Cell label="hover" force="hover"><One type="success" title="Feed saved" /></Cell>
  <Cell label="focus" force="focus"><One type="success" title="Feed saved" /></Cell>
  <Cell label="error"><One type="error" title="Could not save feed" message="The server did not answer. Try again." /></Cell>
  <Cell label="warning"><One type="warning" title="Feed cache not cleared" /></Cell>
  <Cell label="info"><One type="info" title="Feed renamed" /></Cell>
</> : <>
  <Cell label="default"><One type="success" title="Feed saved" /></Cell>
  <Cell label="error"><One type="error" title="Could not save the feed." /></Cell>
  <Cell label="copied"><One type="success" title="Copied to clipboard" /></Cell>
  <Cell label="slides in, out after 5s"><One type="success" title="Feed saved" hideAfter={5000} /></Cell>
</>);
