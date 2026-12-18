// The Threads kit's lucide icons (chevron-down, check, lock), drawn as in threads.css's snippets.
const Svg = ({ size, children }: { size: number; children: React.ReactNode }) => (
  <svg className="sb-th-ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{children}</svg>
);
export const ChevronDown = () => <Svg size={16}><path d="m6 9 6 6 6-6" /></Svg>;
export const Check = () => <Svg size={16}><path d="M20 6 9 17l-5-5" /></Svg>;
export const Lock = () => <Svg size={12}><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></Svg>;

/** The amber plan pill ("Plus", "Elite"). */
export const PlanBadge = ({ plan }: { plan: string }) => <span className="sb-th-lock"><Lock />{plan}</span>;
