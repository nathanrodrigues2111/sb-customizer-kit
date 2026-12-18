// Library only: shows a Threads control the way the customizer does, in a drilled panel of the 375px sidebar
// (settings/SchemaForm DrilldownForm: header, section, the control's accordion row; open, the field without its label).
import { useState, type ReactNode } from "react";
import { ControlRow, PanelHeader, PanelList, PanelRow, Rows, Section, SidebarFrame, type PanelTab } from "../base/Sidebar";

export interface PanelCellProps {
  /** The drilled panel ("Feed Layout"), the list it came from ("Customize" or "Settings"), the section ("Layout"). */
  panel?: string;
  back?: string;
  /** The panel's description under its title (Sources). */
  description?: string;
  section?: string;
  label: string;
  /** The closed row's summary ("List", "12", "16px", a swatch). */
  value?: ReactNode;
  icon?: string;
  open?: boolean;
  /** A gated control: the locked row with its plan pill. */
  plan?: string;
  /** A toggle: the switch row. */
  toggle?: ReactNode;
  children?: ReactNode;
}

export function PanelCell({ panel = "Feed Layout", back = "Customize", description, section = "Layout", label, value, icon, open, plan, toggle, children }: PanelCellProps) {
  return (
    <SidebarFrame>
      <PanelHeader back={back} title={panel} description={description} />
      <Section title={section}>
        <Rows defaultExpandedKeys={open ? ["row"] : []}>
          {plan || toggle ? <PanelRow label={label} icon={icon} plan={plan} borderless>{toggle}</PanelRow>
            : <ControlRow id="row" icon={icon} label={label} value={value} borderless>{children}</ControlRow>}
        </Rows>
      </Section>
    </SidebarFrame>
  );
}

/**
 * The drilldown's slide (settings/SchemaForm.jsx drillVariants): a row pushes its panel in from the right while the list
 * leaves to the left, Back pops the other way. Each panel holds `panels[id]` under its header.
 */
export function Drill({ tabs, back, panels = {} }: { tabs: PanelTab[]; back: string; panels?: Record<string, ReactNode> }) {
  const [nav, setNav] = useState<{ cur: string | null; prev?: string | null; dir?: "fwd" | "back"; n: number }>({ cur: null, n: 0 });
  const go = (cur: string | null, dir: "fwd" | "back") => setNav((s) => ({ cur, prev: s.cur, dir, n: s.n + 1 }));
  const pane = (id: string | null) => id === null
    ? <PanelList tabs={tabs} onOpen={(id) => go(id, "fwd")} />
    : <div role="tabpanel"><PanelHeader back={back} title={tabs.find((x) => x.id === id)!.label} onBack={() => go(null, "back")} />{panels[id]}</div>;
  return (
    <div className="sb-drill">
      {nav.dir && <div key={`out${nav.n}`} className={`sb-drill__pane is-out-${nav.dir}`} aria-hidden="true" inert
        onAnimationEnd={() => setNav((s) => (s.n === nav.n ? { ...s, dir: undefined } : s))}>{pane(nav.prev ?? null)}</div>}
      <div key={`in${nav.n}`} className={`sb-drill__pane${nav.dir ? ` is-in-${nav.dir}` : ""}`}>{pane(nav.cur)}</div>
    </div>
  );
}
