import type { ReactNode } from "react";
import type { SectionMeta } from "@/content";
import { Eyebrow } from "./Eyebrow";

interface SectionShellProps {
  id: string;
  meta: SectionMeta;
  /** The section ground. Paper when omitted; see globals.css for the grounds. */
  ground?: "tinted" | "accent";
  children: ReactNode;
}

/**
 * Every section landmark. Carries the eyebrow, the h2 and the aria-labelledby
 * wiring so individual sections do not each reimplement it.
 */
export function SectionShell({ id, meta, ground, children }: SectionShellProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      className={ground === undefined ? "section" : `section section--${ground}`}
      aria-labelledby={headingId}
    >
      <div className="shell">
        <Eyebrow>{meta.eyebrow}</Eyebrow>
        <h2 id={headingId} className="text-h2 section__heading">
          {meta.heading}
        </h2>
        {meta.note !== undefined && (
          <p className="text-caption mono section__note">{meta.note}</p>
        )}
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}
