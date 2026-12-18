// Facebook v5 x-control "number" (fw-v1 f0e5cc4 kernel/controls/NumberControl.tsx) on a react-aria NumberField:
// held to min and max, whole numbers by default; "compact" is the 36px block-layout field.
import { Input, NumberField, type NumberFieldProps } from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";

export type NumberProps = FieldProps & Omit<NumberFieldProps, "children" | "className"> & { compact?: boolean };

export function Number({ label, help, error, strong, locked, proUrl, tip, tipOpen, compact, ...props }: NumberProps) {
  return (
    <NumberField className="sb-cz-control" isInvalid={!!error || props.isInvalid} isDisabled={locked || props.isDisabled}
      data-locked={locked || undefined} formatOptions={{ useGrouping: false, maximumFractionDigits: 0 }} {...props}>
      <div className="sb-cz-control__main">
        <FieldLabel label={label} strong={strong} locked={locked} tip={tip} tipOpen={tipOpen} />
        <Input className={compact ? "sb-cz-input sb-cz-input--compact" : "sb-cz-input"} />
      </div>
      <FieldHelp help={help} error={error} locked={locked} proUrl={proUrl} label={label} />
    </NumberField>
  );
}
