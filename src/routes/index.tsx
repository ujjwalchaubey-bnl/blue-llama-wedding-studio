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

const TITLE = "Wedding Planners Indianapolis | Blue Llama Events | Event Planning Indianapolis | Wedding Planning Chicago";
const DESCRIPTION =
  "Blue Llama Events is recognized as a top Indianapolis wedding planner serving Indianapolis and surrounding areas. We are excited to announce our luxury wedding planning and event services have expanded to cover the Chicago area. We specialize in cultural events , both weddings and corporate events fusing multiple cultures and traditions. We also provide Chicago wedding planning and Chicago event services. Get in touch with our Indianapolis Wedding Planners & Chicago Wedding Planners.";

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
