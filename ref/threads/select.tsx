// The real Threads Select (sb-framework 4eab05e ui/src/components/Select.jsx) in the kit page's states.
// Each wrapper carries data-state with the kit's label word, so ref/compare.ts pairs it with the kit cell.
import { createRoot } from "react-dom/client";
import { UNSAFE_PortalProvider } from "react-aria";
import { useState, type ReactNode } from "react";
// @ts-ignore plain JSX source
import { Select } from "./../.src/4eab05e/ui/src/components/Select.jsx";

const sort = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "likes", label: "Most liked", locked: "Plus", ariaLabel: "Most liked (Plus plan)" },
  { value: "random", label: "Random", locked: "Plus", ariaLabel: "Random (Plus plan)" },
];
const media = [{ value: "all", label: "All posts" }, { value: "text", label: "Text only" }];
const refresh = [{ value: "24h", label: "Every 24 hours" }, { value: "12h", label: "Every 12 hours" }];
const moderation = [{ value: "off", label: "Off" }, { value: "hide", label: "Hide selected" }];

function Cell({ state, children }: { state: string; children: ReactNode }) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  return (
    <div data-state={state}>
      {el && <UNSAFE_PortalProvider getContainer={() => el}>{children}</UNSAFE_PortalProvider>}
      <div ref={setEl} />
      <span className="ref-label">{state}</span>
    </div>
  );
}

createRoot(document.getElementById("ref")!).render(
  <>
    <Cell state="default"><Select label="Display posts by" options={sort} value="newest" /></Cell>
    <Cell state="changed"><Select label="Display posts by" options={sort} value="oldest" /></Cell>
    <Cell state="open"><Select label="Display posts by" options={sort} value="newest" /></Cell>
    <Cell state="disabled"><Select label="Media type" options={media} value="all" disabled /></Cell>
    <Cell state="error"><Select label="Check for new posts" options={refresh} value="24h" error="Pick how often the feed checks for new posts." /></Cell>
    <Cell state="placeholder"><Select label="Media type" options={media} /></Cell>
    <Cell state="with help"><Select label="Moderation mode" options={moderation} value="off" hint="Hide posts you do not want, or show only the ones you pick." /></Cell>
  </>,
);
