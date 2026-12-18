// Base control, from the Facebook v5 x-control "accent" (fw-v1 f0e5cc4 kernel/controls/AccentControl.tsx): one hue slider (OKLCH at a fixed
// lightness and chroma), the hex and RGB chips, seven presets and Reset, on react-aria parts: Slider for the hue,
// TextField for the hex chip, ToggleButtonGroup for the presets. Empty means the default (the first preset).
import { useId, useState } from "react";
import {
  Button, Input, Label, Slider, SliderThumb, SliderTrack, TextField, ToggleButton, ToggleButtonGroup,
} from "react-aria-components";
import { labelClass, Lines, linesIds, Pill, type FieldProps } from "./Field";

export const ACCENT_PRESETS = [
  { hue: 262, hex: "#0866ff" }, { hue: 25, hex: "#c13c3b" }, { hue: 60, hex: "#b55100" }, { hue: 145, hex: "#098926" },
  { hue: 200, hex: "#008c98" }, { hue: 300, hex: "#8254c4" }, { hue: 340, hex: "#ae4090" },
];

// The source's own conversions (AccentControl.tsx: oklchToHex at L 0.55, C 0.17; hueOf from sRGB).
const accentHex = (H: number) => {
  const hr = (H * Math.PI) / 180, a = 0.17 * Math.cos(hr), b = 0.17 * Math.sin(hr), L = 0.55;
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return "#" + [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map((ch) => { const c = Math.min(1, Math.max(0, ch)); return Math.round((c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055) * 255).toString(16).padStart(2, "0"); }).join("");
};
const rgbOf = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const hueOf = (hex: string) => {
  const [r, g, b] = rgbOf(hex).map((c) => c / 255), max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  if (!d) return 0;
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return Math.round(h * 60);
};
const HEX = /^[0-9a-fA-F]{6}$/;

export interface AccentProps extends FieldProps {
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  isDisabled?: boolean;
  /** Library only: a typed draft that is not a hex (the chip's own error). */
  draft?: string;
}

export function Accent({ label, help, error, strong, locked, plan, proUrl, value, defaultValue = "", onChange, isDisabled, draft: seed }: AccentProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultValue);
  const stored = (value ?? own).toLowerCase();
  const hex = stored || ACCENT_PRESETS[0].hex;
  const [hue, setHue] = useState(() => (stored ? hueOf(stored) : ACCENT_PRESETS[0].hue));
  const [draft, setDraft] = useState<string | null>(seed ?? null);
  const [invalid, setInvalid] = useState(seed !== undefined);
  const off = locked || isDisabled;
  const pick = (next: string, nextHue: number) => { setHue(nextHue); setDraft(null); setInvalid(false); setOwn(next); onChange?.(next); };
  const hexError = invalid ? "Enter a 6-digit hex color, such as 0866FF." : "";
  return (
    <div className="sb-field sb-accent" data-locked={locked || undefined} data-disabled={off || undefined}>
      <Slider className="sb-accent__slider" minValue={0} maxValue={360} step={1} value={hue} isDisabled={off}
        onChange={(n) => pick(accentHex(n), n)} aria-describedby={linesIds(id, { help, error, locked, label })}>
        <div className="sb-accent__hd">
          <Label className={labelClass(strong)}>{label}{locked && <Pill plan={plan} />}</Label>
          {stored && <Button className="sb-accent__reset" isDisabled={off} onPress={() => pick("", ACCENT_PRESETS[0].hue)}>Reset</Button>}
        </div>
        <div className="sb-accent__hue">
          <SliderTrack className="sb-accent__hue-track"><SliderThumb className="sb-accent__hue-thumb" aria-valuetext={hex.toUpperCase()} /></SliderTrack>
        </div>
      </Slider>
      <div className="sb-accent__values">
        <TextField className="sb-accent__chip sb-accent__chip--hex" aria-label="Hex" isInvalid={invalid} isDisabled={off} maxLength={7}
          value={draft ?? hex.slice(1).toUpperCase()}
          onChange={(text) => { setDraft(text); const bare = text.trim().replace(/^#/, ""); if (HEX.test(bare)) { setInvalid(false); setHue(hueOf(`#${bare}`)); setOwn(`#${bare.toLowerCase()}`); onChange?.(`#${bare.toLowerCase()}`); } }}
          onBlur={() => { if (draft !== null) { const ok = HEX.test(draft.trim().replace(/^#/, "")); setInvalid(!ok); if (ok) setDraft(null); } }}>
          <em>#</em><Input spellCheck={false} autoComplete="off" />
        </TextField>
        {["R", "G", "B"].map((ch, i) => <span key={ch} className="sb-accent__chip"><em>{ch}</em><b>{rgbOf(hex)[i]}</b></span>)}
      </div>
      {hexError && <p className="sb-field__error">{hexError}</p>}
      <ToggleButtonGroup className="sb-accent__presets" aria-label="Accent presets" selectionMode="single" isDisabled={off}
        selectedKeys={ACCENT_PRESETS.filter((p) => p.hex === hex).map((p) => p.hex)}
        onSelectionChange={(keys) => { const k = [...keys][0]; const i = ACCENT_PRESETS.findIndex((p) => p.hex === k); if (i >= 0) pick(i === 0 ? "" : k as string, ACCENT_PRESETS[i].hue); }}>
        {ACCENT_PRESETS.map((p) => <ToggleButton key={p.hex} id={p.hex} className="sb-accent__preset" style={{ background: p.hex, color: p.hex }} aria-label={p.hex.toUpperCase()} />)}
      </ToggleButtonGroup>
      <Lines id={id} help={help} error={error} locked={locked} proUrl={proUrl} label={label} />
    </div>
  );
}
