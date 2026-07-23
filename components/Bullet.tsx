import type { ReactNode } from "react";

/** List item with the cyan square marker. Must be rendered inside a <ul>. */
export function Bullet({ children }: { children: ReactNode }) {
  return <li className="bullet">{children}</li>;
}
