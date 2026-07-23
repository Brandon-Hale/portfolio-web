import type { ReactNode } from "react";

/** Mono label preceded by the cyan bordered square. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}
