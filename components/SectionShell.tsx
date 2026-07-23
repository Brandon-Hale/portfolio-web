import type { ReactNode } from "react";
import type { SectionMeta } from "@/content";
import { Eyebrow } from "./Eyebrow";

interface SectionShellProps {
  id: string;
  meta: SectionMeta;
  children: ReactNode;
}

/**
 * Every section landmark. Carries the eyebrow, the h2 and the aria-labelledby
 * wiring so individual sections do not each reimplement it.
 */
export function SectionShell({ id, meta, children }: SectionShellProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="shell">
        <Eyebrow>{meta.eyebrow}</Eyebrow>
        <h2 id={headingId} className="text-h2 mt-4">
          {meta.heading}
        </h2>
        {meta.note !== undefined && (
          <p className="text-caption mono mt-2">{meta.note}</p>
        )}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
