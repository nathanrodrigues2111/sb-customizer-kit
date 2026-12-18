// Threads plan-locked control: the control dimmed and inert, under a hit area with the plan pill.
import type { ReactNode } from "react";
import { Button } from "react-aria-components";
import { PlanBadge } from "./icons";

export function Locked({ plan, label, onPress, children }: { plan: string; label: string; onPress?: () => void; children: ReactNode }) {
  return (
    <div className="sb-th-locked">
      <div className="sb-th-locked__body" aria-hidden="true" inert>{children}</div>
      <Button className="sb-th-locked__hit" aria-label={`${label} (${plan} plan)`} onPress={onPress}><PlanBadge plan={plan} /></Button>
    </div>
  );
}
