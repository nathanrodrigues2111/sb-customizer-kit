// SchemaForm's MultiSelect (solid Checkbox rows) in the kit page's states; it is not exported, so this is its markup
// with the real Checkbox.
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { Checkbox } from "./../.src/4eab05e/ui/src/components/Checkbox.jsx";
const elements = ["Author avatar", "Author name", "Date", "Post text", "Media (image, video, polls, reposts)", "Likes, comments & views", "'View on Threads' link"];
const M = ({ label, options, on = [], disabled = false }: any) => (
  <div className="sbf:flex sbf:flex-col sbf:gap-1.5">
    <span className="sbf:text-sm sbf:font-medium sbf:text-ink">{label}</span>
    <div className="sbf:flex sbf:flex-col">
      {options.length === 0 ? <p className="sbf:m-0 sbf:text-xs sbf:text-gray-500">Nothing to choose from yet.</p> : null}
      {options.map((o: string) => <Checkbox key={o} variant="solid" isSelected={on.includes(o)} isDisabled={disabled} className="sbf:py-2">{o}</Checkbox>)}
    </div>
  </div>
);
render(<>
  <Cell state="default"><M label="Visible Elements" options={elements} on={elements} /></Cell>
  <Cell state="changed"><M label="Visible Elements" options={elements} on={["Author avatar", "Author name", "Post text", "Media (image, video, polls, reposts)"]} /></Cell>
  <Cell state="disabled"><M label="Show posts from" options={["sbinsta2026 (threads)", "smashballoon (threads)"]} on={["sbinsta2026 (threads)"]} disabled /></Cell>
  <Cell state="nothing to choose"><M label="Show posts from" options={[]} /></Cell>
</>);
