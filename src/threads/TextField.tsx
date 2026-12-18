// Threads customizer text, number and textarea fields (components/TextInput: react-aria TextField).
import { Input, Label, Text, TextArea, TextField as RACTextField, type TextFieldProps } from "react-aria-components";

export interface ThTextFieldProps extends Omit<TextFieldProps, "children" | "className"> {
  label?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  /** A textarea of this many rows. */
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
}

export function TextField({ label, placeholder, hint, error, rows, min, max, step, ...props }: ThTextFieldProps) {
  return (
    <RACTextField className="sb-th-field" isInvalid={!!error || props.isInvalid} {...props}>
      {label && <Label className="sb-th-label">{label}</Label>}
      {rows ? <TextArea className="sb-th-input" rows={rows} placeholder={placeholder} />
        : <Input className="sb-th-input" placeholder={placeholder} min={min} max={max} step={step} />}
      {error ? <Text slot="errorMessage" elementType="p" className="sb-th-error">{error}</Text>
        : hint ? <Text slot="description" elementType="p" className="sb-th-hint">{hint}</Text> : null}
    </RACTextField>
  );
}
