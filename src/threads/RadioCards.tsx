// Threads customizer radio cards (components/RadioImage: react-aria RadioGroup, one full-width card per option).
import { Label, Radio, RadioGroup, type RadioGroupProps } from "react-aria-components";
import { PlanBadge, SchemaIcon } from "./icons";

export interface RadioCard { id: string; label: string; description?: string; icon?: string; /** Plan pill: "Basic", "Plus". */ plan?: string; disabled?: boolean }

export interface ThRadioCardsProps extends Omit<RadioGroupProps, "children" | "className"> {
  label?: string;
  options: RadioCard[];
  /** Option shown with the hover look (a states board only). */
  forceHoverId?: string;
}

export function RadioCards({ label, options, forceHoverId, ...props }: ThRadioCardsProps) {
  return (
    <RadioGroup className="sb-th-field" {...props}>
      {label && <Label className="sb-th-label sb-th-label--muted">{label}</Label>}
      <div className="sb-th-cards">
        {options.map((o) => (
          <Radio key={o.id} value={o.id} isDisabled={o.disabled} className="sb-th-card" data-force={o.id === forceHoverId ? "hover" : undefined}
            aria-label={o.plan ? `${o.label}, requires ${o.plan}. Opens the upgrade dialog.` : undefined}>
            <span className="sb-th-card__dot" />
            {o.icon && <span className="sb-th-card__icon"><SchemaIcon name={o.icon} size={18} /></span>}
            <span className="sb-th-card__text">
              <span className="sb-th-card__label">{o.label}</span>
              {o.description && <span className="sb-th-card__desc">{o.description}</span>}
            </span>
            {o.plan && <PlanBadge plan={o.plan} />}
          </Radio>
        ))}
      </div>
    </RadioGroup>
  );
}
