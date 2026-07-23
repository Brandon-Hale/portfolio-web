import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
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
      </main>
    </>
  );
}
