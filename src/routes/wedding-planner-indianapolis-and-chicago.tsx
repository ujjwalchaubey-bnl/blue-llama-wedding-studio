import { createFileRoute } from "@tanstack/react-router";
import { ClosingCta } from "@/components/home/closing-cta";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { Concierge } from "@/components/wedding/concierge";
import { Coordination } from "@/components/wedding/coordination";
import { FaqTeaser } from "@/components/wedding/faq-teaser";
import { FullPlanning } from "@/components/wedding/full-planning";
import { ImagePair } from "@/components/wedding/image-pair";
import { Statement } from "@/components/wedding/statement";
import { WeddingHero } from "@/components/wedding/wedding-hero";
import { WhichOne } from "@/components/wedding/which-one";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const TITLE = "Wedding Planning & Coordination Services | Blue Llama Events";
const DESCRIPTION =
  "Full wedding planning, wedding coordination and bridal concierge services in Indianapolis and Chicago from Blue Llama Events. Schedule a free consultation.";

// Same address as Jean's live page, so search results and old links keep working.
export const Route = createFileRoute("/wedding-planner-indianapolis-and-chicago")({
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
  component: WeddingPlanningPage,
});

function WeddingPlanningPage() {
  useScrollReveal();
  return (
    <div className="wp-page">
      <SiteHeader overFilm={false} />
      <main>
        <WeddingHero />
        <Statement />
        <ImagePair />
        <FullPlanning />
        <Coordination />
        <Concierge />
        <WhichOne />
        <FaqTeaser />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
