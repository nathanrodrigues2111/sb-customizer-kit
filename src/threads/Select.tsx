// Threads customizer Select (the kit's react-aria Select, sb-framework 4eab05e components/Select.jsx).
import { Button, Label, ListBox, ListBoxItem, Popover, Select as RACSelect, SelectValue, Text, type Key, type SelectProps } from "react-aria-components";
import { Check, ChevronDown, PlanBadge } from "./icons";

export interface SelectOption { id: string; label: string; /** Plan pill on a locked option: "Plus", "Elite". */ plan?: string }

export interface ThSelectProps extends Omit<SelectProps<SelectOption>, "children" | "className" | "items"> {
  label: string;
  options: SelectOption[];
  hint?: string;
  error?: string;
  /** Option shown with the hover look (a states board only). */
  forceHoverId?: Key;
}

export function Select({ label, options, hint, error, forceHoverId, placeholder = "Select…", ...props }: ThSelectProps) {
  // Pinned open (a states board): no modal, no focus steal, so the page never scrolls to it.
  const pinned = props.isOpen === true;
  return (
    <RACSelect className="sb-th-field" placeholder={placeholder} isInvalid={!!error || props.isInvalid} {...props}>
      <Label className="sb-th-label">{label}</Label>
      <Button className="sb-th-select">
        <SelectValue />
        <ChevronDown />
      </Button>
      {error ? <Text slot="errorMessage" elementType="p" className="sb-th-error">{error}</Text>
        : hint ? <Text slot="description" elementType="p" className="sb-th-hint">{hint}</Text> : null}
      <Popover className="sb-th-popover" offset={0} isNonModal={pinned}>
        <ListBox className="sb-th-listbox" items={options} {...(pinned && { autoFocus: false })}>
          {(o) => (
            <ListBoxItem className="sb-th-option" textValue={o.plan ? `${o.label} (${o.plan})` : o.label}
              aria-label={o.plan ? `${o.label} (${o.plan} plan)` : undefined} data-force={o.id === forceHoverId ? "hover" : undefined}>
              {({ isSelected }) => (
                <>
                  <span>{o.label}</span>
                  {o.plan && <PlanBadge plan={o.plan} />}
                  {isSelected && <Check />}
                </>
              )}
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </RACSelect>
  );
}
