import { mount, StateCell } from "../../kit";
import { PanelHeader, ProBanner, SidebarFrame } from "../../base/Sidebar";

const T = document.body.dataset.skin === "threads";
const FB_BACK = <svg width="6" height="8" viewBox="0 0 6 8" aria-hidden="true" focusable="false"><path d="M5.27203 0.94L4.33203 0L0.332031 4L4.33203 8L5.27203 7.06L2.2187 4L5.27203 0.94Z" fill="#434960" /></svg>;
const H = (p: Partial<Parameters<typeof PanelHeader>[0]>) => <PanelHeader back="Customize" title="Feed Layout" backIcon={T ? undefined : FB_BACK} {...p} />;
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p} className="sb-skin"><SidebarFrame>{p.children}</SidebarFrame></StateCell>;

mount("states", <>
  <Cell label="default"><H /></Cell>
  <Cell label="hover" force="hover"><H /></Cell>
  <Cell label="focus" force="focus"><H /></Cell>
  <Cell label="locked">{T ? <><H back="Settings" title="Filters" /><ProBanner label="Filters" plan="Plus" /></> : <H back="Settings" title="Filters" plan="PRO" />}</Cell>
  {T && <Cell label="with description"><H back="Settings" title="Sources" description="Choose which connected Threads accounts this feed shows posts from." /></Cell>}
</>);
