// Facebook v5 customizer select (x-control "select": fw-v1 f0e5cc4 kernel/controls/SelectControl.tsx in Field.tsx),
// on react-aria: the trigger keeps the native select's look, the list is the kit's (the source has none).
import { Button, Label, ListBox, ListBoxItem, Popover, Select as RACSelect, SelectValue, Text, type SelectProps } from "react-aria-components";

export interface SelectOption { id: string; label: string }

export interface CzSelectProps extends Omit<SelectProps<SelectOption>, "children" | "className" | "items"> {
  label: string;
  options: SelectOption[];
  help?: string;
  error?: string;
  /** x-labelStrong: the label at weight 600. */
  strong?: boolean;
  /** A Pro option in Free: disabled, with the PRO pill and the "Available in Pro" link. */
  locked?: boolean;
  proUrl?: string;
}

export function Select({ label, options, help, error, strong, locked, proUrl = "#upgrade", ...props }: CzSelectProps) {
  const pinned = props.isOpen === true; // a states board: no modal, no focus steal
  return (
    <RACSelect className="sb-cz-control" isInvalid={!!error || props.isInvalid} isDisabled={locked || props.isDisabled}
      data-locked={locked || undefined} {...props}>
      <div className="sb-cz-control__main">
        <Label className={strong ? "sb-cz-control__label sb-cz-control__label--strong" : "sb-cz-control__label"}>
          {label}{locked && <span className="sb-cz-pro">PRO</span>}
        </Label>
        <Button className="sb-cz-select"><SelectValue /></Button>
      </div>
      {locked && <Text slot="description" elementType="p" className="sb-cz-control__help"><a href={proUrl}>Available in Pro</a></Text>}
      {help && <Text slot="description" elementType="p" className="sb-cz-control__help">{help}</Text>}
      {error && <Text slot="errorMessage" elementType="p" className="sb-cz-control__error">{error}</Text>}
      <Popover className="sb-cz-popover" offset={0} isNonModal={pinned}>
        <ListBox className="sb-cz-listbox" items={options} {...(pinned && { autoFocus: false })}>
          {(o) => <ListBoxItem className="sb-cz-option" textValue={o.label}>{o.label}</ListBoxItem>}
        </ListBox>
      </Popover>
    </RACSelect>
  );
}
