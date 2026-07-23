import { proof, sections } from "@/content";
import { RichText } from "../RichText";
import { Reveal } from "../Reveal";
import { SectionShell } from "../SectionShell";

export function Proof() {
  return (
    <SectionShell id="proof" meta={sections.proof}>
      <ul className="proof-grid">
        {proof.map((stat, index) => (
          <Reveal key={stat.id} as="li" index={index} className="proof-cell">
            <p className="text-metric proof-cell__value">{stat.value}</p>
            <p className="proof-cell__label mono">
              <RichText value={stat.label} />
            </p>
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
}
