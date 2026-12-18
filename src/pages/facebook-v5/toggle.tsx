import { mount, StateCell } from "../../kit";
import { Toggle } from "../../facebook-v5/Toggle";

const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div style={{ maxWidth: 335 }}>{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><Toggle label="Show Comments" /></Cell>
  <Cell label="hover" force="hover"><Toggle label="Show Comments" /></Cell>
  <Cell label="focus" force="focus"><Toggle label="Show Comments" /></Cell>
  <Cell label="changed"><Toggle label="Show Comments" defaultSelected /></Cell>
  <Cell label="disabled"><Toggle label="Show Comments" defaultSelected isDisabled /></Cell>
  <Cell label="error"><Toggle label="Show Comments" defaultSelected error="Could not save this setting." /></Cell>
  <Cell label="locked"><Toggle label="Enable" strong defaultSelected locked /></Cell>
  <Cell label="strong label"><Toggle label="Enable" strong defaultSelected /></Cell>
  <Cell label="with help"><Toggle label="Swipe View for Reels" defaultSelected help="Swipe up and down between reels in the lightbox." /></Cell>
  <Cell label="info tip open"><div style={{ minHeight: 76 }}><Toggle label="Autoplay" tip="Moves to the next slide on its own." tipOpen /></div></Cell>
  <Cell label="pagination dots"><Toggle label="Pagination dots" strong defaultSelected /></Cell>
</>);
