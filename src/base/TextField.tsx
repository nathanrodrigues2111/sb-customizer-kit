// Base text, number and textarea fields, both skins, on react-aria TextField (Threads components/TextInput; Facebook v5
// kernel TextControl) and NumberField (Facebook v5 kernel NumberControl: held to min and max, whole numbers).
import { Input, NumberField as RACNumberField, TextArea, TextField as RACTextField, type NumberFieldProps, type TextFieldProps } from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";
import { lockWrap } from "./Locked";

type Common = FieldProps & { onUpgrade?: () => void; placeholder?: string };

export interface TextProps extends Common, Omit<TextFieldProps, "children" | "className"> {
  /** A textarea of this many rows. */
  rows?: number;
}

export function Text({ label, help, error, strong, locked, plan, lockNote, proUrl, tip, tipOpen, onUpgrade, placeholder, rows, ...props }: TextProps) {
  return lockWrap(
    <RACTextField className="sb-field" isInvalid={!!error || props.isInvalid} isDisabled={locked || props.isDisabled} data-locked={locked || undefined} {...props}>
      <div className="sb-field__main">
        <FieldLabel label={label} strong={strong} locked={locked} plan={plan} tip={tip} tipOpen={tipOpen} />
        {rows ? <TextArea className="sb-field__input sb-field__input--area" rows={rows} placeholder={placeholder} /> : <Input className="sb-field__input" placeholder={placeholder} />}
      </div>
      <FieldHelp help={help} error={error} locked={locked} lockNote={lockNote} proUrl={proUrl} label={label} />
    </RACTextField>, locked, { plan, label, onUpgrade });
}

export interface NumberProps extends Common, Omit<NumberFieldProps, "children" | "className"> {
  /** Facebook v5 x-variant compact: the 36px field. */
  compact?: boolean;
}

export function Number({ label, help, error, strong, locked, plan, lockNote, proUrl, tip, tipOpen, onUpgrade, placeholder, compact, ...props }: NumberProps) {
  return lockWrap(
    <RACNumberField className="sb-field" isInvalid={!!error || props.isInvalid} isDisabled={locked || props.isDisabled} data-locked={locked || undefined}
      formatOptions={{ useGrouping: false, maximumFractionDigits: 0 }} {...props}>
      <div className="sb-field__main">
        <FieldLabel label={label} strong={strong} locked={locked} plan={plan} tip={tip} tipOpen={tipOpen} />
        <Input className={compact ? "sb-field__input sb-field__input--compact" : "sb-field__input"} placeholder={placeholder} />
      </div>
      <FieldHelp help={help} error={error} locked={locked} lockNote={lockNote} proUrl={proUrl} label={label} />
    </RACNumberField>, locked, { plan, label, onUpgrade });
}
