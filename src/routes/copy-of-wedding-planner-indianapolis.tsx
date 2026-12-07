import { createFileRoute } from "@tanstack/react-router";
import { ClosingCta } from "@/components/home/closing-cta";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { CorporateHero } from "@/components/corporate/corporate-hero";
import { Services } from "@/components/corporate/services";
import { WhatWePlan } from "@/components/corporate/what-we-plan";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const TITLE = "Corporate & Social Event Planning | Blue Llama Events";
const DESCRIPTION =
  "Corporate and social event planning from Blue Llama Events: conferences, product launches, corporate parties, employee fun days and virtual events.";

// Same address as Jean's live page, so search results and old links keep working.
export const Route = createFileRoute("/copy-of-wedding-planner-indianapolis")({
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
  component: CorporateSocialPage,
});

function CorporateSocialPage() {
  useScrollReveal();
  return (
    <div className="wp-page">
      <SiteHeader overFilm={false} />
      <main>
        <CorporateHero />
        <Services />
        <WhatWePlan />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
