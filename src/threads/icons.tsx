// Old Threads-only components still import from here; the icons now live in src/base/lucide.tsx.
export * from "../base/lucide";
import { Lock } from "../base/lucide";
export const PlanBadge = ({ plan }: { plan: string }) => <span className="sb-th-lock"><Lock />{plan}</span>;
