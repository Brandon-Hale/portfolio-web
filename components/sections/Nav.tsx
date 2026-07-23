import { nav, profile, ui } from "@/content";
import { Button } from "../Button";

/** Sticky header. */
export function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner shell">
        <a className="nav__name" href="#main">
          {profile.name}
        </a>
        <nav className="nav__links" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.id} className="nav__link mono" href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
        <Button variant="primary" href="#contact">
          {ui.contactCta}
        </Button>
      </div>
    </header>
  );
}
