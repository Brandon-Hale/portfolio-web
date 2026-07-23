import type { ReactNode } from "react";

/** Bordered mono chip, used for technology lists. */
export function Tag({ children }: { children: ReactNode }) {
  return <li className="tag mono">{children}</li>;
}
