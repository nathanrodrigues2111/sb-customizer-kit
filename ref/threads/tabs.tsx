// The real Tabs (underline, stretch) as CustomizerLayout uses them, in the kit page's states.
import { useState } from "react";
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { Tabs } from "./../.src/4eab05e/ui/src/components/Tabs.jsx";
const PANELS = [{ id: "customize", label: "Customize" }, { id: "settings", label: "Settings" }];
function T({ initial }: { initial: string }) {
  const [v, setV] = useState(initial);
  return <div style={{ width: 375 }}><Tabs tabs={PANELS} value={v} onChange={setV} stretch className="sbf:shrink-0" /></div>;
}
render(<>
  <Cell state="default"><T initial="customize" /></Cell>
  <Cell state="changed"><T initial="settings" /></Cell>
</>, 375);
