import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components";
import { mount, StateCell } from "../../kit";
import { createToastQueue, Toaster, type ToastData } from "../../base/Toast";
import { CheckCircle, Close, Info, Warning, XCircle } from "../../base/lucide";

const threads = document.body.dataset.skin === "threads";
const skin = threads
  ? { icons: { success: <CheckCircle />, error: <XCircle />, warning: <Warning />, info: <Info /> }, closeIcon: <Close size={14} /> }
  : { dismissable: false };

// Threads: a dismissed toast leaves as Toast.jsx's exit (opacity 0, scale .95, .18s easeIn), a view transition (toast.css).
const threadsQueue = () => new ToastQueue<ToastData>({
  wrapUpdate: (fn) => (document.startViewTransition ? document.startViewTransition(() => flushSync(fn)) : fn()),
});

// One queue per cell, filled once: each cell shows its toast pinned (no timeout).
function One(t: ToastData) {
  const [queue] = useState(threads ? threadsQueue : createToastQueue);
  useEffect(() => { const key = queue.add(t); return () => queue.close(key); }, [queue]);
  return <Toaster queue={queue} {...skin} />;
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
</>);
