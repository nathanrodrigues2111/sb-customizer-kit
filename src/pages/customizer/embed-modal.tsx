import { mount, StateCell } from "../../kit";
import { EmbedModal, type EmbedModalProps } from "../../base/EmbedModal";

const threads = document.body.dataset.skin === "threads";
const base: EmbedModalProps = threads
  ? { shortcode: '[threads-feed feed="1"]', blockTitle: "Threads Feed", siteEditorURL: "#site-editor", inline: true }
  : { shortcode: '[custom-facebook-feed feed="2"]', blockTitle: "Facebook Feed", siteEditorURL: "#site-editor", inline: true, createAlways: true };
const targets = [{ id: "2", title: "Sample Page", type: "page" as const }, { id: "1", title: "Hello world!", type: "post" as const }];
const Cell = (p: Parameters<typeof StateCell>[0]) => <StateCell {...p}><div className="sb-skin">{p.children}</div></StateCell>;

mount("states", <>
  <Cell label="default"><EmbedModal {...base} targets={targets} /></Cell>
  <Cell label="hover"><EmbedModal {...base} targets={targets} forced="hover" /></Cell>
  <Cell label="focus"><EmbedModal {...base} targets={targets} forced="focus" /></Cell>
  <Cell label="open"><EmbedModal {...base} targets={targets} defaultQuery="Sam" /></Cell>
  <Cell label="disabled"><EmbedModal {...base} targets={targets} saved={false} /></Cell>
</>);
