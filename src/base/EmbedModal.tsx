// Base Embed Feed modal, both skins: the framework's EmbedFeedModal (sb-framework f0e5cc4 / 4eab05e ui/src/embed, the
// same in Threads and Facebook v5) on react-aria: Modal and Dialog, the page search as an Autocomplete with a SearchField
// and a ListBox of grouped results plus "Create page", and Buttons for the CTA, the site-wide links and Copy. It keeps
// the framework's own sb-embed-* class names, so embed.css styles it. `inline` draws it in place, for a states board.
import { useState, type ReactNode } from "react";
import {
  Autocomplete, Button, Dialog, Header, Heading, Input, ListBox, ListBoxItem, ListBoxSection, Modal, ModalOverlay, SearchField,
  useFilter,
} from "react-aria-components";

const svg = (viewBox: string, d: string) => <svg viewBox={viewBox} fill="currentColor" aria-hidden="true" focusable="false"><path d={d} /></svg>;
const ICONS = {
  page: svg("0 0 24 24", "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8zm4 18H6V4h7v5h5z"),
  code: svg("0 0 24 24", "M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"),
  info: svg("0 0 14 14", "M7 0a7 7 0 100 14A7 7 0 007 0zm.85 10.5h-1.7V6h1.7v4.5zm0-5.6h-1.7V3.3h1.7v1.6z"),
  layout: svg("0 0 16 16", "M14 1H2a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V2a1 1 0 00-1-1zm-.5 3.5h-11V2.5h11v2zM6 6v7.5H2.5V6H6zm1.5 7.5V6h6v7.5h-6z"),
  arrow: svg("0 0 24 24", "M9 5v2h6.59L4 18.59 5.41 20 17 8.41V15h2V5z"),
  copy: svg("0 0 24 24", "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"),
  search: svg("0 0 24 24", "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14"),
  add: svg("0 0 24 24", "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8zm2 14h-3v3h-2v-3H8v-2h3v-3h2v3h3z"),
  close: svg("0 0 24 24", "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"),
};
const TYPE = { page: svg("0 0 20 20", "M6 15V2h10v13H6zm-1 1h8v2H3V5h2v11z"), post: svg("0 0 20 20", "M3 2h14v16H3V2zm1.5 1.5v13h11v-13h-11zM6 6h8v1.5H6V6zm0 3h8v1.5H6V9zm0 3h5.5v1.5H6V12z") };

export interface EmbedTarget { id: string; title: string; type: "page" | "post"; status?: string; statusLabel?: string }
export interface EmbedModalProps {
  shortcode: string;
  /** The feed exists on the site; unsaved, the notice shows and the actions wait. */
  saved?: boolean;
  targets?: EmbedTarget[];
  /** The block's name for "Search “%s” and drop it in." (a block theme's Site Editor). */
  blockTitle?: string;
  siteEditorURL?: string;
  widgetsURL?: string;
  onClose?: () => void;
  onCopy?: (text: string) => void;
  /** Library: drawn in place, not as an overlay. */
  inline?: boolean;
  isOpen?: boolean;
  /** Library: the search typed and its list open. */
  defaultQuery?: string;
  /** Library: forced looks on the CTA. */
  forced?: "hover" | "focus";
  /** The create row with an empty search too (Facebook v5's picker). */
  createAlways?: boolean;
}

const Section = ({ icon, title, description, action, children }: { icon: keyof typeof ICONS; title: string; description?: string; action?: ReactNode; children?: ReactNode }) => (
  <section className="sb-embed-sec">
    <div className="sb-embed-sec-hd">
      <span className="sb-embed-sec-ico">{ICONS[icon]}</span>
      <span className="sb-embed-sec-tx"><span className="t">{title}</span>{description && <span className="d">{description}</span>}</span>
      {action && <span className="sb-embed-sec-act">{action}</span>}
    </div>
    {children && <div className="sb-embed-body">{children}</div>}
  </section>
);

