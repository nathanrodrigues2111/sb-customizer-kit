// Base Sources card (Facebook v5 only: custom-facebook-feed-pro 7c63c53d5 customizer/components.tsx SourcesCard,
// SourceRow, SocialWallPromo): each connected source as a row whose gear opens its details (a react-aria Disclosure),
// with Remove, then Add New and the Social Wall promo. Plugin classes, styled by the Facebook v5 skin (editor.css).
import { useId, useState } from "react";
import { Button, Disclosure, DisclosurePanel, Link } from "react-aria-components";
import { SOCIAL_WALL_PROMO, UI_ICONS, uniqueIds } from "./fbArt";

const Icon = ({ name }: { name: keyof typeof UI_ICONS }) => <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: UI_ICONS[name] }} />;

export interface Source { id: string; name: string; kind: "page" | "group"; avatar?: string }

export function SourceRow({ source, defaultExpanded, onRemove, forced }: { source: Source; defaultExpanded?: boolean; onRemove?: () => void; forced?: "hover" | "focus" }) {
  const [open, setOpen] = useState(!!defaultExpanded);
  return (
    <Disclosure className="cff-fb-srcs-item" data-type={source.kind} data-expanded={open ? "true" : "false"} isExpanded={open} onExpandedChange={setOpen}>
      <div className="cff-fb-srcs-item-ins">
        <Button slot="trigger" className="sb-control-src-expand sb-control-src-icon" aria-label={`Source details: ${source.name}`} data-force={forced}>
          <Icon name="cog" /><span className="sb-control-src-expand-chevron" aria-hidden="true" />
        </Button>
        <Button className="sb-control-src-remove sb-control-src-icon" aria-label={`Remove source: ${source.name}`} onPress={onRemove}><Icon name="delete" /></Button>
        <div className="cff-fb-srcs-item-avatar">{source.avatar && <img src={source.avatar} alt="" />}</div>
        <div className="cff-fb-srcs-item-inf">
          <div className="cff-fb-srcs-item-name sb-small-p sb-bold"><span>{source.name}</span></div>
          <div className="cff-fb-srcs-item-type"><Icon name="flag" /><span className="sb-small sb-lighter">{source.kind === "page" ? "Page" : "Group"}</span></div>
        </div>
      </div>
      <DisclosurePanel className="cff-fb-srcs-info cff-fb-fs">
        <div className="cff-fb-srcs-info-item">
          <strong>ID</strong><span>{source.id}</span>
          <Button className="cff-fb-srcs-info-icon" aria-label={`Copy to clipboard: ${source.id}`} onPress={() => navigator.clipboard?.writeText(source.id).catch(() => {})}><Icon name="copy2" /></Button>
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}

export function SourcesCard({ sources, onAdd, promo = true, multifeed = true, expandedId, forced }: { sources: Source[]; onAdd?: () => void; promo?: boolean; multifeed?: boolean; expandedId?: string; forced?: "hover" | "focus" }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="sb-control-sources-ctn" data-multifeed={multifeed ? "true" : "false"}>
      <div>{sources.map((s) => <SourceRow key={s.id} source={s} defaultExpanded={s.id === expandedId} forced={forced} />)}</div>
      <Button className="sb-control-action-button sb-btn cff-fb-fs sb-btn-grey" onPress={onAdd}><Icon name="plus" /><span>Add New</span></Button>
      {promo && (
        <div className="sb-control-sources-promo-ctn cff-fb-fs"><div className="sb-control-sources-promo cff-fb-fs">
          <div className="sb-control-sources-promo-top">
            <div className="sb-control-sources-promo-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: uniqueIds(SOCIAL_WALL_PROMO, uid) }} />
            <div className="sb-control-sources-promo-text">Combine sources from multiple platforms using our Social Wall plugin</div>
          </div>
          <Link className="sb-control-sources-promo-btn cff-fb-fs" href="https://smashballoon.com/social-wall/" target="_blank" rel="noopener noreferrer"><span>Learn More</span><div className="sb-btn-chevron" aria-hidden="true" /></Link>
        </div></div>
      )}
    </div>
  );
}
