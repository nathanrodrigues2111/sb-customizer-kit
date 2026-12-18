// Threads customizer button (components/Button: react-aria Button, md size). Variants: primary (cta), secondary, dark.
import type { ReactNode } from "react";
import { Button as RACButton, type ButtonProps } from "react-aria-components";
import { Spinner } from "./icons";

export interface ThButtonProps extends Omit<ButtonProps, "className" | "children"> {
  variant?: "primary" | "secondary" | "dark";
  /** Icon before the label; the spinner replaces it while `loading`. */
  icon?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
  block?: boolean;
  className?: string;
  children?: ReactNode;
}

export function Button({ variant = "primary", icon, iconRight, loading, block, className, children, isDisabled, ...props }: ThButtonProps) {
  return (
    <RACButton className={`sb-th-btn sb-th-btn--${variant}${block ? " sb-th-btn--block" : ""}${className ? ` ${className}` : ""}`}
      isDisabled={isDisabled || loading} {...props}>
      {loading ? <Spinner size={16} /> : icon}
      {children}
      {iconRight}
    </RACButton>
  );
}
