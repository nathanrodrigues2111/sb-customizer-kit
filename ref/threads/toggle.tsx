// The real Toggle in the kit page's states.
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { Toggle } from "./../.src/4eab05e/ui/src/components/Toggle.jsx";
render(<>
  <Cell state="default"><Toggle label="Show replies" /></Cell>
  <Cell state="changed"><Toggle label="Show replies" checked /></Cell>
  <Cell state="disabled"><Toggle label="Show replies" disabled /></Cell>
  <Cell state="with help"><Toggle label="Show replies" description="Visitors can open the replies under each post." checked /></Cell>
  <Cell state="no label"><Toggle aria-label="Open media in a lightbox" checked /></Cell>
</>);
