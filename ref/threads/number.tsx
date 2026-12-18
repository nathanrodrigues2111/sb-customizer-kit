// The real TextInput (type number) in the kit page's states.
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { TextInput } from "./../.src/4eab05e/ui/src/components/TextInput.jsx";
const N = (p: any) => <TextInput label="Number of Posts" type="number" min={1} max={100} value="12" {...p} />;
render(<>
  <Cell state="default"><N /></Cell>
  <Cell state="changed"><N value="20" /></Cell>
  <Cell state="disabled"><N disabled /></Cell>
  <Cell state="error"><N value="0" error="Enter a number from 1 to 100." /></Cell>
  <Cell state="with help"><N hint="How many posts load at first." /></Cell>
</>);
