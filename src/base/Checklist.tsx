// Base control, from the Facebook v5 x-control "checklist" (fw-v1 f0e5cc4 kernel/controls/ChecklistControl.tsx): one boolean per 40px row
// under an optional heading, on a react-aria CheckboxGroup (the value is the keys that are on). A locked row (a Pro
// key in Free) is dimmed with the PRO pill, and the group gets the "Available in Pro" line.
import { Checkbox, CheckboxGroup, type CheckboxGroupProps } from "react-aria-components";
import { Pill } from "./Field";

export interface ChecklistRow { id: string; label: string; locked?: boolean }

export interface ChecklistProps extends Omit<CheckboxGroupProps, "children" | "className"> {
  /** x-checklist: the heading over the rows ("Elements"). */
  heading?: string;
  label: string;
  rows: ChecklistRow[];
  /** x-variant "muted": checked rows keep the grey label (Posts). */
  muted?: boolean;
  proUrl?: string;
  /** The pill text, "PRO" by default. */
  plan?: string;
  /** Library only: show one row hovered or its box focused. */
  forced?: [string, "hover" | "focus"];
}

export function Checklist({ heading, label, rows, muted, proUrl = "#upgrade", plan, forced, ...props }: ChecklistProps) {
  const locked = rows.some((r) => r.locked);
  return (
    <CheckboxGroup className={muted ? "sb-field sb-checklist sb-checklist--muted" : "sb-field sb-checklist"}
      aria-label={heading ? undefined : label} {...props}>
      {heading && <p className="sb-checklist__heading" slot="label">{heading}</p>}
      {rows.map((r) => (
        <Checkbox key={r.id} value={r.id} className="sb-checklist__row" isDisabled={r.locked} data-locked={r.locked || undefined}
          data-force={forced?.[0] === r.id ? forced[1] : undefined}>
          <span className="sb-checklist__box" aria-hidden="true" />
          <span className="sb-checklist__label">{r.label}{r.locked && <Pill plan={plan} />}</span>
        </Checkbox>
      ))}
      {locked && <p className="sb-field__help"><a href={proUrl}>Available in Pro</a></p>}
    </CheckboxGroup>
  );
}
