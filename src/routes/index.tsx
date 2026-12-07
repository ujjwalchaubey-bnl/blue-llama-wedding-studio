import { createFileRoute } from "@tanstack/react-router";
import { ClosingCta } from "@/components/home/closing-cta";
import { FeaturedIn } from "@/components/home/featured-in";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Letter } from "@/components/home/letter";
import { PolaroidGallery } from "@/components/home/polaroid-gallery";
import { Services } from "@/components/home/services";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { Testimonials } from "@/components/home/testimonials";
import { WhatMakesUsSpecial } from "@/components/home/what-makes-us-special";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const TITLE = "Indianapolis & Chicago Wedding & Event Planner | Blue Llama Events";
const DESCRIPTION =
  "Blue Llama Events plans luxury weddings, cultural celebrations and corporate events in Indianapolis and Chicago. Schedule a free consultation.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  useScrollReveal();
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Letter />
        <Services />
        <WhatMakesUsSpecial />
        <PolaroidGallery />
        <HowItWorks />
        <Testimonials />
        <FeaturedIn />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
