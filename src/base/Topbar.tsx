// Base customizer top bar, both skins: back to the feed list, the feed name with its rename button (an inline react-aria
// TextField while editing), Help, Embed and Save, the reason Save is blocked, and the saving bar. Facebook v5:
// custom-facebook-feed-pro 7c63c53d5 customizer/TopBar.tsx; Threads: sb-framework CustomizerLayout header and
// sb-threads-feed FeedEditorPage actions. The icons differ per plugin, so they come in as `icons` (Facebook's by default).
import { useId, useState, type ReactNode } from "react";
import { Button, Input, Link, TextField } from "react-aria-components";

export interface TopbarIcons { back: ReactNode; edit: ReactNode; confirm?: ReactNode; help: ReactNode; embed: ReactNode; save: ReactNode; saving?: ReactNode; options?: ReactNode }

const svg = (w: number, h: number, d: string, extra: object = {}) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false"><path d={d} fill="currentColor" {...extra} /></svg>
);
const FB_CHECK = svg(16, 12, "M6.08058 8.36133L14.0355 0.406383L15.8033 2.17415L6.08058 11.8969L0.777281 6.59357L2.54505 4.8258L6.08058 8.36133Z", { fillRule: "evenodd", clipRule: "evenodd" });
/** Facebook v5's icons (TopBar.tsx). */
export const FB_TOPBAR_ICONS: TopbarIcons = {
  back: svg(6, 8, "M5.27203 0.94L4.33203 0L0.332031 4L4.33203 8L5.27203 7.06L2.2187 4L5.27203 0.94Z"),
  edit: svg(11, 12, "M0.25 9.06241V11.2499H2.4375L8.88917 4.79824L6.70167 2.61074L0.25 9.06241ZM10.9892 2.69824L8.80167 0.510742L7.32583 1.99241L9.51333 4.17991L10.9892 2.69824Z"),
  confirm: FB_CHECK,
  help: svg(18, 18, "M8.16797 14.0001H9.83464V12.3334H8.16797V14.0001ZM9.0013 0.666748C4.4013 0.666748 0.667969 4.40008 0.667969 9.00008C0.667969 13.6001 4.4013 17.3334 9.0013 17.3334C13.6013 17.3334 17.3346 13.6001 17.3346 9.00008C17.3346 4.40008 13.6013 0.666748 9.0013 0.666748ZM9.0013 15.6667C5.3263 15.6667 2.33464 12.6751 2.33464 9.00008C2.33464 5.32508 5.3263 2.33341 9.0013 2.33341C12.6763 2.33341 15.668 5.32508 15.668 9.00008C15.668 12.6751 12.6763 15.6667 9.0013 15.6667ZM9.0013 4.00008C7.15964 4.00008 5.66797 5.49175 5.66797 7.33342H7.33464C7.33464 6.41675 8.08464 5.66675 9.0013 5.66675C9.91797 5.66675 10.668 6.41675 10.668 7.33342C10.668 9.00008 8.16797 8.79175 8.16797 11.5001H9.83464C9.83464 9.62508 12.3346 9.41675 12.3346 7.33342C12.3346 5.49175 10.843 4.00008 9.0013 4.00008Z"),
  embed: svg(16, 12, "M16 6L12.2287 9.77133L11.286 8.82867L14.1147 6L11.286 3.17133L12.2287 2.22867L16 6ZM1.88533 6L4.714 8.82867L3.77133 9.77133L0 6L3.77133 2.22867L4.71333 3.17133L1.88533 6ZM6.52533 12H5.10667L9.47467 0H10.8933L6.52533 12Z"),
  save: FB_CHECK,
};

export interface TopbarProps {
  name: string;
  nameError?: string;
  onRename?: (name: string) => void;
  backLabel?: string;
  backHref?: string;
  onBack?: () => void;
  helpUrl?: string;
  onEmbed?: () => void;
  onSave?: () => void;
  saving?: boolean;
  /** Why Save cannot run (Facebook v5): Save shows disabled with this line beside it. */
  blocked?: string;
  icons?: TopbarIcons;
  /** Threads at phone width: the Options toggle shows and the button labels hide. */
  phone?: boolean;
  optionsOpen?: boolean;
  onOptionsChange?: (open: boolean) => void;
  /** Start in the rename field (a states board). */
  defaultEditing?: boolean;
  /** The rename field's size attribute (default: the name's length + 2); Threads leaves the input at its bare 20. */
  inputSize?: number;
  /** Library only: forced looks on one button ("save", "help", "back", "embed", "edit"). */
  forced?: [string, "hover" | "focus"];
}

