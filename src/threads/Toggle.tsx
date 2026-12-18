// Threads customizer toggle (components/Toggle: react-aria Switch, 36x20 track, accent when on).
import { useId } from "react";
import { Switch, type SwitchProps } from "react-aria-components";

export interface ThToggleProps extends Omit<SwitchProps, "children" | "className"> {
  label?: string;
  description?: string;
}

export function Toggle({ label, description, ...props }: ThToggleProps) {
  const id = useId();
  const control = (
    <Switch className="sb-th-switchctl" {...(label ? { "aria-labelledby": `${id}-l`, ...(description && { "aria-describedby": `${id}-d` }) } : {})} {...props}>
      <span className="sb-th-switch" />
    </Switch>
  );
  if (!label) return control;
  return (
    <div className="sb-th-toggle">
      <span className="sb-th-toggle__text">
        <span id={`${id}-l`} className="sb-th-toggle__label">{label}</span>
        {description && <span id={`${id}-d`} className="sb-th-toggle__desc">{description}</span>}
      </span>
      {control}
    </div>
  );
}