function Picker({ targets, picked, onPick, defaultQuery = "", createAlways = false }: { targets: EmbedTarget[]; picked: EmbedTarget | null; onPick: (t: EmbedTarget | null) => void; defaultQuery?: string; createAlways?: boolean }) {
  const [query, setQuery] = useState(defaultQuery);
  const [open, setOpen] = useState(defaultQuery !== "");
  const { contains } = useFilter({ sensitivity: "base" });
  if (picked) return (
    <div className="sb-embed-combo"><div className="sb-embed-field">
      <span className="sb-embed-field-ico">{TYPE[picked.type]}</span>
      <span className="sb-embed-picked"><span className="nm">{picked.title}</span>{picked.statusLabel && <span className={`sb-embed-pill ${picked.status}`}>{picked.statusLabel}</span>}</span>
      <Button className="sb-embed-field-x" aria-label="Clear" onPress={() => onPick(null)}>{ICONS.close}</Button>
    </div></div>
  );
  const groups = (["page", "post"] as const).map((t) => ({ t, items: targets.filter((x) => x.type === t && contains(x.title, query)) })).filter((g) => g.items.length);
  return (
    <div className="sb-embed-combo">
      <Autocomplete inputValue={query} onInputChange={(v) => { setQuery(v); setOpen(true); }}>
        <SearchField className="sb-embed-field" aria-label="Search for a page or a post" onFocus={() => setOpen(true)}>
          <span className="sb-embed-field-ico">{ICONS.search}</span>
          <Input placeholder="Search for a page or a post" autoComplete="off" spellCheck={false} />
        </SearchField>
        {open && (
          <ListBox className="sb-embed-results" aria-label="Pages and posts" autoFocus={false}
            onAction={(k) => { const t = targets.find((x) => x.id === k); if (t) { onPick(t); setOpen(false); } }}
            renderEmptyState={() => <div className="sb-embed-none">{query.trim() ? "Nothing matched that search." : "No pages or posts yet."}</div>}>
            {groups.map((g) => (
              <ListBoxSection key={g.t} id={g.t}>
                <Header className="sb-embed-grp">{g.t === "page" ? "Pages" : "Posts"}</Header>
                {g.items.map((t) => (
                  <ListBoxItem key={t.id} id={t.id} className="sb-embed-opt" textValue={t.title}>
                    <span className="oi">{TYPE[t.type]}</span><span className="nm">{t.title}</span>
                    {t.statusLabel && <span className={`sb-embed-pill ${t.status}`}>{t.statusLabel}</span>}
                  </ListBoxItem>
                ))}
              </ListBoxSection>
            ))}
            {/* EmbedTargetPicker.jsx (fw f0e5cc4): with `createAlways` the row is there with an empty search too, "Create a new page" */}
            {(createAlways || query.trim() !== "") && <ListBoxItem id="__create" className="sb-embed-create" textValue={query.trim() ? `Create page ${query}` : "Create a new page"}>
              {ICONS.add}<span className="lb">{query.trim() ? <>Create page <b>{query.trim()}</b></> : "Create a new page"}</span>
            </ListBoxItem>}
          </ListBox>
        )}
      </Autocomplete>
    </div>
  );
}

function Body({ shortcode, saved = true, targets = [], blockTitle, siteEditorURL, widgetsURL, onClose, onCopy, defaultQuery, forced, createAlways, heading }: EmbedModalProps & { heading: ReactNode }) {
  const [target, setTarget] = useState<EmbedTarget | null>(null);
  return <>
    {heading}
    <Button className="sb-cls-ctn" aria-label="Close" onPress={onClose} />
    {!saved && <p className="sb-embed-notice">{ICONS.info}<span>Save first. The shortcode and links become available once this exists on the site.</span></p>}
    <Section icon="page" title="Post or a Page" description="We will redirect you to Gutenberg editor">
      <Picker targets={targets} picked={target} onPick={setTarget} defaultQuery={defaultQuery} createAlways={createAlways} />
      <Button className="sb-embed-cta" isDisabled={!saved || !target} data-force={forced}><span className="lb">Add and Go to Page</span>{ICONS.arrow}</Button>
      {target?.status === "draft" && <p className="sb-embed-help">Saved as a <b>draft</b>, so nothing is public until you publish it.</p>}
    </Section>
    {siteEditorURL && <Section icon="layout" title="Show this on every page" description={blockTitle ? `Search “${blockTitle}” and drop it in.` : "Add it once in the Site Editor."}
      action={<Button className="sb-embed-mini" isDisabled={!saved}>Open Site Editor{ICONS.arrow}</Button>} />}
    {widgetsURL && <Section icon="layout" title="Add to a Widget" description="Drop it into a sidebar or footer area."
      action={<Button className="sb-embed-mini" isDisabled={!saved}>Open Widgets{ICONS.arrow}</Button>} />}
    <Section icon="code" title="Use a shortcode"
      action={<Button className="sb-embed-mini" isDisabled={!saved} onPress={() => { navigator.clipboard?.writeText(shortcode).catch(() => {}); onCopy?.(shortcode); }}>{ICONS.copy}Copy</Button>}>
      {saved ? <code className="sb-embed-code">{shortcode}</code> : <span className="sb-embed-code empty">Available once you save</span>}
    </Section>
  </>;
}

export function EmbedModal(props: EmbedModalProps) {
  const heading = (inline: boolean) => inline
    ? <h4 className="sb-h4 sb-modal-view-heading">Embed Feed</h4>
    : <Heading slot="title" level={4} className="sb-h4 sb-modal-view-heading">Embed Feed</Heading>;
  if (props.inline) return (
    <div className="sb-modal-ctn sb-modal-ctn--inline">
      <div className="sb-modal-insider sb-embed-modal-frame"><section className="sb-embed-modal" role="dialog" aria-label="Embed Feed"><Body {...props} heading={heading(true)} /></section></div>
    </div>
  );
  return (
    <ModalOverlay isOpen={props.isOpen} onOpenChange={(o) => !o && props.onClose?.()} isDismissable className="sb-modal-ctn">
      <Modal className="sb-modal-insider sb-embed-modal-frame"><Dialog className="sb-embed-modal"><Body {...props} heading={heading(false)} /></Dialog></Modal>
    </ModalOverlay>
  );
}
