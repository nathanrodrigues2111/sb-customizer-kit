// Base range (Threads components/RangeSlider) on a react-aria Slider: label and value chip, then the bar filled to the value.
import { Label, Slider, SliderOutput, SliderThumb, SliderTrack, type SliderProps } from "react-aria-components";
import { lockWrap } from "./Locked";

export interface RangeProps extends Omit<SliderProps<number>, "children" | "className"> {
  label?: string;
  suffix?: string;
  locked?: boolean;
  plan?: string;
  onUpgrade?: () => void;
}

export function Range({ label, suffix = "", locked, plan, onUpgrade, minValue = 0, maxValue = 100, ...props }: RangeProps) {
  return lockWrap(
    <Slider className="sb-range" minValue={minValue} maxValue={maxValue} isDisabled={locked || props.isDisabled} {...props}>
      <div className="sb-range__head">
        {label ? <Label className="sb-field__label">{label}</Label> : <span />}
        <SliderOutput className="sb-range__value">{({ state }) => `${state.getThumbValue(0)}${suffix}`}</SliderOutput>
      </div>
      <SliderTrack className="sb-range__track">
        {({ state }) => <>
          <span className="sb-range__bar" style={{ "--p": `${state.getThumbPercent(0) * 100}%` } as React.CSSProperties} />
          <SliderThumb className="sb-range__thumb" />
        </>}
      </SliderTrack>
    </Slider>, locked, { plan, label: label ?? "", onUpgrade });
}
