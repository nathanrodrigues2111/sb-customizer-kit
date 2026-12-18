// The shared shell of a customizer control, for both skins: the label (a RAC Label, with the plan pill), an
// optional info tip, and the lines under the field: the plan line, help, error. Classes are neutral (sb-field*);
// each plugin's look is its skin (styles/skins/<plugin>/field.css, scoped by [data-skin]).
import type { ReactNode } from "react";
import { Button, ButtonContext, Label, Text, Tooltip, TooltipTrigger } from "react-aria-components";

export interface FieldProps {
  label: string;
  help?: ReactNode;
  error?: string;
  /** The label at weight 600 (Facebook x-labelStrong). */
  strong?: boolean;
  /** A plan-locked option: disabled, with the plan pill and the plan line. */
  locked?: boolean;
  /** The pill's text: "PRO" by default; Threads names the plan ("Plus"). */
  plan?: string;
  /** The plan line's link, "Available in Pro" by default. */
  lockNote?: ReactNode;
  proUrl?: string;
  /** An info icon beside the label. */
  tip?: string;
  /** Pins the tip open (a states board). */
  tipOpen?: boolean;
}

export const labelClass = (strong?: boolean) => strong ? "sb-field__label sb-field__label--strong" : "sb-field__label";

export const Pill = ({ plan = "PRO" }: { plan?: string }) => <span className="sb-pill">{plan}</span>;

/** The info icon and its tooltip. */
export function Tip({ text, label, isOpen }: { text: ReactNode; label: string; isOpen?: boolean }) {
  return (
    <span className="sb-infotip">
      {/* inside a Select or a field, the tip is its own button, not the field's trigger */}
      <ButtonContext.Provider value={null}><TooltipTrigger delay={0} closeDelay={0} {...(isOpen && { isOpen: true })}>
        <Button className="sb-infotip__icon" aria-label={`About ${label}`}>
          <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M6.33 5h1.34V3.67H6.33V5ZM7 12.33A5.34 5.34 0 0 1 1.67 7 5.34 5.34 0 0 1 7 1.67 5.34 5.34 0 0 1 12.33 7 5.34 5.34 0 0 1 7 12.33ZM7 .33a6.67 6.67 0 1 0 0 13.34A6.67 6.67 0 0 0 7 .33Zm-.67 10h1.34v-4H6.33v4Z" /></svg>
        </Button>
        {/* Facebook v5's tip (controls.css .sbf-infotip__tip) is absolute under the icon and never flips */}
        <Tooltip className="sb-infotip__bubble" placement="bottom" offset={10} shouldFlip={document.body.dataset.skin !== "facebook-v5"}>{text}</Tooltip>
      </TooltipTrigger></ButtonContext.Provider>
    </span>
  );
}

/** The label with its pill and tip. */
export function FieldLabel({ label, strong, locked, plan, tip, tipOpen, elementType }: FieldProps & { elementType?: string }) {
  const l = <Label className={labelClass(strong)} elementType={elementType}>{label}{locked && <Pill plan={plan} />}</Label>;
  return tip ? <span className="sb-field__head">{l}<Tip text={tip} label={label} isOpen={tipOpen} /></span> : l;
}

/** The lines under a RAC field (description and errorMessage slots). */
export function FieldHelp({ help, error, locked, lockNote, proUrl = "#upgrade" }: FieldProps) {
  return <>
    {locked && <Text slot="description" elementType="p" className="sb-field__help">{lockNote ?? <a href={proUrl}>Available in Pro</a>}</Text>}
    {help && <Text slot="description" elementType="p" className="sb-field__help">{help}</Text>}
    {error && <Text slot="errorMessage" elementType="p" className="sb-field__error">{error}</Text>}
  </>;
}

/** The same lines for a control that is not a RAC field, with ids for aria-describedby (`linesIds`). */
export function Lines({ id, help, error, locked, lockNote, proUrl = "#upgrade" }: FieldProps & { id: string }) {
  return <>
    {locked && <p id={`${id}-pro`} className="sb-field__help">{lockNote ?? <a href={proUrl}>Available in Pro</a>}</p>}
    {help && <p id={`${id}-help`} className="sb-field__help">{help}</p>}
    {error && <p id={`${id}-error`} className="sb-field__error">{error}</p>}
  </>;
}
export const linesIds = (id: string, { help, error, locked }: Partial<FieldProps>) =>
  [locked && `${id}-pro`, help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
