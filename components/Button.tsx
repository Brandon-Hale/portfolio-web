import type { ReactNode } from "react";
import { targetProps } from "@/lib/links";

interface ButtonProps {
  children: ReactNode;
  /** Renders an anchor when present, a button otherwise. */
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

/**
 * Hard-shadowed action. Primary is a cyan fill with ink type; secondary is a
 * paper fill. Both press into the shadow on :active.
 */
export function Button({
  children,
  href,
  onClick,
  variant = "secondary",
  className = "",
}: ButtonProps) {
  const classes = `btn btn--${variant} ${className}`.trim();
  if (href !== undefined) {
    return (
      <a className={classes} href={href} {...targetProps(href)}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} type="button" onClick={onClick}>
      {children}
    </button>
  );
}
