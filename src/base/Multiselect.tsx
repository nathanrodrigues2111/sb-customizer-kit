// Base multiselect, both skins: a react-aria CheckboxGroup of Checkbox rows under the label. Threads: SchemaForm
// MultiSelect (solid 18px boxes, accent fill). Facebook v5: kernel MultiselectControl (wp-admin's 16px checkbox).
import { Checkbox, CheckboxGroup, type CheckboxGroupProps } from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";
import { lockWrap } from "./Locked";
import { Check } from "./lucide";

export interface MultiselectProps extends FieldProps, Omit<CheckboxGroupProps, "children" | "className"> {
  options: { id: string; label: string }[];
  /** The line shown when there is nothing to pick. */
  empty?: string;
  onUpgrade?: () => void;
  /** Library only: show one box hovered or focused. */
  forced?: [string, "hover" | "focus"];
}

export function Multiselect({ label, help, error, strong, locked, plan, lockNote, proUrl, tip, tipOpen, options, empty = "Nothing to choose from yet.", onUpgrade, forced, ...props }: MultiselectProps) {
  return lockWrap(
    <CheckboxGroup className="sb-field sb-field--group" isInvalid={!!error || props.isInvalid} isDisabled={locked || props.isDisabled} data-locked={locked || undefined} {...props}>
      <FieldLabel label={label} strong={strong} locked={locked} plan={plan} tip={tip} tipOpen={tipOpen} elementType="span" />
      <div className="sb-field__options">
        {options.length === 0 && <p className="sb-field__empty">{empty}</p>}
        {options.map((o) => (
          <Checkbox key={o.id} value={o.id} className="sb-checkbox" data-force={forced?.[0] === o.id ? forced[1] : undefined}>
            <span className="sb-checkbox__box" aria-hidden="true"><Check size={14} /></span>{o.label}
          </Checkbox>
        ))}
      </div>
      <FieldHelp help={help} error={error} locked={locked} lockNote={lockNote} proUrl={proUrl} label={label} />
    </CheckboxGroup>, locked, { plan, label, onUpgrade });
}
