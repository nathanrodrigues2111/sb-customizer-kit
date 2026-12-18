// The real RadioImage in the kit page's states.
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { RadioImage } from "./../.src/4eab05e/ui/src/components/RadioImage.jsx";
const layout = [
  { value: "list", label: "List", icon: "list" }, { value: "grid", label: "Grid", icon: "grid" },
  { value: "masonry", label: "Masonry", icon: "columns", locked: "Basic" }, { value: "carousel", label: "Carousel", icon: "layout", locked: "Basic" },
];
const style = [
  { value: "boxed", label: "Boxed", icon: "grid", description: "Each post sits in its own card." },
  { value: "regular", label: "Regular", icon: "list", description: "Posts run on, split by a hairline." },
];
render(<>
  <Cell state="default"><RadioImage label="Feed Layout" options={layout} value="list" /></Cell>
  <Cell state="changed"><RadioImage label="Feed Layout" options={layout} value="grid" /></Cell>
  <Cell state="disabled"><RadioImage label="Card Style" options={style} value="boxed" disabled /></Cell>
  <Cell state="with description"><RadioImage label="Card Style" options={style} value="boxed" /></Cell>
</>);
