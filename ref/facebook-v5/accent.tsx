// The real Facebook v5 accent control (sb-framework f0e5cc4 ui/src/kernel/controls/AccentControl.tsx, controls.css).
import { Cell, render } from "./_sidebar";
// "error": the hex chip typed to a bad value, then blurred (the control's own error).
import { useEffect, useRef } from "react";
import { AccentControl } from "./../.src/f0e5cc4/ui/src/kernel/controls/AccentControl";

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
render(<>
  <Cell state="default"><AccentControl {...p()} /></Cell>
  <Cell state="changed"><AccentControl {...p({ value: "#098926" })} /></Cell>
  <Cell state="error"><Typed /></Cell>
  <Cell state="locked"><AccentControl {...p({ locked: true })} /></Cell>
  <Cell state="with help"><AccentControl {...p({}, { description: "Links, buttons and highlights in the feed." })} /></Cell>
</>);
