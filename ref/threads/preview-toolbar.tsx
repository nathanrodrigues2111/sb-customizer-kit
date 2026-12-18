// The real Threads preview chrome: sb-framework 4eab05e customizer/CustomizerLayout.jsx's canvas toolbar (lines 627-662),
// PreviewPane's frame and Updating pill (lines 205-243) and SkeletonCardBody / SkeletonGrid (lines 249-300). They are
// internal to the layout, so their JSX is copied here verbatim around the real Icon (the motion thumb is a plain span).
import { Cell, render } from "./_ref";
// @ts-ignore plain JSX source
import { Icon } from "./../.src/4eab05e/ui/src/icons/Icon.jsx";

const DEVICES = [{ id: "desktop", icon: "monitor", label: "Desktop preview" }, { id: "tablet", icon: "tablet", label: "Tablet preview" }, { id: "mobile", icon: "smartphone", label: "Mobile preview" }];
const Bar = ({ device = "desktop" }) => (
  <div className="sbf:sticky sbf:top-0 sbf:z-50 sbf:flex sbf:items-center sbf:justify-between sbf:bg-[#f0f0f1] sbf:px-6 sbf:pb-4 sbf:pt-5">
    <span className="sbf:text-xs sbf:font-semibold sbf:uppercase sbf:tracking-[0.08em] sbf:text-gray-500">Preview</span>
    <div className="sbf:flex sbf:h-9 sbf:items-center sbf:gap-0.5 sbf:rounded-md sbf:bg-[#d1d1d6] sbf:p-0.5">
      {DEVICES.map((d) => {
        const active = device === d.id;
        return (
          <button key={d.id} type="button" aria-label={d.label} aria-pressed={active} title={d.label}
            className={"sbf:relative sbf:flex sbf:h-8 sbf:w-10 sbf:cursor-pointer sbf:items-center sbf:justify-center sbf:transition-colors sbf:duration-150 " + (active ? "sbf:text-gray-900" : "sbf:text-gray-600 sbf:hover:text-gray-900")}>
            {active ? <span className="sbf:absolute sbf:inset-0 sbf:rounded-[5px] sbf:bg-white sbf:shadow-[0_1px_1px_rgba(0,0,0,0.25)]" /> : null}
            <span className="sbf:relative"><Icon name={d.icon} size={d.id === "desktop" ? 16 : d.id === "tablet" ? 15 : 13} /></span>
          </button>
        );
      })}
    </div>
  </div>
);
const Card = () => (
  <div className="sbf:flex sbf:flex-col sbf:gap-3 sbf:rounded-xl sbf:p-4 sbf:ring-1 sbf:ring-gray-200/70">
    <div className="sbf:flex sbf:items-center sbf:gap-2.5">
      <div className="sbf:size-10 sbf:shrink-0 sbf:rounded-full sbf:bg-gray-200/80" />
      <div className="sbf:flex sbf:flex-1 sbf:flex-col sbf:gap-1.5">
        <div className="sbf:h-3 sbf:w-24 sbf:rounded sbf:bg-gray-200/80" />
        <div className="sbf:h-2.5 sbf:w-16 sbf:rounded sbf:bg-gray-200/70" />
      </div>
    </div>
    <div className="sbf:h-3 sbf:w-11/12 sbf:rounded sbf:bg-gray-200/80" />
    <div className="sbf:h-3 sbf:w-3/4 sbf:rounded sbf:bg-gray-200/70" />
    <div className="sbf:aspect-[4/3] sbf:rounded-md sbf:bg-gray-200/80" />
  </div>
);
const Frame = ({ width, updating = false }: { width?: number; updating?: boolean }) => (
  <div data-preview="" className="sbf:relative sbf:px-6 sbf:pb-10" style={{ background: "#f0f0f1" }}>
    <div style={{ maxWidth: width ?? "100%" }} className="sbf:relative sbf:mx-auto sbf:overflow-hidden sbf:rounded-lg sbf:bg-white sbf:p-8 sbf:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_4px_10px_rgba(0,0,0,0.04)] sbf:ring-1 sbf:ring-black/5">
      <div className="sbf:grid sbf:animate-pulse sbf:gap-4" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}><Card /><Card /></div>
      {updating ? (
        <div className="sbf:pointer-events-none sbf:absolute sbf:inset-x-0 sbf:top-0 sbf:z-10 sbf:flex sbf:justify-center sbf:pt-6">
          <div className="sbf:flex sbf:items-center sbf:gap-2 sbf:rounded-full sbf:bg-gray-900/85 sbf:px-3.5 sbf:py-1.5 sbf:text-xs sbf:font-medium sbf:text-white sbf:shadow-lg">
            <span className="sbf:size-3.5 sbf:animate-spin sbf:rounded-full sbf:border-2 sbf:border-white/30 sbf:border-t-white" />Updating…
          </div>
        </div>
      ) : null}
    </div>
  </div>
);
render(<>
  <Cell state="default"><Bar /></Cell>
  <Cell state="changed"><Bar device="tablet" /></Cell>
  <Cell state="mobile"><Bar device="mobile" /></Cell>
  <Cell state="loading"><Frame /></Cell>
  <Cell state="updating"><Frame updating /></Cell>
</>, 700);
