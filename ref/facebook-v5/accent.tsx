// The real Facebook v5 accent control (sb-framework f0e5cc4 ui/src/kernel/controls/AccentControl.tsx, controls.css).
// "error": the hex chip typed to a bad value, then blurred (the control's own error).
import { createRoot } from "react-dom/client";
import { useEffect, useRef, type ReactNode } from "react";
import { AccentControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/AccentControl";
import "./../.src/f0e5cc4/ui/src/kernel/controls/controls.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
const noop = () => {};
const p = (extra: object = {}, schema: object = {}) => ({ name: "accentColor", schema: { title: "Accent", type: "string", "x-labelStrong": true, ...schema }, value: "", onChange: noop, ...extra }) as any;
const Typed = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const input = ref.current!.querySelector<HTMLInputElement>(".sbf-chip--hex input")!;
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(input, "0866F"); input.dispatchEvent(new Event("input", { bubbles: true }));
    setTimeout(() => { input.focus(); input.blur(); }, 50);
  }, []);
  return <div ref={ref}><AccentControl {...p()} /></div>;
};
createRoot(document.getElementById("ref")!).render(<>
  <Cell state="default"><AccentControl {...p()} /></Cell>
  <Cell state="changed"><AccentControl {...p({ value: "#098926" })} /></Cell>
  <Cell state="error"><Typed /></Cell>
  <Cell state="locked"><AccentControl {...p({ locked: true })} /></Cell>
  <Cell state="with help"><AccentControl {...p({}, { description: "Links, buttons and highlights in the feed." })} /></Cell>
</>);
