import type { ReactNode } from "react";

interface PanelProps {
  children: ReactNode;
  /** Raises the panel and deepens the shadow on hover. Use for linked cards. */
  lift?: boolean;
  as?: "div" | "article" | "li";
  className?: string;
}

/**
 * The bordered, hard-shadowed box. Every card on the site is one of these.
 * The shadow is a hard offset with no blur — see globals.css.
 */
export function Panel({
  children,
  lift = false,
  as: Tag = "div",
  className = "",
}: PanelProps) {
  return (
    <Tag
      className={`panel${lift ? " panel--lift" : ""} ${className}`.trim()}
      data-panel=""
    >
      {children}
    </Tag>
  );
}
