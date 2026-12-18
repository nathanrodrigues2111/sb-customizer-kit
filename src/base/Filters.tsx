// Base Filters controls (Facebook v5 only: custom-facebook-feed-pro 7c63c53d5 components/WordFilter.tsx, DateRange.tsx):
// the two word lists (react-aria TextField with TextArea, each with its info tip) and the date range (a react-aria
// Switch, then From and To, each a Specific or Relative RadioGroup and a date or relative field). They keep the
// kernel's sbf-* and the plugin's sbfb-* classes, styled by the Facebook v5 skin (editor.css).
import { useState } from "react";
import { Button, ButtonContext, Input, Label, Radio, RadioGroup, Switch, TextArea, TextField, Tooltip, TooltipTrigger } from "react-aria-components";
import { UI_ICONS } from "./fbArt";

export const InfoTip = ({ label, text, isOpen }: { label: string; text: string; isOpen?: boolean }) => (
  <span className="sbf-infotip">
    {/* inside a Select or a field, the tip is its own button, not the field's trigger */}
    <ButtonContext.Provider value={null}><TooltipTrigger delay={0} closeDelay={0} {...(isOpen && { isOpen: true })}>
      <Button className="sbf-infotip__icon" aria-label={`About ${label}`}><span aria-hidden="true" style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: UI_ICONS.info }} /></Button>
      <Tooltip className="sbf-infotip__tip sbf-infotip__tip--rac" placement="bottom" offset={10}>{text}</Tooltip>
    </TooltipTrigger></ButtonContext.Provider>
  </span>
);

function Words({ label, tip, placeholder, value, forced }: { label: string; tip: string; placeholder: string; value?: string; forced?: "focus" }) {
  return (
    <TextField className="sbf-control" defaultValue={value}>
      <div className="sbf-control__main">
        <span className="sbf-control__head"><Label className="sbf-control__label sbf-control__label--strong">{label}</Label><InfoTip label={label} text={tip} /></span>
        <TextArea className="sbf-input sbfb-word-filter__words" rows={3} placeholder={placeholder} data-force={forced} />
      </div>
    </TextField>
  );
}

export function WordFilter({ include, exclude, isDisabled, forced }: { include?: string; exclude?: string; isDisabled?: boolean; forced?: "focus" }) {
  return (
    <section className="sbf-controls__group">
      <fieldset className="sbfb-word-filter" disabled={isDisabled}>
        <Words label="Only show posts containing" tip="Show only posts that contain at least one of these words. Separate words with commas." placeholder="Add words here to only show posts containing these words" value={include} forced={forced} />
        <hr className="sbf-controls__separator" />
        <Words label="Do not show posts containing" tip="Hide posts that contain any of these words. Separate words with commas." placeholder="Add words here to hide any posts containing these words" value={exclude} />
      </fieldset>
    </section>
  );
}

function Side({ label, on }: { label: string; on: boolean }) {
  const [mode, setMode] = useState("specific");
  return (
    <div className="sbfb-date-range__side">
      <RadioGroup className="sbf-control" value={mode} onChange={setMode} isDisabled={!on}>
        <div className="sbf-control__main">
          <Label className="sbf-control__label">{label}</Label>
          <div className="sbf-segmented sbf-segmented--cards">
            {[["specific", "Specific"], ["relative", "Relative"]].map(([v, t]) => <Radio key={v} value={v} className="sbf-segmented__item"><span className="sbf-segmented__deco" />{t}</Radio>)}
          </div>
        </div>
      </RadioGroup>
      <TextField className="sbf-control" aria-label={label} isDisabled={!on}>
        <div className="sbf-control__main">
          {mode === "specific" ? <Input type="date" className="sbf-input" placeholder="Select Specific Date" /> : <Input className="sbf-input" placeholder="-1 days" />}
        </div>
      </TextField>
    </div>
  );
}

export function DateRange({ defaultOn = false, tipOpen }: { defaultOn?: boolean; tipOpen?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <section className="sbf-controls__group">
      <fieldset className="sbfb-date-range">
        <div className="sbf-control sbf-control--inline sbf-control--switch" data-sbf-control="dateRange">
          <Switch className="sbf-control__main" isSelected={on} onChange={setOn}>
            <span className="sbf-switch" aria-hidden="true"><span className="sbf-switch__knob" /></span>
            <span className="sbf-control__label sbf-control__label--strong">Show posts within the date range</span>
          </Switch>
        </div>
        <fieldset className="sbfb-date-range__sides" disabled={!on}><Side label="From" on={on} /><Side label="To" on={on} /></fieldset>
        <div className="sbfb-tip">
          <TooltipTrigger delay={0} {...(tipOpen && { isOpen: true })}>
            <Button className="sb-control-elem-heading sbfb-tip__trigger" data-underline="true">What are relative Dates?<span className="sb-control-elem-tltp-icon" dangerouslySetInnerHTML={{ __html: UI_ICONS.info }} /></Button>
            <Tooltip className="sb-control-elem-tltp-content sbfb-tip__content sbfb-tip__content--rac" placement="bottom start">
              <div className="sb-control-elem-tltp-txt" data-align="left">
                <p>Relative dates are dynamic dates which are based on the current date.</p><strong>Examples:</strong>
                <ul><li><strong>-1 days:</strong> show posts from 1 day before today</li><li><strong>-2 weeks:</strong> show posts from the past 2 weeks</li><li><strong>-3 months:</strong> show posts from the past 3 months</li></ul>
              </div>
            </Tooltip>
          </TooltipTrigger>
        </div>
      </fieldset>
    </section>
  );
}
