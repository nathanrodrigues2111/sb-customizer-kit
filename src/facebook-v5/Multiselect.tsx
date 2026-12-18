// Facebook v5 x-control "multiselect" (fw-v1 f0e5cc4 kernel/controls/MultiselectControl.tsx): an array of enum values
// as a group of checkboxes under the label, on a react-aria CheckboxGroup. The box is drawn as wp-admin draws a
// checkbox (forms.css), which is what the source shows in the customizer.
import { Checkbox, CheckboxGroup, type CheckboxGroupProps } from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";

export interface MultiselectProps extends FieldProps, Omit<CheckboxGroupProps, "children" | "className"> {
  options: { id: string; label: string }[];
  /** Library only: show one box focused. */
  forced?: [string, "focus"];
}

export function Multiselect({ label, help, error, strong, locked, proUrl, tip, tipOpen, options, forced, ...props }: MultiselectProps) {
  return (
    <CheckboxGroup className="sb-cz-control sb-cz-control--group" isInvalid={!!error} isDisabled={locked || props.isDisabled}
      data-locked={locked || undefined} {...props}>
      <FieldLabel label={label} strong={strong} locked={locked} tip={tip} tipOpen={tipOpen} elementType="span" />
      {options.map((o) => (
        <Checkbox key={o.id} value={o.id} className="sb-cz-check" data-force={forced?.[0] === o.id ? forced[1] : undefined}>
          <span className="sb-cz-check__box" aria-hidden="true" />{o.label}
        </Checkbox>
      ))}
      <FieldHelp help={help} error={error} locked={locked} proUrl={proUrl} label={label} />
    </CheckboxGroup>
  );
}
