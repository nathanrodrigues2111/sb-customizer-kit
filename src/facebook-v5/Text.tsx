// Facebook v5 x-control "text" (fw-v1 f0e5cc4 kernel/controls/TextControl.tsx) on a react-aria TextField.
import { Input, TextField, type TextFieldProps } from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";

export type TextProps = FieldProps & Omit<TextFieldProps, "children" | "className"> & { placeholder?: string };

export function Text({ label, help, error, strong, locked, proUrl, tip, tipOpen, placeholder, ...props }: TextProps) {
  return (
    <TextField className="sb-cz-control" isInvalid={!!error || props.isInvalid} isDisabled={locked || props.isDisabled}
      data-locked={locked || undefined} {...props}>
      <div className="sb-cz-control__main">
        <FieldLabel label={label} strong={strong} locked={locked} tip={tip} tipOpen={tipOpen} />
        <Input className="sb-cz-input" placeholder={placeholder} />
      </div>
      <FieldHelp help={help} error={error} locked={locked} proUrl={proUrl} label={label} />
    </TextField>
  );
}
