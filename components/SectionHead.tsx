import type { SectionMeta } from "@/content/site";
import { Reveal } from "./Reveal";

/** The eyebrow + heading + optional note block that opens most sections. */
export function SectionHead({ id, meta }: { id: string; meta: SectionMeta }) {
  return (
    <Reveal className="head">
      <span className="mono">{meta.eyebrow}</span>
      {meta.heading ? (
        <h2 className="big" id={`${id}-heading`}>
          {meta.heading}
        </h2>
      ) : null}
      {meta.note ? <span className="mono head__note">{meta.note}</span> : null}
    </Reveal>
  );
}
