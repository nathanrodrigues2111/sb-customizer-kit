// The real ColorInput in the kit page's states.
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { ColorInput } from "./../.src/4eab05e/ui/src/components/ColorInput.jsx";
render(<>
  <Cell state="default"><ColorInput label="Background" value="" /></Cell>
  <Cell state="changed"><ColorInput label="Background" value="#0096cc" /></Cell>
  <Cell state="open"><ColorInput label="Background" value="#141b38" /></Cell>
  <Cell state="disabled"><ColorInput label="Background" value="#141b38" disabled /></Cell>
</>);
