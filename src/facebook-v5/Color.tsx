// Facebook v5 x-control "color" (fw-v1 f0e5cc4 kernel/controls/ColorControl.tsx): a hex field with the colour's
// swatch at its right end, on a react-aria ColorField. The swatch opens a react-aria picker (ColorArea and a hue
// ColorSlider) where the source opens the browser's. Empty is allowed when `allowsEmpty` (a colour that inherits).
import { useState } from "react";
import {
  Button, ColorArea, ColorField, ColorSlider, ColorSwatch, ColorThumb, Dialog, DialogTrigger, Input, Popover, SliderTrack,
  parseColor, type Color as RACColor,
} from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";

export interface ColorProps extends FieldProps {
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  allowsEmpty?: boolean;
  isDisabled?: boolean;
  /** Pins the picker open (a states board). */
  isOpen?: boolean;
}

const hex = (c: RACColor | null) => (c ? c.toString("hex").toLowerCase() : "");

export function Color({ label, help, error, strong, locked, proUrl, tip, tipOpen, value, defaultValue = "", onChange, allowsEmpty, isDisabled, isOpen }: ColorProps) {
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const set = (v: string) => { setOwn(v); onChange?.(v); };
  const color = parseColor(current || "#ffffff").toFormat("hsb");
  const off = locked || isDisabled;
  const Box = isOpen ? "div" : Dialog; // a pinned board's picker: no dialog, so nothing takes focus on load
  return (
    <ColorField className="sb-cz-control" value={current || null} onChange={(c) => (c || allowsEmpty) && set(hex(c))}
      isInvalid={!!error} isDisabled={off} data-locked={locked || undefined} aria-label={label}>
      <div className="sb-cz-control__main">
        <FieldLabel label={label} strong={strong} locked={locked} tip={tip} tipOpen={tipOpen} />
        <span className="sb-cz-color">
          <Input className="sb-cz-input" placeholder={allowsEmpty ? "Default" : undefined} spellCheck={false} autoComplete="off" />
          <DialogTrigger {...(isOpen && { isOpen: true })}>
            <Button className="sb-cz-color__swatch" aria-label={`${label}: pick a color`} isDisabled={off}>
              <ColorSwatch className="sb-cz-color__chip" color={color} />
            </Button>
            <Popover className="sb-cz-colorpop" placement="bottom end" offset={4} isNonModal={isOpen}>
              <Box className="sb-cz-colorpop__dialog" aria-label={`${label}: pick a color`}>
                <ColorArea className="sb-cz-colorarea" value={color} onChange={(c) => set(hex(c))} xChannel="saturation" yChannel="brightness">
                  <ColorThumb className="sb-cz-colorthumb" />
                </ColorArea>
                <ColorSlider className="sb-cz-hueslider" channel="hue" value={color} onChange={(c) => set(hex(c))} aria-label="Hue">
                  <SliderTrack className="sb-cz-hueslider__track"><ColorThumb className="sb-cz-colorthumb" /></SliderTrack>
                </ColorSlider>
              </Box>
            </Popover>
          </DialogTrigger>
        </span>
      </div>
      <FieldHelp help={help} error={error} locked={locked} proUrl={proUrl} label={label} />
    </ColorField>
  );
}