function FeedName({ name, error, onRename, icons, defaultEditing, inputSize, f }: { name: string; error?: string; onRename?: (n: string) => void; icons: TopbarIcons; defaultEditing?: boolean; inputSize?: number; f: (p: string) => object }) {
  const [draft, setDraft] = useState<string | null>(defaultEditing ? name : null);
  const [refused, setRefused] = useState(false);
  const editing = draft !== null;
  const message = refused ? "The feed name cannot be empty." : error;
  const commit = () => {
    if (draft === null) return;
    const next = draft.trim();
    if (!next) return setRefused(true);
    setDraft(null); setRefused(false);
    if (next !== name) onRename?.(next);
  };
  return (
    <div className="sb-topbar__name" data-edit={editing || undefined}>
      {editing ? (
        <TextField aria-label="Feed name" value={draft} onChange={(v) => { setDraft(v); setRefused(false); }} onBlur={commit} maxLength={200} isInvalid={!!message}
          onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setDraft(null); setRefused(false); } }}>
          <Input className="sb-topbar__input" size={inputSize ?? Math.max(draft.length + 2, 10)} />
        </TextField>
      ) : <h1 className="sb-topbar__title">{name}</h1>}
      {onRename && (!editing || icons.confirm) && (
        <Button className="sb-topbar__edit" aria-label={editing ? "Save feed name" : "Edit feed name"} {...f("edit")}
          onPress={() => (editing ? commit() : setDraft(name))}>{editing ? icons.confirm : icons.edit}</Button>
      )}
      {message && <span className="sb-topbar__name-error" role="alert">{message}</span>}
    </div>
  );
}

export function Topbar({ name, nameError, onRename, backLabel = "All Feeds", backHref = "#feeds", onBack, helpUrl = "#help", onEmbed, onSave, saving, blocked,
  icons = FB_TOPBAR_ICONS, phone, optionsOpen = true, onOptionsChange, defaultEditing, inputSize, forced }: TopbarProps) {
  const rid = useId();
  const f = (part: string) => (forced?.[0] === part ? { "data-force": forced[1] } : {});
  const text = (t: string) => <span className={phone ? "sb-topbar__label sb-sr" : "sb-topbar__label"}>{t}</span>;
  return (
    <header className={phone ? "sb-topbar sb-topbar--phone" : "sb-topbar"}>
      <div className="sb-topbar__in">
        <div className="sb-topbar__start">
          {phone && <Button className="sb-topbar__btn sb-topbar__btn--options" aria-label="Options" aria-expanded={optionsOpen}
            onPress={() => onOptionsChange?.(!optionsOpen)}>{icons.options}</Button>}
          <Link className="sb-topbar__btn sb-topbar__btn--back" href={backHref} onPress={onBack} {...f("back")}>{icons.back}{text(backLabel)}</Link>
        </div>
        <FeedName name={name} error={nameError} onRename={onRename} icons={icons} defaultEditing={defaultEditing} inputSize={inputSize} f={f} />
        <div className="sb-topbar__end">
          <Link className="sb-topbar__btn sb-topbar__btn--help" href={helpUrl} target="_blank" rel="noopener noreferrer" {...f("help")}>{icons.help}{text("Help")}</Link>
          <Button className="sb-topbar__btn sb-topbar__btn--embed" onPress={onEmbed} {...f("embed")}>{icons.embed}{text("Embed")}</Button>
          <Button className="sb-topbar__btn sb-topbar__btn--save" isDisabled={saving} data-busy={saving || undefined} aria-disabled={blocked ? true : undefined}
            data-blocked={blocked ? true : undefined} aria-describedby={blocked ? rid : undefined}
            onPress={() => !blocked && onSave?.()} {...f("save")}>{saving && icons.saving ? icons.saving : icons.save}<span className="sb-topbar__label">Save</span></Button>
          {blocked && <span id={rid} className="sb-topbar__reason">{blocked}</span>}
        </div>
      </div>
      {saving && <div className="sb-topbar__loadbar" />}
    </header>
  );
}
