// The real TextInput in the kit page's states.
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { TextInput } from "./../.src/4eab05e/ui/src/components/TextInput.jsx";
render(<>
  <Cell state="default"><TextInput label="Show posts containing" placeholder="summer, sale" /></Cell>
  <Cell state="changed"><TextInput label="Show posts containing" value="summer, sale" /></Cell>
  <Cell state="disabled"><TextInput label="Hide posts containing" value="spoiler" disabled /></Cell>
  <Cell state="error"><TextInput label="Show posts containing" error="Separate words with commas." value="summer sale" /></Cell>
  <Cell state="with help"><TextInput label="Show posts containing" placeholder="summer, sale" hint="Separate words with commas." /></Cell>
  <Cell state="textarea"><TextInput label="Hidden posts" multiline rows={4} placeholder="One post ID or link per line" hint="These posts never show in this feed." /></Cell>
</>);
