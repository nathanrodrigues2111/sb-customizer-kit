// The real drilldown list (TabRow) and Settings footer, in the kit page's states.
import { Cell, render } from "./_ref";
import { CUSTOMIZE, Drill, SETTINGS } from "./_schema";
// @ts-ignore plain JSX source
import { Button } from "./../.src/4eab05e/ui/src/components/Button.jsx";
const Footer = ({ busy = false }) => (
  <div className="sbf-editor-sidebar-footer sbf:shrink-0 sbf:border-t sbf:border-gray-200 sbf:bg-white sbf:p-4">
    <Button variant="secondary" iconLeft="refresh" loading={busy} className="sbf:w-full">Clear Feed Cache</Button>
  </div>
);
render(<>
  <Cell state="default"><Drill tabs={CUSTOMIZE} height={208} /></Cell>
  <Cell state="locked"><Drill tabs={SETTINGS} height={156} /></Cell>
  <Cell state="loading"><Drill tabs={SETTINGS} height={156} /><Footer busy /></Cell>
</>, 375);
