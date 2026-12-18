// Threads customizer multiselect (SchemaForm MultiSelect: react-aria CheckboxGroup, solid Checkbox rows).
import { Checkbox, CheckboxGroup, Text, type CheckboxGroupProps } from "react-aria-components";
import { Check } from "./icons";

export interface ThMultiselectProps extends Omit<CheckboxGroupProps, "children" | "className"> {
  label?: string;
  options: { id: string; label: string }[];
  error?: string;
}

export function Multiselect({ label, options, error, ...props }: ThMultiselectProps) {
  return (
    <CheckboxGroup className="sb-th-checks" aria-label={label} isInvalid={!!error || props.isInvalid} {...props}>
      {label && <span className="sb-th-label sb-th-label--block" aria-hidden="true">{label}</span>}
      <div className="sb-th-checks__list">
        {options.length === 0 && <p className="sb-th-empty">Nothing to choose from yet.</p>}
        {options.map((o) => (
          <Checkbox key={o.id} value={o.id} className="sb-th-check">
            <span className="sb-th-check__box"><Check size={14} /></span>
            {o.label}
          </Checkbox>
        ))}
      </div>
      {error && <Text slot="errorMessage" elementType="p" className="sb-th-error">{error}</Text>}
    </CheckboxGroup>
  );
}
