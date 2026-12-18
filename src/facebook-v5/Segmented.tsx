// Facebook v5 x-control "segmented" and "radio-cards" (fw-v1 f0e5cc4 kernel/controls/SegmentedControl.tsx,
// RadioCardsControl.tsx): stacked 46px radio rows on a react-aria RadioGroup. A segmented row draws the ring, or
// the half-moon for "auto"; a card row draws the ring and the option's icon. A `lockedValues` option (Free's
// Carousel) shows dimmed with the PRO pill, and a pick calls `onLockedPick` (the upsell) instead of changing.
import { useState, type ReactNode } from "react";
import { Label, Radio, RadioGroup, type RadioGroupProps } from "react-aria-components";
import { FieldHelp, labelClass, Pro, type FieldProps } from "./Field";

export interface SegmentOption { id: string; label: string; icon?: ReactNode }

export interface SegmentedProps extends FieldProps, Omit<RadioGroupProps, "children" | "className"> {
  options: SegmentOption[];
  lockedValues?: string[];
  onLockedPick?: (id: string) => void;
  /** Library only: show one row hovered or focused. */
  forced?: [string, "hover" | "focus"];
}

const AutoIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 1.3v10.4a5.2 5.2 0 0 1 0-10.4Z" /></svg>
);

function Rows({ cards, label, help, error, strong, locked, proUrl, options, lockedValues = [], onLockedPick, forced, value, defaultValue, onChange, ...props }: SegmentedProps & { cards?: boolean }) {
  const [own, setOwn] = useState(defaultValue ?? null);
  const current = value !== undefined ? value : own;
  const pick = (v: string) => {
    if (lockedValues.includes(v)) return onLockedPick?.(v);
    setOwn(v); onChange?.(v);
  };
  return (
    <RadioGroup className="sb-cz-control" value={current} onChange={pick} isInvalid={!!error} isDisabled={locked || props.isDisabled}
      data-locked={locked || undefined} {...props}>
      <div className="sb-cz-control__main">
        <Label className={labelClass(strong)}>{label}{locked && <Pro />}</Label>
        <div className={cards ? "sb-cz-segmented sb-cz-segmented--cards" : "sb-cz-segmented"}>
          {options.map((o) => {
            const dim = lockedValues.includes(o.id);
            return (
              <Radio key={o.id} value={o.id} className="sb-cz-segmented__item" data-force={forced?.[0] === o.id ? forced[1] : undefined}>
                {cards || o.id !== "auto" ? <span className="sb-cz-segmented__deco" /> : <span className="sb-cz-segmented__icon"><AutoIcon /></span>}
                {cards && o.icon && <span className="sb-cz-segmented__icon">{o.icon}</span>}
                {dim ? <span className="sb-cz-segmented__card-label"><span className="sb-cz-segmented__dim">{o.label}</span><Pro /></span> : o.label}
              </Radio>
            );
          })}
        </div>
      </div>
      <FieldHelp help={help} error={error} locked={locked} proUrl={proUrl} label={label} />
    </RadioGroup>
  );
}

export const Segmented = (props: SegmentedProps) => <Rows {...props} />;
export const RadioCards = (props: SegmentedProps) => <Rows {...props} cards />;
