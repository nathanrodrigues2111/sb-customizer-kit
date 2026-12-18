// The real Threads top bar: sb-framework 4eab05e customizer/CustomizerLayout.jsx's header (lines 515-551) and FeedName
// (lines 304-354), with sb-threads-feed 563b196 FeedEditorPage's Embed and Save. Both are internal to the layout, so
// their JSX is copied here verbatim around the real Button and Icon; the header is held in flow (it is fixed in wp-admin).
import { useState } from "react";
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { Button } from "./../.src/4eab05e/ui/src/components/Button.jsx";
// @ts-ignore plain JSX source
import { Icon } from "./../.src/4eab05e/ui/src/icons/Icon.jsx";

function FeedName({ title, editing: start = false }: { title: string; editing?: boolean }) {
  const [editing, setEditing] = useState(start);
  const [draft, setDraft] = useState(title);
  return editing ? (
    <span className="sbf:flex sbf:items-center sbf:gap-1.5">
      <input value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={() => setEditing(false)}
        className="sbf:h-8 sbf:rounded-md sbf:bg-brand-50 sbf:px-2.5 sbf:text-base sbf:font-semibold sbf:text-gray-900 sbf:ring-1 sbf:ring-inset sbf:ring-brand-300 sbf:focus:outline-none sbf:focus:ring-2 sbf:focus:ring-accent-600" />
    </span>
  ) : (
    <span className="sbf:flex sbf:min-w-0 sbf:items-center sbf:gap-1.5">
      <span className="sbf:truncate sbf:text-base sbf:font-semibold sbf:text-gray-900">{title}</span>
      <button type="button" aria-label="Rename feed" onClick={() => setEditing(true)}
        className="sbf:flex sbf:size-7 sbf:shrink-0 sbf:cursor-pointer sbf:items-center sbf:justify-center sbf:rounded-md sbf:text-gray-400 sbf:transition-colors sbf:hover:bg-gray-100 sbf:hover:text-gray-700">
        <Icon name="pencil" size={14} />
      </button>
    </span>
  );
}

function Header({ title = "My Threads Feed", saving = false, editing = false }) {
  return (
    <header className="sbf-editor-header" style={{ position: "relative", top: 0, left: 0 }}>
      <div className="sbf:flex sbf:h-full sbf:items-center sbf:justify-between sbf:gap-2 sbf:px-3 sbf:md:gap-4 sbf:md:px-5">
        <div className="sbf:flex sbf:shrink-0 sbf:items-center sbf:gap-2 sbf:md:w-48">
          <Button variant="secondary" iconLeft="chevron-left" onClick={() => {}}><span className="sbf-editor-label">Back to all feeds</span></Button>
        </div>
        <div className="sbf:flex sbf:min-w-0 sbf:flex-1 sbf:items-center sbf:justify-center"><FeedName title={title} editing={editing} /></div>
        <div className="sbf:flex sbf:shrink-0 sbf:items-center sbf:justify-end sbf:gap-2">
          <a href="#/support" className="sbf-editor-help sbf:flex sbf:items-center sbf:gap-1.5 sbf:rounded-md sbf:border sbf:border-gray-300 sbf:bg-white sbf:px-3.5 sbf:py-2 sbf:text-sm sbf:font-semibold sbf:text-gray-800 sbf:shadow-xs sbf:transition-colors sbf:duration-150 sbf:hover:bg-gray-100">
            <Icon name="help" size={15} /><span className="sbf-editor-label">Help</span>
          </a>
          <Button variant="dark" iconLeft="code" onClick={() => {}}><span className="sbf-editor-label">Embed</span></Button>
          <Button iconLeft="check" loading={saving} onClick={() => {}}>Save</Button>
        </div>
      </div>
    </header>
  );
}

render(<>
  <Cell state="default"><Header /></Cell>
  <Cell state="changed"><Header title="Spring launch feed" /></Cell>
  <Cell state="loading"><Header saving /></Cell>
  <Cell state="name editing"><Header editing /></Cell>
</>, 1053);
