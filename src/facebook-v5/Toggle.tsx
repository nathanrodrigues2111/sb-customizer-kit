// Facebook v5 x-control "toggle" (fw-v1 f0e5cc4 kernel/controls/Toggle.tsx): a boolean as a switch, the label after it,
// on a react-aria Switch. Locked: a Pro option in Free, disabled, with the PRO pill and the "Available in Pro" line.
import { useId } from "react";
import { Switch, type SwitchProps } from "react-aria-components";
import { labelClass, Lines, linesIds, Pro, Tip, type FieldProps } from "./Field";

export type ToggleProps = FieldProps & Omit<SwitchProps, "children" | "className">;

export function Toggle({ label, help, error, strong, locked, proUrl, tip, tipOpen, ...props }: ToggleProps) {
  const id = useId();
  return (
    <div className="sb-cz-control sb-cz-control--inline sb-cz-control--switch" data-locked={locked || undefined}>
      <div className="sb-cz-control__main">
        <Switch className="sb-cz-switch-row" isDisabled={locked || props.isDisabled}
          aria-describedby={linesIds(id, { help, error, locked, label })} {...props}>
          <span className="sb-cz-switch" aria-hidden="true" />
          <span className={labelClass(strong)}>{label}{locked && <Pro />}</span>
        </Switch>
        {tip && <Tip text={tip} label={label} isOpen={tipOpen} />}
      </div>
      <Lines id={id} help={help} error={error} locked={locked} proUrl={proUrl} label={label} />
    </div>
  );
}
