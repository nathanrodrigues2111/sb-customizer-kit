// Base radio cards, both skins: a react-aria RadioGroup, one card per option (ring, icon, label, description, plan pill).
// Threads: components/RadioImage (separate 6px cards). Facebook v5: kernel RadioCardsControl (stacked 46px rows). An
// option with `plan` is locked: its pick calls onLockedPick (the upgrade dialog) instead of changing the value.
import { useState, type ReactNode } from "react";
import { Radio, RadioGroup, type RadioGroupProps } from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";
import { lockWrap, PlanPill } from "./Locked";

export interface RadioCard { id: string; label: string; description?: string; icon?: ReactNode; plan?: string; disabled?: boolean }

export interface RadioCardsProps extends FieldProps, Omit<RadioGroupProps, "children" | "className"> {
  options: RadioCard[];
  onLockedPick?: (id: string) => void;
  onUpgrade?: () => void;
  /** Library only: show one card hovered or focused. */
  forced?: [string, "hover" | "focus"];
}

export function RadioCards({ label, help, error, strong, locked, plan, lockNote, proUrl, tip, tipOpen, options, onLockedPick, onUpgrade, forced, value, defaultValue, onChange, ...props }: RadioCardsProps) {
  const [own, setOwn] = useState(defaultValue ?? null);
  const current = value !== undefined ? value : own;
  const pick = (v: string) => {
    if (options.find((o) => o.id === v)?.plan) return onLockedPick?.(v);
    setOwn(v); onChange?.(v);
  };
  return lockWrap(
    <RadioGroup className="sb-field sb-cards" value={current} onChange={pick} isInvalid={!!error || props.isInvalid}
      isDisabled={locked || props.isDisabled} data-locked={locked || undefined} {...props}>
      <div className="sb-field__main">
        <FieldLabel label={label} strong={strong} locked={locked} plan={plan} tip={tip} tipOpen={tipOpen} />
        <div className="sb-cards__list">
          {options.map((o) => (
            <Radio key={o.id} value={o.id} isDisabled={o.disabled} className="sb-radiocard" data-locked={o.plan ? true : undefined}
              data-force={forced?.[0] === o.id ? forced[1] : undefined}
              aria-label={o.plan ? `${o.label}, requires ${o.plan}. Opens the upgrade dialog.` : undefined}>
              <span className="sb-radiocard__dot" />
              {o.icon && <span className="sb-radiocard__icon">{o.icon}</span>}
              <span className="sb-radiocard__text">
                <span className="sb-radiocard__label">{o.label}</span>
                {o.description && <span className="sb-radiocard__desc">{o.description}</span>}
              </span>
              {o.plan && <PlanPill plan={o.plan} />}
            </Radio>
          ))}
        </div>
      </div>
      <FieldHelp help={help} error={error} locked={locked} lockNote={lockNote} proUrl={proUrl} label={label} />
    </RadioGroup>, locked, { plan, label, onUpgrade });
}
