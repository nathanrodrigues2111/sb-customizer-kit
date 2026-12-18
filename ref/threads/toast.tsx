// The real Threads toast (sb-framework 4eab05e components/Toast.jsx, the standalone Toast = ToastItem).
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { Toast } from "./../.src/4eab05e/ui/src/components/Toast.jsx";
const Toaster = ({ children }: { children: React.ReactNode }) => <div className="sbf:flex sbf:flex-col sbf:items-start">{children}</div>;
render(<>
  <Cell state="default"><Toaster><Toast type="success" title="Feed saved" /></Toaster></Cell>
  <Cell state="error"><Toaster><Toast type="error" title="Could not save feed" message="The server did not answer. Try again." /></Toaster></Cell>
  <Cell state="warning"><Toaster><Toast type="warning" title="Feed cache not cleared" /></Toaster></Cell>
  <Cell state="info"><Toaster><Toast type="info" title="Feed renamed" /></Toaster></Cell>
</>);
