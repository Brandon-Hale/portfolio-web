import { heroCopy, profile } from "@/content";
import { Button } from "../Button";
import { Eyebrow } from "../Eyebrow";
import { RichText } from "../RichText";
import { SpecTable } from "../SpecTable";

/**
 * The final headline line sits on the cyan slab. The spec table sits to the
 * right on wide viewports and stacks beneath the copy under 900px.
 */
export function Hero() {
  const lines = heroCopy.headlineLines;
  const lastIndex = lines.length - 1;

  return (
    <section id="hero" className="section hero" aria-labelledby="hero-heading">
      <div className="shell hero__inner">
        <div className="hero__copy">
          <Eyebrow>{heroCopy.eyebrow}</Eyebrow>
          <h1 id="hero-heading" className="text-display hero__headline">
            {lines.map((line, index) => (
              <span key={line} className="hero__line">
                {index === lastIndex ? <span className="slab">{line}</span> : line}
              </span>
            ))}
          </h1>
          <p className="text-lead hero__lede">
            <RichText value={profile.lede} />
          </p>
          <div className="hero__actions">
            <Button variant="primary" href="#contact">
              {heroCopy.primaryCta}
            </Button>
            <Button href="#experience">{heroCopy.secondaryCta}</Button>
          </div>
        </div>
        <SpecTable heading={heroCopy.specHeading} rows={heroCopy.spec} />
      </div>
    </section>
  );
}
