// The shared parts of a Facebook v5 x-control (fw-v1 f0e5cc4 kernel/controls/Field.tsx): the label with its PRO
// pill, the info tip, and the help, "Available in Pro" and error lines under the field.
import type { ReactNode } from "react";
import { Button, Label, Text, Tooltip, TooltipTrigger } from "react-aria-components";

export interface FieldProps {
  label: string;
  help?: string;
  error?: string;
  /** x-labelStrong: the label at weight 600. */
  strong?: boolean;
  /** A Pro option in Free: disabled, with the PRO pill and the "Available in Pro" link. */
  locked?: boolean;
  proUrl?: string;
  /** x-tooltip: an info icon beside the label. */
  tip?: string;
  /** Pins the tip open (a states board). */
  tipOpen?: boolean;
}

export const labelClass = (strong?: boolean) => strong ? "sb-cz-control__label sb-cz-control__label--strong" : "sb-cz-control__label";

export const Pro = () => <span className="sb-cz-pro">PRO</span>;

/** The info icon and its tooltip (sbf-infotip). */
export function Tip({ text, label, isOpen }: { text: string; label: string; isOpen?: boolean }) {
  return (
    <span className="sb-cz-tip">
      <TooltipTrigger delay={0} closeDelay={0} {...(isOpen && { isOpen: true })}>
        <Button className="sb-cz-tip__icon" aria-label={`About ${label}`}>
          <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M6.33 5h1.34V3.67H6.33V5ZM7 12.33A5.34 5.34 0 0 1 1.67 7 5.34 5.34 0 0 1 7 1.67 5.34 5.34 0 0 1 12.33 7 5.34 5.34 0 0 1 7 12.33ZM7 .33a6.67 6.67 0 1 0 0 13.34A6.67 6.67 0 0 0 7 .33Zm-.67 10h1.34v-4H6.33v4Z" /></svg>
        </Button>
        <Tooltip className="sb-cz-tip__bubble" placement="bottom" offset={10} crossOffset={0}>{text}</Tooltip>
      </TooltipTrigger>
    </span>
  );
}

/** The label (a RAC Label, so the field names itself), with the PRO pill and the tip. */
export function FieldLabel({ label, strong, locked, tip, tipOpen, elementType }: FieldProps & { elementType?: string }) {
  const l = <Label className={labelClass(strong)} elementType={elementType}>{label}{locked && <Pro />}</Label>;
  return tip ? <span className="sb-cz-control__head">{l}<Tip text={tip} label={label} isOpen={tipOpen} /></span> : l;
}

/** The lines under the field, in the source's order: Available in Pro, help, error. */
export function FieldHelp({ help, error, locked, proUrl = "#upgrade" }: FieldProps) {
  return <>
    {locked && <Text slot="description" elementType="p" className="sb-cz-control__help"><a href={proUrl}>Available in Pro</a></Text>}
    {help && <Text slot="description" elementType="p" className="sb-cz-control__help">{help}</Text>}
    {error && <Text slot="errorMessage" elementType="p" className="sb-cz-control__error">{error}</Text>}
  </>;
}

/** Plain lines for a control that is not a RAC field (a switch, a group): ids for aria-describedby. */
export function Lines({ id, help, error, locked, proUrl = "#upgrade" }: FieldProps & { id: string }): ReactNode {
  return <>
    {locked && <p id={`${id}-pro`} className="sb-cz-control__help"><a href={proUrl}>Available in Pro</a></p>}
    {help && <p id={`${id}-help`} className="sb-cz-control__help">{help}</p>}
    {error && <p id={`${id}-error`} className="sb-cz-control__error">{error}</p>}
  </>;
}
export const linesIds = (id: string, { help, error, locked }: FieldProps) =>
  [locked && `${id}-pro`, help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
