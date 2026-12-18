import { useEffect, useState } from "react";
import { mount, StateCell } from "../../kit";
import { createToastQueue, Toaster, type ThToast } from "../../threads/Toast";

// One queue per cell, filled once: each cell shows its toast pinned (no timeout).
function One(t: ThToast) {
  const [queue] = useState(createToastQueue);
  useEffect(() => { const key = queue.add(t); return () => queue.close(key); }, [queue]);
  return <Toaster queue={queue} />;
}
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-th">{p.children}</StateCell>;

mount("states", <>
  <Cell label="default"><One type="success" title="Feed saved" /></Cell>
  <Cell label="hover" force="hover"><One type="success" title="Feed saved" /></Cell>
  <Cell label="focus" force="focus"><One type="success" title="Feed saved" /></Cell>
  <Cell label="error"><One type="error" title="Could not save feed" message="The server did not answer. Try again." /></Cell>
  <Cell label="warning"><One type="warning" title="Feed cache not cleared" /></Cell>
  <Cell label="info"><One type="info" title="Feed renamed" /></Cell>
</>);
