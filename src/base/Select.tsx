// Base select, both skins: a react-aria Select (trigger button, value, chevron, listbox popover). Threads: the kit's
// components/Select (40px, 2px corners, check on the picked row, plan pill on a locked option). Facebook v5: the kernel
// SelectControl's native-select look (the list is drawn the same way, the source has none).
import { Button, ListBox, ListBoxItem, Popover, Select as RACSelect, SelectValue, type Key, type SelectProps as RACSelectProps } from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";
import { lockWrap, PlanPill } from "./Locked";
import { Check, ChevronDown } from "./lucide";

export interface SelectOption { id: string; label: string; /** A plan-locked option's pill: "Plus". */ plan?: string }

export interface SelectProps extends FieldProps, Omit<RACSelectProps<SelectOption>, "children" | "className" | "items"> {
  options: SelectOption[];
  onUpgrade?: () => void;
  /** Library only: show this option hovered. */
  forceHoverId?: Key;
}

export function Select({ label, help, error, strong, locked, plan, lockNote, proUrl, tip, tipOpen, options, onUpgrade, forceHoverId, placeholder = "Select…", ...props }: SelectProps) {
  const pinned = props.isOpen === true; // a states board: no modal, no focus steal
  return lockWrap(
    <RACSelect className="sb-field sb-field--select" placeholder={placeholder} isInvalid={!!error || props.isInvalid}
      isDisabled={locked || props.isDisabled} data-locked={locked || undefined} {...props}>
      <div className="sb-field__main">
        <FieldLabel label={label} strong={strong} locked={locked} plan={plan} tip={tip} tipOpen={tipOpen} />
        <Button className="sb-select__trigger"><SelectValue className="sb-select__value" /><ChevronDown className="sb-select__icon" /></Button>
      </div>
      <FieldHelp help={help} error={error} locked={locked} lockNote={lockNote} proUrl={proUrl} label={label} />
      <Popover className="sb-select__popover" offset={0} isNonModal={pinned}>
        <ListBox className="sb-select__list" items={options} {...(pinned && { autoFocus: false })}>
          {(o) => (
            <ListBoxItem className="sb-select__item" textValue={o.plan ? `${o.label} (${o.plan})` : o.label}
              aria-label={o.plan ? `${o.label} (${o.plan} plan)` : undefined} data-force={o.id === forceHoverId ? "hover" : undefined}>
              {({ isSelected }) => <>
                <span className="sb-select__text">{o.label}</span>
                {o.plan && <PlanPill plan={o.plan} />}
                {isSelected && <Check className="sb-select__check" />}
              </>}
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </RACSelect>, locked, { plan, label, onUpgrade });
}
