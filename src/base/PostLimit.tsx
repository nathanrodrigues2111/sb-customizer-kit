// Base API Post Limit (Facebook v5 only: custom-facebook-feed-pro 7c63c53d5 customizer/components.tsx PostLimit):
// Automatic or Manual (a react-aria Select drawn as the kernel's native select), and in Manual a 36px number field
// (react-aria NumberField, 1 to 100) with its error line. Kernel sbf-* classes, styled by the Facebook v5 skin.
import { useState } from "react";
import { Button, Input, Label, ListBox, ListBoxItem, NumberField, Popover, Select, SelectValue, Text } from "react-aria-components";
import { InfoTip } from "./Filters";

export function PostLimit({ defaultManual = false, defaultValue, error, isOpen, forced }: { defaultManual?: boolean; defaultValue?: number; error?: string; isOpen?: boolean; forced?: "hover" | "focus" }) {
  const [mode, setMode] = useState(defaultManual ? "manual" : "auto");
  return <>
    <Select className="sbf-control" selectedKey={mode} onSelectionChange={(k) => setMode(String(k))} {...(isOpen && { isOpen: true, onOpenChange: () => {} })}>
      <div className="sbf-control__main">
        <span className="sbf-control__head"><Label className="sbf-control__label sbf-control__label--strong">API Post Limit</Label>
          <InfoTip label="API Post Limit" text="The number of posts retrieved from the Facebook API in each request. Automatic gets the right number for the feed; Manual sets it. With several sources, it is the number from each one." /></span>
        <Button className="sbf-select sbf-select--rac" data-force={forced}><SelectValue /></Button>
      </div>
      <Popover className="sbf-select__popover" offset={0} isNonModal={isOpen}>
        <ListBox className="sbf-select__list" {...(isOpen && { autoFocus: false })}>
          <ListBoxItem id="auto" className="sbf-select__item">Automatic</ListBoxItem>
          <ListBoxItem id="manual" className="sbf-select__item">Manual</ListBoxItem>
        </ListBox>
      </Popover>
    </Select>
    {mode === "manual" && (
      <NumberField className="sbf-control" aria-label="API Post Limit" minValue={1} maxValue={100} step={1} defaultValue={defaultValue} isInvalid={!!error} formatOptions={{ useGrouping: false }}>
        <div className="sbf-control__main"><Input className="sbf-input sbf-input--compact" placeholder="Enter API Post Limit" /></div>
        {error && <Text slot="errorMessage" elementType="p" className="sbf-control__error">{error}</Text>}
      </NumberField>
    )}
  </>;
}
