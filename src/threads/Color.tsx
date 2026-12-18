// Threads customizer colour (components/ColorInput): a pill trigger that opens presets, a native picker, a hex field
// and Reset. On react-aria DialogTrigger, Popover, Dialog, ColorSwatchPicker, ColorSwatch and ColorField.
import {
  Button, ColorField, ColorSwatch, ColorSwatchPicker, ColorSwatchPickerItem, Dialog, DialogTrigger, Input, Label, Popover,
  parseColor,
} from "react-aria-components";
import { useId } from "react";

const PRESETS = ["#141b38", "#3c434a", "#6b7280", "#ffffff", "#0068a0", "#0096cc", "#fe544f", "#e0592a", "#f0b100", "#009966"];
const isHex = (v: string) => /^#[0-9a-fA-F]{6}$/.test(v);

export interface ThColorProps {
  label?: string;
  /** Hex colour, or "" for unset (the trigger reads Default). */
  value: string;
  onChange?: (hex: string) => void;
  isDisabled?: boolean;
  /** Pinned open (a states board). */
  isOpen?: boolean;
  presets?: string[];
}

const Swatch = ({ hex }: { hex: string }) => isHex(hex) ? <ColorSwatch className="sb-th-swatch" color={hex} /> : <span className="sb-th-swatch sb-th-swatch--empty" />;

export function Color({ label, value, onChange, isDisabled, isOpen, presets = PRESETS }: ThColorProps) {
  const id = useId();
  const pinned = isOpen === true;
  return (
    <div className="sb-th-field">
      {label && <Label className="sb-th-label sb-th-label--block" htmlFor={id}>{label}</Label>}
      <DialogTrigger {...(pinned && { isOpen, onOpenChange: () => {} })}>
        <Button id={id} className="sb-th-color" isDisabled={isDisabled}>
          <Swatch hex={value} />
          <span className="sb-th-color__hex">{isHex(value) ? value : "Default"}</span>
        </Button>
        <Popover className="sb-th-popover sb-th-popover--color" placement="bottom start" offset={0} isNonModal={pinned}>
          <Dialog className="sb-th-colorpop" aria-label={label || "Pick a color"} {...(pinned && { autoFocus: false })}>
            <ColorSwatchPicker className="sb-th-colorpop__grid" value={isHex(value) ? value : "#0000"}
              onChange={(c) => onChange?.(c.toString("hex").toLowerCase())}>
              {presets.map((p) => (
                <ColorSwatchPickerItem key={p} color={p} className="sb-th-colorpop__preset"><ColorSwatch className="sb-th-swatch" /></ColorSwatchPickerItem>
              ))}
            </ColorSwatchPicker>
            <div className="sb-th-colorpop__row">
              <span className="sb-th-colorpop__native">
                <input type="color" aria-label="Custom color" value={isHex(value) ? value : "#ffffff"} onChange={(e) => onChange?.(e.target.value)} />
              </span>
              <ColorField className="sb-th-colorpop__field" aria-label="Hex" value={isHex(value) ? parseColor(value) : null}
                onChange={(c) => onChange?.(c ? c.toString("hex").toLowerCase() : "")}>
                <Input className="sb-th-colorpop__hex" placeholder="#000000" spellCheck={false} />
              </ColorField>
              <Button className="sb-th-colorpop__reset" onPress={() => onChange?.("")}>Reset</Button>
            </div>
          </Dialog>
        </Popover>
      </DialogTrigger>
    </div>
  );
}
