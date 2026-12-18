// Base picker modal and card grid (Facebook v5 only: custom-facebook-feed-pro 7c63c53d5 components/Modal.tsx,
// FeedTypePicker.tsx, PresetPicker.tsx, customizer/modals.tsx). The modal is a react-aria Modal and Dialog; the cards
// are a react-aria ToggleButtonGroup (one pick) whose ToggleButton is each card's title, as the source's aria-pressed
// buttons. It keeps the plugin's class names, so the Facebook v5 skin (its compiled build/index.css) styles it.
// `inline` draws the modal in place, for a states board.
import { useId, type ReactNode } from "react";
import { Button, Dialog, Heading, Modal, ModalOverlay, ToggleButton, ToggleButtonGroup, type Key } from "react-aria-components";
import { UI_ICONS, uniqueIds } from "./fbArt";

const CHECK = <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M6.08058 8.36133L14.0355 0.406383L15.8033 2.17415L6.08058 11.8969L0.777281 6.59357L2.54505 4.8258L6.08058 8.36133Z" fill="currentColor" /></svg>;
const CLOSE = <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="currentColor" /></svg>;
export function Art({ html, as: Tag = "span" }: { html: string; as?: "span" | "div" }) {
  const id = useId().replace(/:/g, "");
  return <Tag className="cff-fb-type-el-img cff-fb-fs" aria-hidden="true" dangerouslySetInnerHTML={{ __html: uniqueIds(html, id) }} />;
}

export interface PickCard { id: string; label: string; description?: string; art: string; rocket?: boolean; className?: string; disabled?: boolean }

/** One group of cards: `templates` (the template grid) or `types` (feed types, with descriptions). */
export function CardGrid({ cards, value, onChange, kind = "types", label, forced }: { cards: PickCard[]; value: string; onChange?: (id: string) => void; kind?: "types" | "templates"; label: string; forced?: [string, "hover" | "focus"] }) {
  return (
    <ToggleButtonGroup className={kind === "templates" ? "cff-fb-templates-list" : "cff-fb-types-list"} aria-label={label} selectionMode="single" disallowEmptySelection
      selectedKeys={[value]} onSelectionChange={(k) => { const id = [...k][0] as string | undefined; if (id) onChange?.(id); }}>
      {cards.map((c) => (
        <div key={c.id} className={`cff-fb-type-el ${c.className ?? ""}`.trim()} data-active={c.id === value ? "true" : "false"} data-disabled={c.disabled ? "true" : "false"}
          data-force={forced?.[0] === c.id ? forced[1] : undefined}>
          <Art html={c.art} />
          <span className="cff-fb-type-el-info cff-fb-fs">
            <ToggleButton id={c.id as Key} className="sbfb-card-button sbfb-card-title sb-small-p sb-bold sb-dark-text" isDisabled={c.disabled}>
              <span>{c.label}</span>
              {c.rocket && kind === "templates" && <span className="sbfb-rocket" aria-hidden="true" dangerouslySetInnerHTML={{ __html: UI_ICONS.rocketPremium }} />}
            </ToggleButton>
            {c.rocket && kind === "types" && <span className="sbfb-rocket" aria-hidden="true" dangerouslySetInnerHTML={{ __html: UI_ICONS.rocketPremiumBlue }} />}
            {c.description && <span className="sb-caption sb-lightest">{c.description}</span>}
          </span>
        </div>
      ))}
    </ToggleButtonGroup>
  );
}

export interface PickerModalProps {
  /** cff-fb-popup-inside--<id> (feedtypes, feedtemplates, ...). */
  id: string;
  title: string;
  /** The heading level: the template modal's is an h2, the others h3. */
  level?: 2 | 3;
  backdropClass?: string;
  children: ReactNode;
  action?: string;
  onApply?: () => void;
  onClose?: () => void;
  isOpen?: boolean;
  inline?: boolean;
}

export function PickerModal({ id, title, level = 3, backdropClass = "", children, action = "Update", onApply, onClose, isOpen, inline }: PickerModalProps) {
  const body = (heading: ReactNode) => <>
    <Button className="cff-fb-popup-cls" aria-label="Close" onPress={onClose}>{CLOSE}</Button>
    {heading}
    <div className="sbfb-modal__body"><div className="cff-fb-source-top cff-fb-fs">
      {children}
      <div className="cff-fb-srcs-update-ctn cff-fb-fs">
        <Button className="cff-fb-srcs-update cff-fb-btn cff-fb-fs cff-btn-orange" onPress={onApply}>{CHECK}<span>{action}</span></Button>
      </div>
    </div></div>
  </>;
  const Tag = level === 2 ? "h2" : "h3";
  const boss = `sbfb-modal sb-fs-boss cff-fb-center-boss cff-fb-feedtypes-pp-ctn ${backdropClass}`.trim();
  const inside = `cff-fb-popup-inside cff-fb-popup-inside--${id} cff-fb-feedtypes-popup`;
  if (inline) return <div className={`${boss} sbfb-modal--inline`}><div className={inside} role="dialog" aria-label={title}>{body(<Tag className="sbfb-modal__title">{title}</Tag>)}</div></div>;
  return (
    <ModalOverlay isOpen={isOpen} onOpenChange={(o) => !o && onClose?.()} isDismissable className={boss}>
      <Modal className={inside}><Dialog aria-label={title}>{body(<Heading level={level} slot="title" className="sbfb-modal__title">{title}</Heading>)}</Dialog></Modal>
    </ModalOverlay>
  );
}
