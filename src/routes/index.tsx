import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { CaseStudies } from "@/components/site/CaseStudies";
import { Contact, Footer } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Nav } from "@/components/site/Nav";
import { Process } from "@/components/site/Process";
import { Services } from "@/components/site/Services";
import { SpeedRace } from "@/components/site/SpeedRace";
import { WhyFit } from "@/components/site/WhyFit";
import { useScrollScenes } from "@/hooks/use-scroll-scenes";

const TITLE = "White-Label Digital & Technology Execution Partner for Agencies | Digital Builder";
const DESCRIPTION =
  "Websites, platforms, marketing technology and ongoing execution for agencies and consultants. White-label delivery, fixed scope and a low-risk pilot project.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const page = useRef<HTMLDivElement>(null);
  useScrollScenes(page);

  return (
    <div ref={page} className="relative min-h-screen overflow-x-clip">
      <Nav />
      <main>
        <Hero />
        <SpeedRace />
        <WhyFit />
        <Services />
        <CaseStudies />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
