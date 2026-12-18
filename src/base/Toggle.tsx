// Base toggle, both skins, on a react-aria Switch: the track, then the label. Threads (components/Toggle) lays the label
// and help first and the 36x20 track at the end; Facebook v5 (kernel Toggle) draws the 36x18 track before the label.
import { useId } from "react";
import { Switch, type SwitchProps } from "react-aria-components";
import { Lines, linesIds, Pill, Tip, labelClass, type FieldProps } from "./Field";
import { lockWrap } from "./Locked";

export interface ToggleProps extends Partial<FieldProps>, Omit<SwitchProps, "children" | "className"> {
  onUpgrade?: () => void;
}

export function Toggle({ label, help, error, strong, locked, plan, lockNote, proUrl, tip, tipOpen, onUpgrade, ...props }: ToggleProps) {
  const id = useId();
  const sw = (
    <Switch className="sb-toggle" isDisabled={locked || props.isDisabled} aria-describedby={label ? linesIds(id, { help, error, locked }) : undefined} {...props}>
      <span className="sb-toggle__track" aria-hidden="true" />
      {label && <span className={`${labelClass(strong)} sb-toggle__label`}>{label}{locked && <Pill plan={plan} />}</span>}
    </Switch>
  );
  if (!label) return sw;
  return lockWrap(
    <div className="sb-field sb-field--toggle" data-locked={locked || undefined}>
      <div className="sb-field__main">{sw}{tip && <Tip text={tip} label={label} isOpen={tipOpen} />}</div>
      <Lines id={id} help={help} error={error} locked={locked} lockNote={lockNote} proUrl={proUrl} label={label} />
    </div>, locked, { plan, label, onUpgrade });
}
