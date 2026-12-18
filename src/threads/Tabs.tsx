// Threads customizer Customize / Settings tabs (components/Tabs, underline + stretch): react-aria Tabs.
import type { ReactNode } from "react";
import { Tab, TabList, TabPanel, Tabs as RACTabs, type Key, type TabsProps } from "react-aria-components";

export interface ThTabsProps extends Omit<TabsProps, "children" | "className"> {
  tabs: { id: string; label: string; isDisabled?: boolean }[];
  /** Panel content per tab id; omit for the bar alone. */
  panels?: Record<string, ReactNode>;
  forceHoverId?: Key;
}

export function Tabs({ tabs, panels, forceHoverId, ...props }: ThTabsProps) {
  return (
    <RACTabs className="sb-th-tabset" {...props}>
      <TabList className="sb-th-tabs" aria-label="Panels" items={tabs}>
        {(t) => <Tab id={t.id} className="sb-th-tab" isDisabled={t.isDisabled} data-force={t.id === forceHoverId ? "hover" : undefined}>
          {({ isSelected }) => <>{t.label}{isSelected && <span className="sb-th-tab__line" aria-hidden="true" />}</>}
        </Tab>}
      </TabList>
      {panels && tabs.map((t) => <TabPanel key={t.id} id={t.id} className="sb-th-tabpanel">{panels[t.id]}</TabPanel>)}
    </RACTabs>
  );
}
