// Base sidebar parts, both skins (settings/SchemaForm drilldown): the panel list rows (TabRow) with the Sections eye,
// the drilled panel's header, the Pro panel banner, sections, accordion control rows (Disclosure AccordionItem), switch
// and locked rows (PanelRow), and the Settings footer. On react-aria Button, ToggleButton, Disclosure and DisclosureGroup.
import type { ReactNode } from "react";
import {
  Button as RACButton, Disclosure, DisclosureGroup, DisclosurePanel, Heading, ToggleButton, type DisclosureGroupProps,
  type DisclosureProps,
} from "react-aria-components";
import { ChevronDown, ChevronLeft, ChevronRight, Eye, EyeOff, Lock, SchemaIcon } from "./lucide";
import { PlanPill as PlanBadge } from "./Locked";

const lockedLabel = (label: string, plan: string) => `${label}, requires ${plan}. Opens the upgrade dialog.`;

/** The sidebar column: 375px, white, with the soft right shadow. */
export const SidebarFrame = ({ children }: { children: ReactNode }) => <aside className="sb-sidebar">{children}</aside>;

export interface PanelTab {
  id: string;
  label: string;
  icon?: string;
  /** Plan pill on a gated panel. */
  plan?: string;
  /** Sections rows: the eye shows when this is set (true = shown). */
  shown?: boolean;
}

/** The drilldown's top level: an optional group label ("Sections") and one row per panel. */
export function PanelList({ tabs, group, onOpen, onToggle, forceHoverId }: {
  tabs: PanelTab[];
  group?: string;
  onOpen?: (id: string) => void;
  onToggle?: (id: string, shown: boolean) => void;
  forceHoverId?: string;
}) {
  return (
    <div className="sb-panellist" role="tablist" aria-orientation="vertical">
      {group && <div className="sb-panellist__group">{group}</div>}
      {tabs.map((t) => {
        const shown = t.shown !== false;
        return (
          <div key={t.id} className={`sb-tabrow${shown ? "" : " is-hidden"}`} data-force={t.id === forceHoverId ? "hover" : undefined}>
            {t.shown !== undefined && (
              <ToggleButton className="sb-eye" isSelected={shown} onChange={(v) => onToggle?.(t.id, v)} aria-label={`${shown ? "Hide" : "Show"} ${t.label}`}>
                {shown ? <Eye /> : <EyeOff />}
              </ToggleButton>
            )}
            <RACButton className="sb-tabrow__open" onPress={() => onOpen?.(t.id)}>
              {t.icon && <span className="sb-tabrow__icon"><SchemaIcon name={t.icon} size={17} /></span>}
              <span className="sb-tabrow__label">{t.label}</span>
              {t.plan && <PlanBadge plan={t.plan} />}
              <span className="sb-tabrow__chev"><ChevronRight /></span>
            </RACButton>
          </div>
        );
      })}
    </div>
  );
}

/** A drilled panel's header: back to the list, the title, an optional description. */
export function PanelHeader({ back, title, description, onBack }: { back: string; title: string; description?: string; onBack?: () => void }) {
  return (
    <div className="sb-panelhead">
      <RACButton className="sb-panelhead__back" onPress={onBack}><ChevronLeft />{back}</RACButton>
      <Heading level={3} className="sb-panelhead__title">{title}</Heading>
      {description && <p className="sb-panelhead__desc">{description}</p>}
    </div>
  );
}

/** Panel-level plan banner (ProPanelBanner): shown once at the top of a gated panel. */
export function ProBanner({ label, plan = "Pro", onUpgrade }: { label: string; plan?: string; onUpgrade?: () => void }) {
  return (
    <div className="sb-probanner">
      <span className="sb-probanner__lock"><Lock size={15} /></span>
      <span className="sb-probanner__text">{label} is a {plan} feature</span>
      <RACButton className="sb-probanner__go" onPress={onUpgrade}>Upgrade</RACButton>
    </div>
  );
}

/** One section of a drilled panel: heading, description, then its rows and fields (20px apart). */
export function Section({ title, description, rule, children }: { title?: string; description?: string; rule?: boolean; children: ReactNode }) {
  return (
    <section className={`sb-section${rule ? " sb-section--rule" : ""}`}>
      {title && <div className="sb-section__head"><h4 className="sb-section__title">{title}</h4>{description && <p className="sb-section__desc">{description}</p>}</div>}
      <div className="sb-section__body">{children}</div>
    </section>
  );
}

/** A run of rows; one open at a time. */
export const Rows = (props: Omit<DisclosureGroupProps, "className">) => <DisclosureGroup className="sb-rows" {...props} />;

/** An accordion row: icon, label, the value summary and a chevron; opens onto the field. */
export function ControlRow({ icon, label, value, borderless, children, ...props }: Omit<DisclosureProps, "className" | "children"> & {
  icon?: string; label: string; value?: ReactNode; borderless?: boolean; children: ReactNode;
}) {
  return (
    <Disclosure className={`sb-row${borderless ? " sb-row--last" : ""}`} {...props}>
      <RACButton slot="trigger" className="sb-row__head">
        <span className="sb-row__name">{icon && <SchemaIcon name={icon} size={16} />}<span>{label}</span></span>
        <span className="sb-row__value">{value !== undefined && value !== "" && <span>{value}</span>}<ChevronDown /></span>
      </RACButton>
      <DisclosurePanel className="sb-row__panel"><div className="sb-row__body">{children}</div></DisclosurePanel>
    </Disclosure>
  );
}

/** The colour summary a closed colour row shows: the swatch, or Default. */
export const ColorValue = ({ hex }: { hex?: string }) => hex
  ? <span className="sb-row__swatch" title={hex.toUpperCase()} aria-label={hex.toUpperCase()} style={{ background: hex }} />
  : <span className="sb-row__default">Default</span>;

/** A switch row (the switch where the value would be) or, with `plan`, a locked row that opens the upgrade dialog. */
export function PanelRow({ icon, label, help, plan, onUpgrade, borderless, children }: {
  icon?: string; label: string; help?: string; plan?: string; onUpgrade?: () => void; borderless?: boolean; children?: ReactNode;
}) {
  const inner = (
    <>
      <span className="sb-prow__start">
        {icon && <SchemaIcon name={icon} size={16} />}
        <span className="sb-prow__text">
          <span className="sb-prow__label">{label}</span>
          {help && !plan && <span className="sb-prow__help">{help}</span>}
        </span>
      </span>
      <span className="sb-prow__end">{plan ? <PlanBadge plan={plan} /> : <div className="sb-prow__ctl">{children}</div>}</span>
    </>
  );
  const cls = `sb-prow${plan ? " sb-prow--locked" : ""}${borderless ? " sb-prow--last" : ""}`;
  return plan
    ? <RACButton className={cls} onPress={onUpgrade} aria-label={lockedLabel(label, plan)}>{inner}</RACButton>
    : <div className={cls}>{inner}</div>;
}

/** The Settings panel's footer (Clear Feed Cache), pinned to the bottom of the list view. */
export const SidebarFooter = ({ children }: { children: ReactNode }) => <div className="sb-sidebar__footer">{children}</div>;
