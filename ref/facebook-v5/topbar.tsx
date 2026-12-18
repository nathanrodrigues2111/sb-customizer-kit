// The real Facebook v5 top bar (custom-facebook-feed-pro 7c63c53d5 admin/src/customizer/TopBar.tsx, components/Editor.css).
import { Cell, render } from "./_sidebar";
import { TopBar } from "./../.src/7c63c53d5/admin/src/customizer/TopBar";

const noop = () => {};
const p = (extra: object = {}) => ({ id: 1, name: "My Facebook Feed", dirty: false, saving: false, onRename: noop, onSave: noop, onBack: noop, ...extra }) as any;
render(<>
  <Cell state="default" bare width={1053}><TopBar {...p()} /></Cell>
  <Cell state="changed" bare width={1053}><TopBar {...p({ dirty: true, name: "Spring launch feed" })} /></Cell>
  <Cell state="error" bare width={1053}><TopBar {...p({ nameError: "Could not rename the feed." })} /></Cell>
  <Cell state="loading" bare width={1053}><TopBar {...p({ dirty: true, saving: true })} /></Cell>
  <Cell state="save blocked" bare width={1053}><TopBar {...p({ dirty: true, blocked: "Fix the errors in the sidebar to save." })} /></Cell>
</>, 1053);
