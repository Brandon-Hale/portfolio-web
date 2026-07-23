import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Proof } from "@/components/sections/Proof";
import { Ticker } from "@/components/sections/Ticker";
import { ui } from "@/content";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Proof />
        <Experience />
      </main>
    </>
  );
}
