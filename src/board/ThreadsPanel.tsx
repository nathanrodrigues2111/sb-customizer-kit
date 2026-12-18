// Library only: shows a Threads control the way the customizer does, in a drilled panel of the 375px sidebar
// (settings/SchemaForm DrilldownForm: header, section, the control's accordion row; open, the field without its label).
import type { ReactNode } from "react";
import { ControlRow, PanelHeader, PanelRow, Rows, Section, SidebarFrame } from "../base/Sidebar";

export interface PanelCellProps {
  /** The drilled panel ("Feed Layout") and the section ("Layout"). */
  panel?: string;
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

export function PanelCell({ panel = "Feed Layout", section = "Layout", label, value, icon, open, plan, toggle, children }: PanelCellProps) {
  return (
    <SidebarFrame>
      <PanelHeader back="Customize" title={panel} />
      <Section title={section}>
        <Rows defaultExpandedKeys={open ? ["row"] : []}>
          {plan || toggle ? <PanelRow label={label} icon={icon} plan={plan} borderless>{toggle}</PanelRow>
            : <ControlRow id="row" icon={icon} label={label} value={value} borderless>{children}</ControlRow>}
        </Rows>
      </Section>
    </SidebarFrame>
  );
}
