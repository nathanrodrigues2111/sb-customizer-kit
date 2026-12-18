// Base colour, both skins, on react-aria ColorField with a DialogTrigger popover. Threads (components/ColorInput): the
// swatch button is the gray pill with the hex, and its popover holds `presets`, a native picker, a hex field and Reset;
// the skin hides the field's own input. Facebook v5 (kernel ColorControl): the hex input with the swatch at its end,
// and with `picker` the popover holds a ColorArea and a hue slider.
import { useState } from "react";
import {
  Button, ColorArea, ColorField, ColorSlider, ColorSwatch, ColorSwatchPicker, ColorSwatchPickerItem, ColorThumb, Dialog,
  DialogTrigger, Input, Popover, SliderTrack, parseColor, type Color as RACColor,
} from "react-aria-components";
import { FieldHelp, FieldLabel, type FieldProps } from "./Field";
import { lockWrap } from "./Locked";

export interface ColorProps extends FieldProps {
  /** Hex, or "" for unset (inherits; reads Default). */
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  isDisabled?: boolean;
  /** Pins the popover open (a states board). */
  isOpen?: boolean;
  /** Preset swatches in the popover, with a native picker, a hex field and Reset (Threads). */
  presets?: string[];
  /** A saturation area and a hue slider in the popover (Facebook v5). */
  picker?: boolean;
  onUpgrade?: () => void;
}

const isHex = (v: string) => /^#[0-9a-fA-F]{6}$/.test(v);
const hex = (c: RACColor | null) => (c ? c.toString("hex").toLowerCase() : "");

export function Color({ label, help, error, strong, locked, plan, lockNote, proUrl, tip, tipOpen, value, defaultValue = "", onChange, isDisabled, isOpen, presets, picker, onUpgrade }: ColorProps) {
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const set = (v: string) => { setOwn(v); onChange?.(v); };
  const hsb = parseColor(isHex(current) ? current : "#ffffff").toFormat("hsb");
  const off = locked || isDisabled;
  const Box = isOpen ? "div" : Dialog; // pinned: no dialog, so nothing takes focus on load
  return lockWrap(
    <ColorField className="sb-field sb-color" value={isHex(current) ? current : null} onChange={(c) => set(hex(c))}
      isInvalid={!!error} isDisabled={off} data-locked={locked || undefined}>
      <div className="sb-field__main">
        <FieldLabel label={label} strong={strong} locked={locked} plan={plan} tip={tip} tipOpen={tipOpen} />
        <span className="sb-color__box">
          <Input className="sb-field__input sb-color__input" placeholder="Default" spellCheck={false} autoComplete="off" />
          <DialogTrigger {...(isOpen && { isOpen: true })}>
            <Button className="sb-color__swatch" aria-label={`${label}: pick a color`} isDisabled={off}>
              {isHex(current) ? <ColorSwatch className="sb-color__chip" color={current} /> : <span className="sb-color__chip sb-color__chip--empty" />}
              <span className="sb-color__text">{isHex(current) ? current : "Default"}</span>
            </Button>
            <Popover className="sb-color__popover" placement={presets ? "bottom start" : "bottom end"} offset={presets ? 0 : 4} isNonModal={isOpen}>
              <Box className="sb-color__dialog" aria-label={`${label}: pick a color`}>
                {presets && (
                  <ColorSwatchPicker className="sb-color__presets" value={isHex(current) ? current : "#0000"} onChange={(c) => set(hex(c))}>
                    {presets.map((p) => <ColorSwatchPickerItem key={p} color={p} className="sb-color__preset"><ColorSwatch className="sb-color__chip" /></ColorSwatchPickerItem>)}
                  </ColorSwatchPicker>
                )}
                {picker && <>
                  <ColorArea className="sb-color__area" value={hsb} onChange={(c) => set(hex(c))} xChannel="saturation" yChannel="brightness">
                    <ColorThumb className="sb-color__thumb" />
                  </ColorArea>
                  <ColorSlider className="sb-color__hue" channel="hue" value={hsb} onChange={(c) => set(hex(c))} aria-label="Hue">
                    <SliderTrack className="sb-color__huetrack"><ColorThumb className="sb-color__thumb" /></SliderTrack>
                  </ColorSlider>
                </>}
                {presets && (
                  <div className="sb-color__row">
                    <span className="sb-color__native">
                      <input type="color" aria-label="Custom color" value={isHex(current) ? current : "#ffffff"} onChange={(e) => set(e.target.value)} />
                    </span>
                    <ColorField className="sb-color__hexfield" aria-label="Hex" value={isHex(current) ? current : null} onChange={(c) => set(hex(c))}>
                      <Input className="sb-color__hex" placeholder="#000000" spellCheck={false} />
                    </ColorField>
                    <Button className="sb-color__reset" onPress={() => set("")}>Reset</Button>
                  </div>
                )}
              </Box>
            </Popover>
          </DialogTrigger>
        </span>
      </div>
      <FieldHelp help={help} error={error} locked={locked} lockNote={lockNote} proUrl={proUrl} label={label} />
    </ColorField>, locked, { plan, label, onUpgrade });
}

/** The ten presets of the Threads kit's ColorInput. */
export const THREADS_PRESETS = ["#141b38", "#3c434a", "#6b7280", "#ffffff", "#0068a0", "#0096cc", "#fe544f", "#e0592a", "#f0b100", "#009966"];
