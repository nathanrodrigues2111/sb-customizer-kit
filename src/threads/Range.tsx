// Threads customizer range (components/RangeSlider): label, value chip, accent fill. On react-aria Slider.
import { Label, Slider, SliderOutput, SliderThumb, SliderTrack, type SliderProps } from "react-aria-components";

export interface ThRangeProps extends Omit<SliderProps<number>, "children" | "className"> {
  label?: string;
  suffix?: string;
}

export function Range({ label, suffix = "", minValue = 0, maxValue = 100, ...props }: ThRangeProps) {
  return (
    <Slider className="sb-th-range" minValue={minValue} maxValue={maxValue} {...props}>
      <div className="sb-th-range__head">
        {label ? <Label className="sb-th-label">{label}</Label> : <span />}
        <SliderOutput className="sb-th-range__value">{({ state }) => `${state.getThumbValue(0)}${suffix}`}</SliderOutput>
      </div>
      <SliderTrack className="sb-th-slider">
        {({ state }) => (
          <>
            <span className="sb-th-slider__bar" style={{ "--p": `${state.getThumbPercent(0) * 100}%` } as React.CSSProperties} />
            <SliderThumb className="sb-th-thumb" />
          </>
        )}
      </SliderTrack>
    </Slider>
  );
}
