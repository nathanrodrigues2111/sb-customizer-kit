// The real RangeSlider in the kit page's states.
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { RangeSlider } from "./../.src/4eab05e/ui/src/components/RangeSlider.jsx";
const R = (p: any) => <RangeSlider label="Corner Radius" max={40} suffix="px" value={12} {...p} />;
render(<>
  <Cell state="default"><R /></Cell>
  <Cell state="changed"><R value={24} /></Cell>
  <Cell state="disabled"><R disabled /></Cell>
  <Cell state="min"><R value={0} /></Cell>
  <Cell state="max"><R value={40} /></Cell>
</>);
