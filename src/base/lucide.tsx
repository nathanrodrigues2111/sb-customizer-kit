// Lucide icons by the framework registry names (sb-framework 4eab05e icons/registry.js), for the base components.
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft, Check as LCheck, ChevronDown as LChevronDown, ChevronLeft as LChevronLeft, ChevronRight as LChevronRight,
  CircleCheck, CircleHelp, CircleX, Code as LCode, Columns2, Eye as LEye, EyeOff as LEyeOff, Filter, Info as LInfo,
  LayoutDashboard, LayoutGrid, List, LoaderCircle, Lock as LLock, LockOpen, Monitor as LMonitor, Pencil as LPencil,
  EllipsisVertical, Link, Menu, Plug, Palette, RefreshCw, Settings as LSettings, Smartphone as LSmartphone, ArrowUpDown, Tablet as LTablet, TriangleAlert, X as LX,
} from "lucide-react";

const make = (C: LucideIcon, fallback: number) => ({ size = fallback, className }: { size?: number; className?: string }) =>
  <C className={className ? `sb-ico ${className}` : "sb-ico"} width={size} height={size} aria-hidden="true" focusable="false" />;

export const ChevronDown = make(LChevronDown, 16);
export const ChevronLeft = make(LChevronLeft, 14);
export const ChevronRight = make(LChevronRight, 15);
export const Check = make(LCheck, 16);
export const Lock = make(LLock, 12);
export const Unlock = make(LockOpen, 16);
export const Close = make(LX, 18);
export const Pencil = make(LPencil, 14);
export const Help = make(CircleHelp, 15);
export const Code = make(LCode, 16);
export const Loader = make(LoaderCircle, 16);
export const Eye = make(LEye, 16);
export const EyeOff = make(LEyeOff, 16);
export const Settings = make(LSettings, 16);
export const Monitor = make(LMonitor, 16);
export const Tablet = make(LTablet, 15);
export const Smartphone = make(LSmartphone, 13);
export const Refresh = make(RefreshCw, 16);
export const Back = make(ArrowLeft, 16);
export const CheckCircle = make(CircleCheck, 16);
export const XCircle = make(CircleX, 16);
export const Warning = make(TriangleAlert, 16);
export const Info = make(LInfo, 16);

/** Schema icon names (the framework registry's) to icons, for panel rows and option cards. */
export const ICONS: Record<string, LucideIcon> = {
  list: List, grid: LayoutGrid, columns: Columns2, layout: LayoutDashboard, edit: LPencil, sort: ArrowUpDown,
  filter: Filter, refresh: RefreshCw, settings: LSettings, palette: Palette, link: Link, plug: Plug, menu: Menu, more: EllipsisVertical,
};
export const SchemaIcon = ({ name, size }: { name: string; size: number }) => {
  const C = ICONS[name];
  return C ? <C className="sb-ico" width={size} height={size} aria-hidden="true" focusable="false" /> : null;
};

/** Spinner (components/Spinner): the loader icon, spinning. */
export const Spinner = ({ size = 16 }: { size?: number }) => (
  <LoaderCircle className="sb-ico sb-spin" width={size} height={size} role="status" aria-label="Loading" />
);



