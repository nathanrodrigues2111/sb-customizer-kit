// Threads customizer top bar (customizer/CustomizerLayout header + FeedName, FeedEditorPage header actions): the phone
// Options toggle, Back to all feeds, the feed name with its rename pencil, Help, Embed and Save.
import { useState } from "react";
import { Button as RACButton, Input, Link, TextField } from "react-aria-components";
import { Button } from "./Button";
import { Check, ChevronLeft, Code, Eye, Help, Pencil, Settings } from "./icons";

export interface ThTopbarProps {
  name: string;
  onRename?: (name: string) => void;
  onBack?: () => void;
  helpUrl?: string;
  onEmbed?: () => void;
  onSave?: () => void;
  saving?: boolean;
  /** Phone width (782px and under): the Options toggle shows and the button labels hide. */
  phone?: boolean;
  optionsOpen?: boolean;
  onOptionsChange?: (open: boolean) => void;
  /** Start in the rename field (a states board). */
  defaultEditing?: boolean;
}

function FeedName({ name, onRename, defaultEditing = false }: Pick<ThTopbarProps, "name" | "onRename" | "defaultEditing">) {
  const [editing, setEditing] = useState(defaultEditing);
  const [draft, setDraft] = useState(name);
  const commit = () => { setEditing(false); const next = draft.trim(); if (next && next !== name) onRename?.(next); else setDraft(name); };
  if (!onRename) return <span className="sb-th-name__text">{name}</span>;
  return editing ? (
    <span className="sb-th-name">
      <TextField aria-label="Feed name" value={draft} onChange={setDraft} onBlur={commit}
        onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setDraft(name); setEditing(false); } }}>
        <Input className="sb-th-name__input" />
      </TextField>
    </span>
  ) : (
    <span className="sb-th-name">
      <span className="sb-th-name__text">{name}</span>
      <RACButton className="sb-th-name__edit" aria-label="Rename feed" onPress={() => { setDraft(name); setEditing(true); }}><Pencil /></RACButton>
    </span>
  );
}

export function Topbar({ name, onRename, onBack, helpUrl = "#/support", onEmbed, onSave, saving, phone, optionsOpen = true, onOptionsChange, defaultEditing }: ThTopbarProps) {
  const label = (t: string) => <span className={phone ? "sb-th-sr" : undefined}>{t}</span>;
  return (
    <header className={`sb-th-topbar${phone ? " sb-th-topbar--phone" : ""}`}>
      <div className="sb-th-topbar__in">
        <div className="sb-th-topbar__start">
          {phone && (
            <Button variant="secondary" aria-label="Options" aria-expanded={optionsOpen} onPress={() => onOptionsChange?.(!optionsOpen)}
              icon={optionsOpen ? <Eye /> : <Settings />} />
          )}
          {onBack && <Button variant="secondary" icon={<ChevronLeft size={16} />} onPress={onBack}>{label("Back to all feeds")}</Button>}
        </div>
        <div className="sb-th-topbar__mid"><FeedName name={name} onRename={onRename} defaultEditing={defaultEditing} /></div>
        <div className="sb-th-topbar__end">
          {helpUrl && <Link className="sb-th-help" href={helpUrl}><Help />{label("Help")}</Link>}
          <Button variant="dark" icon={<Code />} onPress={onEmbed}>{label("Embed")}</Button>
          <Button icon={<Check />} loading={saving} onPress={onSave}>Save</Button>
        </div>
      </div>
    </header>
  );
}
