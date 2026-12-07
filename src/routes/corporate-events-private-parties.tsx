import { LIVE_BOOKING_URL } from "@/components/home/site-links";
import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { ClosingCta } from "@/components/home/closing-cta";
import { LightboxProvider } from "@/components/gallery/lightbox";
import { PrivateEventsHero } from "@/components/private-events/hero";
import { PrivateEventServices } from "@/components/private-events/services";
import { PrivateEventGrid } from "@/components/private-events/grid";
import { GRID } from "@/components/private-events/content";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
const TITLE = "Corporate Events & Private Parties | Blue Llama Events";
const DESCRIPTION = "Corporate conferences, product promotions, employee fun days and virtual events planned by Blue Llama Events.";
export const Route = createFileRoute("/corporate-events-private-parties")({ head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: PrivateEventsPage });
function PrivateEventsPage() {
  useScrollReveal();
  return <div className="wp-page private-events-page"><SiteHeader overFilm={false} /><LightboxProvider photos={GRID}><main><PrivateEventsHero /><PrivateEventServices /><PrivateEventGrid /><ClosingCta bookingHref={LIVE_BOOKING_URL} /></main></LightboxProvider><SiteFooter /></div>;
}