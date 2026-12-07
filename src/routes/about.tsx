import { createFileRoute } from "@tanstack/react-router";
import { ClosingCta } from "@/components/home/closing-cta";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { LinkRow } from "@/components/team/link-row";
import { MeetJean } from "@/components/team/meet-jean";
import { Philosophy } from "@/components/team/philosophy";
import { ProofStrip } from "@/components/team/proof-strip";
import { TeamHero } from "@/components/team/team-hero";
import { TeamMembers } from "@/components/team/team-members";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

// Title and description are the live page's own, so search results stay the same.
const TITLE = "About Us | Blue Llama Events | Wedding Planners Indianapolis";
const DESCRIPTION =
  "Our Indianapolis Wedding Designers team knows how amazing it is to have a successful event and we believe everyone deserves that experience! We are relentless in making that a reality for our clients. We will be your guide and your advocate throughout the Indianapolis wedding planning process or event planning process.";

// Same address as Jean's live page.
export const Route = createFileRoute("/about")({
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
  component: OurTeamPage,
});

function OurTeamPage() {
  useScrollReveal();
  return (
    <div className="wp-page">
      <SiteHeader overFilm={false} />
      <main>
        <TeamHero />
        <Philosophy />
        <ProofStrip />
        <MeetJean />
        <TeamMembers />
        <LinkRow />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
