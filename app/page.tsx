import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Projects } from "@/components/sections/Projects";
import { Proof } from "@/components/sections/Proof";
import { Skills } from "@/components/sections/Skills";
import { Ticker } from "@/components/sections/Ticker";
import { Volunteer } from "@/components/sections/Volunteer";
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
        <Projects />
        <Skills />
        <Education />
        <Volunteer />
        <About />
        <Contact />
      </main>
    </>
  );
}
