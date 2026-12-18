// Plan lock for any control, both skins. Threads (LockedBadge overlay): the control dims under a hit area with the
// plan pill that opens the upgrade dialog. Facebook v5 (kernel Field, locked): the hit area is not drawn; the field's
// label carries the PRO pill and "Available in Pro" sits under it. The control itself is disabled in both.
import type { ReactNode } from "react";
import { Button } from "react-aria-components";
import { Lock } from "./lucide";

/** The plan pill alone: "Plus", "Elite" (Threads, amber with a lock), "PRO" (Facebook v5, red). */
export const PlanPill = ({ plan = "PRO" }: { plan?: string }) => <span className="sb-pill"><Lock size={12} />{plan}</span>;

export function Locked({ plan = "PRO", label, onUpgrade, children }: { plan?: string; label: string; onUpgrade?: () => void; children: ReactNode }) {
  return (
    <div className="sb-locked" data-locked>
      <div className="sb-locked__body">{children}</div>
      <Button className="sb-locked__hit" aria-label={`${label}, requires ${plan}. Opens the upgrade dialog.`} onPress={onUpgrade}>
        <PlanPill plan={plan} />
      </Button>
    </div>
  );
}

/** Wraps `node` in Locked when `locked`. */
export const lockWrap = (node: ReactNode, locked: boolean | undefined, p: { plan?: string; label: string; onUpgrade?: () => void }) =>
  locked ? <Locked {...p}>{node}</Locked> : node;
