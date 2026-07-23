import { Band } from "@/components/Band";
import { Reveal } from "@/components/Reveal";
import { RichText } from "@/components/RichText";
import { SectionHead } from "@/components/SectionHead";
import { life, lifeQuote, sections } from "@/content";

export function Life() {
  return (
    <Band variant="blue" hud="light" id="life" labelledby="life-heading">
      <SectionHead id="life" meta={sections.life} />

      <Reveal
        className="quote"
        style={{ maxWidth: "24ch", marginBottom: "clamp(2.5rem, 6vw, 4rem)" }}
      >
        <RichText value={lifeQuote} />
      </Reveal>

      <Reveal className="life">
        {life.map((card, i) => (
          <div className="life__card" key={i}>
            <span className="mono">
              <RichText value={card.eyebrow} />
            </span>
            <h3 className="big">
              <RichText value={card.title} />
            </h3>
            <p>
              <RichText value={card.body} />
            </p>
            {card.stats ? (
              <div className="stat mono">
                {card.stats.map((stat, j) => (
                  <div key={j}>
                    <b>
                      <RichText value={stat.value} />
                    </b>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </Reveal>
    </Band>
  );
}
