// Base device pair (Facebook v5 x-control "device-pair", fw-v1 f0e5cc4 kernel/controls/DevicePairControl.tsx): a
// heading, then a Desktop and a Mobile row, each its device icon and a base Number or (x-variant "select") Select
// whose label sits beside the field at half width.
import { useId, type ReactNode } from "react";
import { labelClass, Lines, type FieldProps } from "./Field";
import { Number, type NumberProps } from "./TextField";
import { Select, type SelectOption } from "./Select";
import { icons } from "./icons";

export interface DeviceValue { value: number; locked?: boolean; error?: string }

export interface DevicePairProps extends Pick<FieldProps, "label" | "strong" | "help" | "error"> {
  desktop: DeviceValue;
  mobile?: DeviceValue;
  /** x-variant "select": a select of whole numbers from min to max in place of the number field. */
  select?: boolean;
  minValue?: number;
  maxValue?: number;
  onChange?: (device: "desktop" | "mobile", value: number) => void;
  /** Library only: forwarded to the desktop field (a states board's forced look). */
  desktopProps?: Partial<NumberProps>;
}

export function DevicePair({ label, strong, help, error, desktop, mobile, select, minValue, maxValue, onChange, desktopProps }: DevicePairProps) {
  const id = useId();
  const choices: SelectOption[] = select && minValue !== undefined && maxValue !== undefined
    ? Array.from({ length: maxValue - minValue + 1 }, (_, i) => ({ id: String(minValue + i), label: String(minValue + i) })) : [];
  const row = (device: "desktop" | "mobile", name: string, v: DeviceValue, extra?: Partial<NumberProps>): ReactNode => (
    <div className="sb-device" data-device={device}>
      <span className="sb-device__icon">{icons[device]}</span>
      {select
        ? <Select label={name} options={choices} defaultSelectedKey={String(v.value)} locked={v.locked} error={v.error}
            onSelectionChange={(k) => onChange?.(device, globalThis.Number(k))} />
        : <Number label={name} defaultValue={v.value} minValue={minValue} maxValue={maxValue} locked={v.locked} error={v.error}
            onChange={(n) => onChange?.(device, n)} {...extra} />}
    </div>
  );
  return (
    <div className="sb-field sb-pair" role="group" aria-label={label}>
      <p className={labelClass(strong)}>{label}</p>
      {row("desktop", "Desktop", desktop, desktopProps)}
      {mobile && row("mobile", "Mobile", mobile)}
      <Lines id={id} help={help} error={error} label={label} />
    </div>
  );
}
