import { About } from "./About";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Nav } from "./Nav";
import { Projects } from "./Projects";
import { ForRestaurants } from "./ForRestaurants";
import { Services } from "./Services";

import { LangProvider } from "@/i18n";
import { StructuredData } from "./StructuredData";
import { contentFor, type Lang } from "@/lang";

/** The whole one-page site, in one language */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <StructuredData content={contentFor[lang]} />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        {contentFor[lang].ui.skipToContent}
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Services />
        <ForRestaurants />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}
